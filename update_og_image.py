from pathlib import Path
from urllib.parse import quote
import html
import re

BASE_DIR = Path(__file__).resolve().parent
SKIP_DIRS = {"_backup_html", ".git", "node_modules", "__pycache__"}

WORKER_BASE_URL = "https://jasmin-bhatt-portfolio.yr676742.workers.dev"
IMAGE_ALT = "Jasmin Bhatt — Writer, Director, Actor, Poet, Author &amp; Tax Consultant"


def resolve_priority_image_url() -> str:
    portrait_dir = BASE_DIR / "assets" / "media" / "portrait"
    preferred_stems = ["New profile pic", "jasmin-bhatt-profile"]
    allowed_exts = {".jpg", ".jpeg", ".png", ".webp"}

    if portrait_dir.exists():
        for stem in preferred_stems:
            for file in portrait_dir.iterdir():
                if file.is_file() and file.stem == stem and file.suffix.lower() in allowed_exts:
                    encoded_name = quote(file.name)
                    return f"{WORKER_BASE_URL}/assets/media/portrait/{encoded_name}"

    return f"{WORKER_BASE_URL}/assets/media/portrait/jasmin-bhatt-profile.jpeg"


IMAGE_URL = resolve_priority_image_url()


def should_skip(path: Path) -> bool:
    return any(part in SKIP_DIRS for part in path.parts)


def extract_page_meta(content: str, html_path: Path) -> tuple[str, str, str]:
    title_match = re.search(r"<title>(.*?)</title>", content, flags=re.IGNORECASE | re.DOTALL)
    raw_title = title_match.group(1).strip() if title_match else "Jasmin Bhatt | Official Portfolio"
    safe_title = html.escape(html.unescape(raw_title), quote=True)

    desc_match = re.search(
        r'<meta\s+name="description"\s+content="([^"]*)"',
        content,
        flags=re.IGNORECASE,
    )
    raw_desc = (
        desc_match.group(1).strip()
        if desc_match
        else "Official Portfolio of Jasmin Bhatt — Writer, Director, Actor, Poet, Author, Storyteller, Educator & Tax Consultant."
    )
    safe_desc = html.escape(html.unescape(raw_desc), quote=True)

    rel_posix = html_path.relative_to(BASE_DIR).as_posix()
    page_url = WORKER_BASE_URL if rel_posix == "index.html" else f"{WORKER_BASE_URL}/{rel_posix}"

    return safe_title, safe_desc, page_url


def build_og_block(title: str, description: str, page_url: str) -> str:
    return f"""  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Jasmin Bhatt — Official Portfolio" />
  <meta property="og:url" content="{page_url}" />
  <meta property="og:title" content="{title}" />
  <meta property="og:description" content="{description}" />
  <meta property="og:image" content="{IMAGE_URL}" />
  <meta property="og:image:secure_url" content="{IMAGE_URL}" />
  <meta property="og:image:alt" content="{IMAGE_ALT}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{title}" />
  <meta name="twitter:description" content="{description}" />
  <meta name="twitter:image" content="{IMAGE_URL}" />
  <meta name="twitter:image:alt" content="{IMAGE_ALT}" />"""


def update_html_file(html_path: Path) -> bool:
    content = html_path.read_text(encoding="utf-8")
    title, description, page_url = extract_page_meta(content, html_path)
    og_block = build_og_block(title, description, page_url)

    # Remove existing og:* and twitter:* tags cleanly without leaving extra blank lines
    cleaned = re.sub(
        r'^[ \t]*<meta\s+(?:property="og:[^"]*"|name="twitter:[^"]*")\s+[^>]*>[ \t]*\r?\n?',
        "",
        content,
        flags=re.IGNORECASE | re.MULTILINE,
    )

    if re.search(r'<meta\s+name="description"[^>]*>', cleaned, flags=re.IGNORECASE):
        updated = re.sub(
            r'(<meta\s+name="description"[^>]*>)',
            rf"\1\n{og_block}",
            cleaned,
            count=1,
            flags=re.IGNORECASE,
        )
    elif re.search(r"</head>", cleaned, flags=re.IGNORECASE):
        updated = re.sub(
            r"(</head>)",
            rf"{og_block}\n\1",
            cleaned,
            count=1,
            flags=re.IGNORECASE,
        )
    else:
        return False

    if updated != content:
        html_path.write_text(updated, encoding="utf-8")
        return True
    return False


def main() -> None:
    print(f"Using OG Image URL: {IMAGE_URL}\n")
    html_files = [p for p in BASE_DIR.rglob("*.html") if not should_skip(p)]
    updated_count = 0

    for file_path in sorted(html_files):
        if update_html_file(file_path):
            updated_count += 1
            print(f"[Updated] {file_path.relative_to(BASE_DIR)}")
        else:
            print(f"[Unchanged] {file_path.relative_to(BASE_DIR)}")

    print(f"\nDone. {updated_count} HTML file(s) updated.")


if __name__ == "__main__":
    main()