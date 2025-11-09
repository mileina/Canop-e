from pathlib import Path

path = Path("src/Accueil2Page.tsx")
text = path.read_text(encoding="utf-8")

old = """        <button
          type="button"
          className={`theme-btn ${colorTheme === 'sapin' ? 'active' : ''}`}
          onClick={() => setColorTheme('sapin')}
          aria-label="Th���me Vert Sapin"
          title="Th���me Vert Sapin"
          style={{ backgroundColor: '#f6efe4' }}
        >"""

new = """        <button
          type="button"
          className={`theme-btn theme-btn--sapin ${colorTheme === 'sapin' ? 'active' : ''}`}
          onClick={() => setColorTheme('sapin')}
          aria-label="Th���me Vert Sapin"
          title="Th���me Vert Sapin"
        >"""

if old not in text:
  raise SystemExit("pattern not found")

path.write_text(text.replace(old, new, 1), encoding="utf-8")
