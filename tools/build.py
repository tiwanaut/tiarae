"""Builds the site's pages from src/shell.html and src/pages/*.html.

Run from the repository root:  python3 tools/build.py
"""
import pathlib, re, json

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHELL = (ROOT / 'src/shell.html').read_text()
ICONS = json.loads((ROOT / 'src/icons.json').read_text())
def icon(m):
    return f'<svg class="pi" viewBox="0 0 256 256" aria-hidden="true">{ICONS[m.group(1)]}</svg>'

PAGES = {
    'index':    ('TIARAE Hair | Synthetic braiding hair', 'Soft, full synthetic braiding hair in three textures and eighteen shades, delivered in Lagos and Ibadan.', ['js/home.js']),
    'shop':     ('Shop all | TIARAE Hair', 'Amara Curls, Noa Straight and Moriah Wave in eighteen shades. Delivery in Lagos within 24 to 48 hours and to Ibadan in 2 to 5 working days.', ['js/shop.js']),
    'product':  ('Braiding hair | TIARAE Hair', 'Choose your shade, length and number of bundles. Every shade is photographed in daylight.', ['js/product.js']),
    'about':    ('About | TIARAE Hair', 'TIARAE makes beautiful, high-quality braiding hair accessible, without compromise.', []),
    'guide':    ('Hair guide | TIARAE Hair', 'How to prepare TIARAE hair before braiding, and how to look after it while you wear it.', []),
    'care':     ('Customer care | TIARAE Hair', 'Delivery, returns, orders and answers to common questions. Message us on Instagram.', []),
    'checkout': ('Checkout | TIARAE Hair', 'Secure checkout with Paystack.', ['js/checkout.js']),
    'reset':    ('Reset your password | TIARAE Hair', 'Choose a new password for your TIARAE account.', ['js/reset.js']),
}

for name, (title, desc, scripts) in PAGES.items():
    body = (ROOT / 'src/pages' / f'{name}.html').read_text()
    body = re.sub(r'<i data-ph="([a-z-]+)"></i>', icon, body)
    html = SHELL.replace('<!--MAIN-->', body).replace('<!--TITLE-->', title).replace('<!--DESC-->', desc)
    html = html.replace('<!--PATH-->', '' if name == 'index' else name)
    html = html.replace('<!--SCRIPTS-->', ''.join(f'<script src="{s}"></script>' for s in scripts))
    html = re.sub(rf'data-p="{name}"', 'data-p="%s" class="on" aria-current="page"' % name, html)
    html = html.replace('<body>', f'<body data-page="{name}">')
    (ROOT / f"{'home' if name == 'index' else name}.html").write_text(html)
    print('built', name)
