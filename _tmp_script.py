from pathlib import Path
path = Path('canopee4/index.html')
text = path.read_text(encoding='utf-8')
old_nav = '<h1 class="font-display text-2xl font-semibold text-black">Canop\u00e9e Bougie</h1>'
new_nav = '<h1 class="font-display text-2xl font-semibold text-black" style="color:#000000;">Canop\u00e9e Bougie</h1>'
old_footer = '<h4 class="font-display text-2xl font-semibold mb-4 text-black">Canop\u00e9e Bougie</h4>'
new_footer = '<h4 class="font-display text-2xl font-semibold mb-4 text-black" style="color:#000000;">Canop\u00e9e Bougie</h4>'
text = text.replace(old_nav.encode('utf-8').decode('unicode_escape'), new_nav.encode('utf-8').decode('unicode_escape'), 1)
text = text.replace(old_footer.encode('utf-8').decode('unicode_escape'), new_footer.encode('utf-8').decode('unicode_escape'), 1)
path.write_text(text, encoding='utf-8')
