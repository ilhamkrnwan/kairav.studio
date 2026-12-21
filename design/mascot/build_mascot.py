"""Export the layered mascot SVG as Lottie and refresh the standalone demo.

Run python design/mascot/build_mascot.py. Use --hub PATH only for an explicit
export to an assets-hub web-app directory. No external Python packages required.
"""
import argparse
import json
import re
from pathlib import Path
from xml.etree import ElementTree as ET

OUT = Path(__file__).resolve().parent
DEMO = OUT.parent / "contoh"
NAME = "mascot-kairav-chameleon"
FR, OP = 30, 150

# Pivots are local to the illustration, before the SVG's outer framing transform.
BLINK = [(0, [100, 100]), (74, [100, 100]), (76, [100, 0]), (78, [100, 0]),
         (80, [100, 100]), (OP, [100, 100])]
MOTION = {
    "body": ((300, 640), {"s": [(0, [100, 100]), (75, [100, 101.3]), (OP, [100, 100])]}),
    "wave": ((394, 523), {"r": [(0, 0), (7, 6), (14, -5), (21, 6), (28, -5), (37, 0), (OP, 0)]}),
    "head": ((272, 415), {"r": [(0, 0), (18, -4), (46, 0), (95, 2), (OP, 0)]}),
    "tail": ((170, 614), {"r": [(0, 0), (65, 5), (OP, 0)]}),
    "left": ((175, 237), {"s": BLINK}),
    "right": ((369, 237), {"s": BLINK}),
}
for side in ("left", "right"):
    MOTION[f"wink-{side}"] = ((0, 0), {"o": [(0, 0), (76, 0), (77, 100), (78, 0), (OP, 0)]})
    MOTION[f"pupil-{side}"] = ((0, 0), {"p": [(0, [0, 0]), (15, [0, 0]), (28, [11, -5]),
                                                 (66, [11, -5]), (79, [-10, 3]), (120, [-10, 3]), (OP, [0, 0])]})


def hexrgb(h):
    h = h.lstrip("#")
    return [round(int(h[i:i + 2], 16) / 255, 3) for i in (0, 2, 4)]


# ---------------------------------------------------------------- path helpers
def parse(d):
    """SVG path with absolute M, L, C, Z only -> list of [vertex, in, out] and closed flag."""
    if re.search(r"[^MLCZ0-9.\s-]", d):
        raise ValueError(f"Unsupported SVG path: {d}")
    toks = re.findall(r"[MLCZ]|-?\d*\.?\d+", d)
    pts, i, cur, closed = [], 0, None, False
    while i < len(toks):
        c = toks[i]; i += 1
        if c in "ML":
            x, y = float(toks[i]), float(toks[i + 1]); i += 2
            pts.append([[x, y], [0, 0], [0, 0]]); cur = (x, y)
        elif c == "C":
            x1, y1, x2, y2, x, y = map(float, toks[i:i + 6]); i += 6
            pts[-1][2] = [x1 - cur[0], y1 - cur[1]]
            pts.append([[x, y], [x2 - x, y2 - y], [0, 0]]); cur = (x, y)
        elif c == "Z":
            closed = True
    if closed and len(pts) > 1 and pts[0][0] == pts[-1][0]:
        pts[0][1] = pts[-1][1]; pts.pop()
    return pts, closed


def st(v):
    return {"a": 0, "k": v}


def kf(frames):
    """an animated property from [(frame, value)], eased for a smooth loop"""
    out = []
    for f, v in frames:
        v = list(v) if isinstance(v, (list, tuple)) else [v]
        out.append({"t": f, "s": v, "o": {"x": [0.4], "y": [0]}, "i": {"x": [0.2], "y": [1]}})
    return {"a": 1, "k": out}


def transform(name):
    pivot, motion = MOTION.get(name, ((0, 0), {}))
    props = {"a": st(pivot), "p": st(pivot), "s": st([100, 100]), "r": st(0), "o": st(100)}
    props.update({key: kf(frames) for key, frames in motion.items()})
    return {"ty": "tr", **props}


