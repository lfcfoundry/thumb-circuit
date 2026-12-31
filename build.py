#!/usr/bin/env python3
"""Build play/index.html from src/. Edit src/, never play/index.html.

python3 build.py          write play/index.html
python3 build.py --check  fail if play/index.html does not match src/
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PAGE = ROOT / "play" / "index.html"
# Joined in this order with nothing added. One program is spread over these files,
# so a new file must be listed here at the right place.
PARTS = [
    "html/head.html",
    "style.css",
    "html/between-style-and-script.html",
    "js/early-setup.js",
    "html/body.html",
    "js/00-save-kit.js",
    "js/01-sprite-baker.js",
    "js/02-wake-keeper.js",
    "js/03-back-close.js",
    "js/04-stage-curtains.js",
    "js/05-art-toy-models.js",
    "js/06-art-3d-models.js",
    "js/07-track-shape.js",
    "js/08-webgl-renderer.js",
    "js/09-art-extras.js",
    "js/10-track-helpers.js",
    "js/11-sprites-and-trackside.js",
    "js/12-pickups-and-weather.js",
    "js/13-layout-garage-levels.js",
    "js/14-tour-and-rivals.js",
    "js/15-simulation.js",
    "js/16-drawing.js",
    "js/17-title-and-cards.js",
    "js/18-hud-and-effects.js",
    "js/19-results-and-rewards.js",
    "js/20-driver-portraits.js",
    "js/21-drivers-and-story.js",
    "js/22-suburbs-and-arcs.js",
    "html/tail.html",
]

built = b"".join((ROOT / "src" / part).read_bytes() for part in PARTS)
if "--check" in sys.argv:
    if built != PAGE.read_bytes():
        sys.exit("play/index.html does not match src/. Run: python3 build.py")
    print("play/index.html matches src/")
else:
    PAGE.write_bytes(built)
    print("wrote play/index.html (%d bytes)" % len(built))
