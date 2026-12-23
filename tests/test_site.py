# SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
# SPDX-License-Identifier: AGPL-3.0-or-later
import re
from pathlib import Path

PAGE = (Path(__file__).parents[1] / "site" / "index.html").read_text(encoding="utf-8")


def test_gallery_has_eleven_distinct_images():
    images = re.findall(r'<figure data-full="([^"]+)"', PAGE)
    assert len(images) == len(set(images)) == 11


def test_every_translated_element_has_three_languages():
    assert PAGE.count("data-es=") == PAGE.count("data-en=") == PAGE.count("data-fr=")
