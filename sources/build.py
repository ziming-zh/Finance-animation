"""Build talk/index.html from the animated-talk template and story.js (the scenes).
Run from anywhere: python3 sources/build.py. Then run make_zh.py and make_voice.py."""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "talk", "index.html")
T = os.path.expanduser("~/.claude/skills/animated-talk/assets/template/index.html")
story = open(os.path.join(HERE, "story.js"), encoding="utf-8").read()
s = open(T, encoding="utf-8").read()
a = s.index("/* ---------- the story ---------- */"); b = s.index("/* ---------- the player ---------- */")
s = s[:a] + story + s[b:]
TITLE = "When dealers run short of capital, what happens to prices?"
DESC = ("When dealers run short of capital, trading now costs more and assets that lose when dealers delever "
        "pay a premium: Nagel (2012) and Adrian, Etula & Muir (2014), built up step by step.")
rep = [
    ("<title>TALK TITLE</title>", f"<title>Dealers' capital and asset prices</title>"),
    ('<meta property="og:title" content="TALK TITLE">', f'<meta property="og:title" content="{TITLE}">'),
    ('content="ONE SENTENCE for link previews. A narrated, animated story."', f'content="{DESC}"'),
    ('content="ONE SENTENCE: what the talk shows."', f'content="{DESC}"'),
    ('<span class="date">MONTH YEAR</span>', '<span class="date">December 2026</span>'),
    ('aria-label="TALK TITLE: an animated story"', f'aria-label="{TITLE} An animated story"'),
    ('<a href="https://github.com/OWNER/PROJECT" target="_blank" rel="noopener">PROJECT · GitHub</a>',
     '<span>Nagel (2012), Review of Financial Studies</span>'),
    ('<a href="/">home</a>', '<span>Adrian, Etula &amp; Muir (2014), Journal of Finance</span>'),
]
for x, y in rep:
    assert x in s, x
    s = s.replace(x, y)
# the template's control row is ~25px wider than a 375px phone; let it shrink there
s = s.replace("</style>", "@media (max-width:420px){.ctrl{gap:6px}.ctrl #play{min-width:0;padding:0 12px}.count{min-width:0}}\n</style>", 1)
s = re.sub(r'\n    <details class="transcript" id="transcriptBox">.*?</details>', '', s, flags=re.S)
assert 'id="article"' not in s and "TALK TITLE" not in s and "OWNER" not in s
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, "w", encoding="utf-8").write(s)
print("built", os.path.normpath(OUT))
