"""Download and verify all 78 authentic 1909 Rider-Waite-Smith Tarot cards
from Wikimedia Commons (Category:Rider-Waite-Smith_tarot_deck_(TaionWC)).
"""

import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARDS_DIR = os.path.join(ROOT_DIR, "assets", "cards")
MANIFEST_PATH = os.path.join(CARDS_DIR, "manifest.json")
USER_AGENT = "AstraeaTarotLocalBeta/0.1 (local-study-app; https://localhost)"
MIN_BYTES = 12000

MAJOR_NAMES = [
    (0, "Fool"),
    (1, "Magician"),
    (2, "High Priestess"),
    (3, "Empress"),
    (4, "Emperor"),
    (5, "Hierophant"),
    (6, "Lovers"),
    (7, "Chariot"),
    (8, "Strength"),
    (9, "Hermit"),
    (10, "Wheel of Fortune"),
    (11, "Justice"),
    (12, "Hanged Man"),
    (13, "Death"),
    (14, "Temperance"),
    (15, "Devil"),
    (16, "Tower"),
    (17, "Star"),
    (18, "Moon"),
    (19, "Sun"),
    (20, "Judgement"),
    (21, "World"),
]

SUIT_PREFIXES = [
    ("Wands", "wands"),
    ("Cups", "cups"),
    ("Swords", "swords"),
    ("Pents", "pentacles"),
]


def build_card_map():
    """Return list of (wikimedia_file_title, local_filename, card_id) for all 78 cards."""
    entries = []
    for num, name in MAJOR_NAMES:
        wiki_title = f"File:RWS Tarot {num:02d} {name}.jpg"
        local_name = f"maj-{num:02d}.jpg"
        entries.append((wiki_title, local_name, f"maj-{num:02d}"))
    for wiki_suit, local_suit in SUIT_PREFIXES:
        for rank in range(1, 15):
            wiki_title = f"File:{wiki_suit}{rank:02d}.jpg"
            local_name = f"{local_suit}-{rank:02d}.jpg"
            entries.append((wiki_title, local_name, f"{local_suit}-{rank:02d}"))
    return entries


def is_valid_jpeg(filepath):
    if not os.path.isfile(filepath):
        return False
    size = os.path.getsize(filepath)
    if size < MIN_BYTES:
        return False
    with open(filepath, "rb") as f:
        header = f.read(3)
    return header == b"\xff\xd8\xff"


def fetch_json(url, retries=5):
    delay = 1.0
    for attempt in range(retries):
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        try:
            with urllib.request.urlopen(req, timeout=25) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as err:
            if err.code in (429, 500, 502, 503, 504) and attempt < retries - 1:
                time.sleep(delay)
                delay *= 2
                continue
            raise
        except Exception:
            if attempt < retries - 1:
                time.sleep(delay)
                delay *= 2
                continue
            raise


def resolve_thumb_urls(entries):
    """Query Wikimedia imageinfo in batches of 20 for 500px JPEG thumbnails."""
    url_map = {}
    for i in range(0, len(entries), 20):
        batch = entries[i : i + 20]
        titles = "|".join(item[0] for item in batch)
        api_url = (
            "https://commons.wikimedia.org/w/api.php?action=query"
            f"&titles={urllib.parse.quote(titles)}"
            "&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=500&format=json"
        )
        data = fetch_json(api_url)
        pages = data.get("query", {}).get("pages", {})
        for page in pages.values():
            title = page.get("title", "")
            info_list = page.get("imageinfo") or []
            if info_list:
                info = info_list[0]
                url_map[title] = {
                    "thumburl": info.get("thumburl") or info.get("url"),
                    "url": info.get("url"),
                    "width": info.get("thumbwidth") or info.get("width"),
                    "height": info.get("thumbheight") or info.get("height"),
                }
        time.sleep(0.25)
    return url_map


def download_file(url, dest_path, retries=5):
    delay = 1.2
    tmp_path = dest_path + ".part"
    for attempt in range(retries):
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                data = resp.read()
            if len(data) < MIN_BYTES or data[:3] != b"\xff\xd8\xff":
                raise ValueError(f"Invalid JPEG payload ({len(data)} bytes)")
            with open(tmp_path, "wb") as f:
                f.write(data)
            os.replace(tmp_path, dest_path)
            return len(data)
        except urllib.error.HTTPError as err:
            if err.code in (429, 500, 502, 503, 504) and attempt < retries - 1:
                time.sleep(delay)
                delay *= 2
                continue
            raise
        except Exception:
            if attempt < retries - 1:
                time.sleep(delay)
                delay *= 2
                continue
            raise


def verify_all(entries):
    valid = 0
    missing = []
    for _, local_name, card_id in entries:
        path = os.path.join(CARDS_DIR, local_name)
        if is_valid_jpeg(path):
            valid += 1
        else:
            missing.append(local_name)
    print(f"Verified {valid}/{len(entries)} valid JPEG card images.")
    if missing:
        print("Missing/invalid:", ", ".join(missing))
        return False
    return True


def main():
    entries = build_card_map()
    if "--verify" in sys.argv:
        ok = verify_all(entries)
        sys.exit(0 if ok else 1)

    os.makedirs(CARDS_DIR, exist_ok=True)
    needed = [e for e in entries if not is_valid_jpeg(os.path.join(CARDS_DIR, e[1]))]

    if not needed:
        print("All 78 card images already exist and are valid.")
    else:
        print(f"Resolving Wikimedia URLs for {len(needed)} card(s)...")
        url_map = resolve_thumb_urls(needed)
        for idx, (wiki_title, local_name, card_id) in enumerate(needed, start=1):
            meta = url_map.get(wiki_title)
            if not meta or not meta.get("thumburl"):
                raise RuntimeError(f"Missing Wikimedia imageinfo for {wiki_title}")
            dest_path = os.path.join(CARDS_DIR, local_name)
            size = download_file(meta["thumburl"], dest_path)
            print(f"[{idx}/{len(needed)}] Saved {local_name} ({size // 1024} KB)")
            time.sleep(0.25)

    manifest = {
        "source": "Wikimedia Commons — Rider-Waite-Smith 1909 (Public Domain, Pam-A)",
        "count": len(entries),
        "cards": {
            card_id: {
                "file": local_name,
                "wikimediaTitle": wiki_title,
                "bytes": os.path.getsize(os.path.join(CARDS_DIR, local_name)),
            }
            for wiki_title, local_name, card_id in entries
            if is_valid_jpeg(os.path.join(CARDS_DIR, local_name))
        },
    }
    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    if not verify_all(entries):
        sys.exit(1)


if __name__ == "__main__":
    main()
