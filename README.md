# When dealers run short of capital, what happens to prices?

A narrated, animated talk: **https://aisys.me/Finance-animation/** (中文: https://aisys.me/Finance-animation/zh/)

When the dealers who stand between buyers and sellers run short of capital, two things happen. Over days, trading
right now costs more: dealers ask more per unit of risk to carry inventory, so the return to supplying liquidity
rises with the VIX (Nagel 2012, *Evaporating Liquidity*). Over decades, assets that lose when dealers are forced
to delever pay a premium: shocks to broker-dealer leverage price size, value, momentum and Treasury portfolios
with a single factor (Adrian, Etula & Muir 2014, *Financial Intermediaries and the Cross-Section of Asset Returns*).

The talk builds both results from one running example (one dealer, one stock at $100), explaining the model,
the formulas and the tests step by step. 28 scenes, about 28 minutes in English and 30 in Chinese.

## Layout

- `talk/`: the published site (one HTML page per language, voice clips, music). Served by GitHub Pages on every push to `main`.
- `sources/story.js`: the scenes. Every number shown or said is computed there, and a check throws if the narration disagrees.
- `sources/build.py`: builds `talk/index.html` from the animated-talk template and `story.js`.
- `sources/zh/write_zh.py`: the Chinese narration and on-screen text (rewritten, not translated).
- `sources/say.json`, `sources/zh/say.json`: pronunciations for the voices.
- `sources/outline.md`, `sources/spine.md`: each slide's claim, what it leaves unexplained, and the story's spine.

## Rebuilding

```
python3 sources/zh/write_zh.py
python3 sources/build.py
python3 make_zh.py --src talk/index.html --narr sources/zh/narration.json --strings sources/zh/strings.json
python3 make_voice.py --page talk/index.html --engine edge --voice en-US-AndrewMultilingualNeural --rate 0 --say sources/say.json
python3 make_voice.py --page talk/index.html --lang zh --say sources/zh/say.json
```

The scripts come from the animated-talk skill. Voices: Microsoft edge-tts (`en-US-AndrewMultilingualNeural`,
`zh-CN-YunjianNeural`). The figures marked "schematic" are redrawn by eye from the papers, not from their data.
