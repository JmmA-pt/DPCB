"""Compatibility wrapper forwarding to app.py (Python + standalone HTML showroom)."""

from __future__ import annotations

from app import STYLE_TEMPLATES, ShowroomHandler, ensure_database, get_conn, main, row_to_dict, slugify

__all__ = [
    "STYLE_TEMPLATES",
    "ShowroomHandler",
    "ensure_database",
    "get_conn",
    "main",
    "row_to_dict",
    "slugify",
]

if __name__ == "__main__":
    main()