def shape(node):
    name = node.get("data-part", "")
    tag = node.tag.split("}")[-1]
    if "opacity" in node.attrib and "o" not in MOTION.get(name, (None, {}))[1]:
        raise ValueError(f"Unexpected static opacity on {name or tag}")
    if "transform" in node.attrib:
        raise ValueError(f"Unexpected nested transform on {name or tag}")
    items = []
    if tag == "g":
        # The renderer paints later items first.
        items = [shape(child) for child in reversed(node)]
    elif tag == "path":
        for part in node.get("d").split("M")[1:]:
            points, closed = parse("M" + part)
            path = dict(zip(("v", "i", "o"), zip(*points)))
            items.append({"ty": "sh", "ks": st({**path, "c": closed})})
    elif tag == "ellipse":
        center = [float(node.get(k)) for k in ("cx", "cy")]
        size = [2 * float(node.get(k)) for k in ("rx", "ry")]
        items.append({"ty": "el", "p": st(center), "s": st(size)})
    else:
        raise ValueError(f"Unsupported SVG element: {tag}")

    if node.get("stroke"):
        items.append({"ty": "st", "c": st(hexrgb(node.get("stroke")) + [1]), "o": st(100),
                      "w": st(float(node.get("stroke-width"))), "lc": 2, "lj": 2})
    if node.get("fill", "none") != "none":
        items.append({"ty": "fl", "c": st(hexrgb(node.get("fill")) + [1]), "o": st(100), "r": 1})
    return {"ty": "gr", "nm": name or tag, "it": [*items, transform(name)]}


def lottie(svg):
    root = ET.fromstring(svg)
    frame, = root
    body, = frame
    match = re.fullmatch(r"translate\((\d+) (\d+)\) scale\(([\d.]+)\)", frame.get("transform", ""))
    if not match or root.get("viewBox") != "0 0 600 640":
        raise ValueError("Expected a 600x640 SVG with translation and uniform scale")
    x, y, scale = map(float, match.groups())
    layer = {"ddd": 0, "ind": 1, "ty": 4, "nm": NAME, "sr": 1, "ao": 0, "bm": 0, "ip": 0, "op": OP, "st": 0,
             "ks": {"o": st(100), "r": st(0), "p": st([x, y, 0]), "a": st([0, 0, 0]),
                    "s": st([scale * 100, scale * 100, 100])}, "shapes": [shape(body)]}
    return json.dumps({"v": "5.7.0", "nm": NAME, "fr": FR, "ip": 0, "op": OP, "w": 600, "h": 640,
                       "ddd": 0, "assets": [], "layers": [layer]}, separators=(",", ":"))


def embed(page, svg, slot="mascot"):
    # Inline artwork also works with file:// and with scripting disabled.
    start, end = f"<!-- {slot}:start -->", f"<!-- {slot}:end -->"
    if page.count(start) != 1 or page.count(end) != 1:
        raise ValueError("Expected one marked mascot slot")
    before, rest = page.split(start)
    return before + start + "\n" + svg + "\n" + end + rest.split(end)[1]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--hub", type=Path)
    hub = parser.parse_args().hub
    svg = (OUT / f"{NAME}.svg").read_text(encoding="utf-8").strip()
    animation = lottie(svg)
    preview = OUT / "preview.html"
    index = DEMO / "index.html"
    portrait = (OUT / "kaikai-about.svg").read_text(encoding="utf-8").strip()
    ET.fromstring(portrait)
    gallery = embed(preview.read_text(encoding="utf-8"), svg)
    files = {preview: embed(gallery, portrait, "about")}
    if index.is_file():
        files[index] = embed(index.read_text(encoding="utf-8"), svg)
    about = DEMO / "tentang.html"
    if about.is_file():
        files[about] = embed(about.read_text(encoding="utf-8"), portrait, "about")
    files[OUT / f"{NAME}.json"] = animation
    if hub:
        files[hub / "lottie" / f"{NAME}.json"] = animation
        files[hub / "illustrations" / f"{NAME}.svg"] = svg + "\n"
    for path, content in files.items():
        if not path.exists() or path.read_text(encoding="utf-8") != content:
            path.write_text(content, encoding="utf-8")
            print(f"Updated {path}")

    # Preserve source bytes, including line endings, in the portable demo.
    if (DEMO / "mascot").is_dir():
        for path in (preview, OUT / f"{NAME}.json", OUT / f"{NAME}.svg", OUT / "mascot.js", OUT / "mascot.css"):
            target = DEMO / "mascot" / path.name
            data = path.read_bytes()
            if not target.exists() or target.read_bytes() != data:
                target.write_bytes(data)
                print(f"Updated {target}")


if __name__ == "__main__":
    main()
