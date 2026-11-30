from base64 import b64decode, urlsafe_b64encode
from unicodedata import normalize

from firebase_admin import db

from services.trade_errors import trade_error
from utils.exceptions import AppError
from utils.time_utils import ms_to_iso, now_ms

_STORED_COUNT = 20
_DISPLAY_COUNT = 10
_MAX_KEYWORD_LENGTH = 100
_KEY_PREFIX = "k_"
_MAX_KEYWORD_BYTES = _MAX_KEYWORD_LENGTH * 4
_MAX_SEARCH_ID_LENGTH = len(_KEY_PREFIX) + (_MAX_KEYWORD_BYTES * 4 + 2) // 3


def normalize_search_text(value):
    return normalize("NFC", value).casefold() if isinstance(value, str) else ""


def _history_ref(uid):
    return db.reference(f"searchHistories/{uid}")


def _search_id(keyword):
    encoded = urlsafe_b64encode(keyword.encode("utf-8")).decode("ascii").rstrip("=")
    return _KEY_PREFIX + encoded


def _decode_search_id(search_id):
    if not search_id.startswith(_KEY_PREFIX) or len(search_id) > _MAX_SEARCH_ID_LENGTH:
        raise ValueError("Invalid search ID")
    encoded = search_id[len(_KEY_PREFIX):]
    padded = encoded + "=" * (-len(encoded) % 4)
    keyword = b64decode(padded, altchars=b"-_", validate=True).decode("utf-8")
    if (not keyword or keyword != keyword.strip() or
            len(keyword) > _MAX_KEYWORD_LENGTH or _search_id(keyword) != search_id):
        raise ValueError("Invalid search ID")
    return keyword


def _stored_keyword(key):
    if key.startswith(_KEY_PREFIX):
        try:
            return _decode_search_id(key)
        except ValueError:
            pass
    # ERD 방식으로 이미 저장된 일반 문자열 키도 읽는다.
    return key


def _entries(history):
    if isinstance(history, list):
        pairs = ((str(index), value) for index, value in enumerate(history))
    elif isinstance(history, dict):
        pairs = history.items()
    else:
        return []
    return sorted(
        ((searched_at, key, _stored_keyword(key)) for key, searched_at in pairs
         if type(searched_at) is int),
        reverse=True,
    )


def _api_entry(searched_at, keyword):
    return {
        "searchId": _search_id(keyword),
        "keyword": keyword,
        "searchedAt": ms_to_iso(searched_at),
    }


def list_recent_searches(uid):
    return [_api_entry(searched_at, keyword)
            for searched_at, _, keyword in _entries(_history_ref(uid).get())[:_DISPLAY_COUNT]]


def save_search(uid, keyword):
    if isinstance(keyword, str):
        keyword = keyword.strip()
    if keyword is None or keyword == "":
        raise trade_error("MISSING_REQUIRED_FIELD")
    invalid = AppError(400, "INVALID_SEARCH_TERM", "*검색어는 1~100자 사이의 문자열로 입력해주세요.")
    if not isinstance(keyword, str) or len(keyword) > _MAX_KEYWORD_LENGTH:
        raise invalid
    try:
        keyword.encode("utf-8")
    except UnicodeEncodeError as exc:
        raise invalid from exc

    normalized = normalize_search_text(keyword)

    def update(history):
        entries = _entries(history)
        stored = next((term for _, _, term in entries if normalize_search_text(term) == normalized), keyword)
        remaining = [(key, searched_at) for searched_at, key, term in entries
                     if normalize_search_text(term) != normalized]
        result = dict(remaining[:_STORED_COUNT - 1])
        result[_search_id(stored)] = now_ms()
        return result

    saved = _history_ref(uid).transaction(update)
    return next(_api_entry(searched_at, term) for searched_at, _, term in _entries(saved)
                if normalize_search_text(term) == normalized)


def remove_search(uid, search_id):
    try:
        normalized = normalize_search_text(_decode_search_id(search_id))
    except ValueError as exc:
        raise AppError(400, "INVALID_SEARCH_ID", "*검색 기록 ID가 올바르지 않습니다.") from exc

    def update(history):
        return {key: searched_at for searched_at, key, term in _entries(history)
                if normalize_search_text(term) != normalized}

    _history_ref(uid).transaction(update)


def clear_searches(uid):
    _history_ref(uid).delete()
