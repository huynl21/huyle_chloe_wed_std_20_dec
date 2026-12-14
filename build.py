# Ghép src/* thành file HTML độc lập (logo, CSS, JS nhúng sẵn)
import base64, pathlib
here = pathlib.Path(__file__).parent; src = here / 'src'
rd = lambda n: (src / n).read_text(encoding='utf-8')
parts = {'/*__BASE_CSS__*/': rd('base.css'), '/*__CARD_CSS__*/': rd('card.css'), '/*__RENDER_JS__*/': rd('render.js')}
logo = 'data:image/png;base64,' + base64.b64encode((here / 'logo.png').read_bytes()).decode()
for s, out in [('a.html', 'index.html'), ('tao-thiep.html', 'tao-thiep.html')]:
    html = rd(s)
    for k, v in parts.items(): html = html.replace(k, v)
    html = html.replace('__LOGO__', logo)
    assert '/*__' not in html and '<!--__' not in html and '__LOGO__' not in html, s
    (here / out).write_text(html, encoding='utf-8'); print(out, len(html))
