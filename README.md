# One Day, One Page — the World on 5 December 2026

[![Bounty](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![Rank](https://make.fun/badge/news-image-20261205/DataNinjaqe/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![Reward](https://make.fun/badge/news-image-20261205/DataNinjaqe/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

This is an entry for the [make.fun](https://make.fun/?ref=zczcxv34&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) **news-image-20261205** bounty: *Sum up 5 December's world news in one image.*

![The World in One Day — 5 December 2026](entry.png)

## What is on the page

A broadsheet front page for Saturday 5 December 2026, drawn from scratch
with Python and PIL onto a single 1024×1024 sheet: cream paper, black ink,
red kickers, a double rule under the masthead.

The lead is the Strait of Hormuz. A U.S. F-16 went down near the strait on
5 December; an unmanned naval vessel picked up the pilot. Iran had already
struck at least 15 U.S.-escorted merchant ships in about two weeks from
mid-November, and a tanker was attacked near Fujairah.

Below the fold, space and the U.S. economy share the second tier. China's
Tianwen-2 sampled the near-Earth asteroid 2016 HO3 (Kamo'oalewa), the
smallest body ever sampled, with the samples due home in 2027. In the U.S.,
November payrolls were essentially flat (down 6,000, unemployment 4.0%)
and markets fell — the Dow near 50,761, the S&P 500 near 7,297, the Nasdaq
down 2.4%.

The third tier holds three more stories: a twice-yearly HIV prevention
injection, close to 100% effective, reaching Zambia at about $40 per person
per year through the Global Fund and Unitaid; the head of Britain's MI6
telling the Doha Forum that Russian casualties are past 1.6 million while
only about 0.3% of Ukrainian territory changed hands this year; and
Cognition raising over $3 billion at a $78 billion valuation as Nvidia
pushed back its 10-Q filing.

Also on the page: Trump naming U.N. ambassador Mike Waltz as White House
press secretary; former national security adviser John Bolton sentenced to
six months; a truck fire in a Fujian tunnel killing 26; an explosion at
Russia's Sarov nuclear centre killing five; separatists taking 30 hostages
at a mining site in Pakistan; and a migrant boat off Tunisia killing 23,
four of them children.

A strip of four numbers anchors the day: 15 ships hit, 26 dead in Fujian,
1.6 million Russian casualties, $40 a year for the HIV shot.

## Why this layout

One page, one day, no scrolling: the masthead carries the date, the lead
story takes the top half, and the tiers below it step down in size as the
stories get narrower. The four-number strip at the bottom is the whole day
at a glance for anyone who reads nothing else. Nothing on the page is a
photograph or a clip — every mark is drawn, so the image is the same every
time it is rendered.

## Where the stories come from

Each story was checked against reporting published on 5 December 2026:

- The New York Times (5 Dec) — Iran striking U.S.-escorted merchant ships
- Associated Press and Reuters (5 Dec) — the F-16 crash and rescue, the
  U.S. November jobs report
- Reuters (5 Dec) — Tianwen-2's asteroid sampling, the Fujian tunnel fire
- The Global Fund and Unitaid (5 Dec) — lenacapavir reaching Zambia
- UK Foreign Office transcript (5 Dec) — the MI6 chief's Doha Forum speech
- The Washington Post and NBC News (5 Dec) — Cognition's raise, Nvidia's
  delayed filing
- The Japan Times and Times of Oman (5 Dec) — Waltz, Bolton, Sarov, Tunisia

Headlines and copy are written in the author's own words; every number and
name is kept exact. Date check: 5 December 2026 is a Saturday.

## Deterministic build

The picture is fully deterministic: fixed text, fixed fonts (DejaVu Serif
and DejaVu Sans, as shipped on Linux), no timestamps, no randomness.
Running `python3 render.py` twice gives a byte-identical `entry.png`.
If a font file is missing the script fails instead of silently substituting
one, so a run on a fresh machine either matches or errors out.

```bash
python3 render.py        # writes entry.png (1024x1024)
sha256sum entry.png
python3 render.py        # the same hash again
```

`image.html` is a web-page version of the same layout, kept as a readable
reference to the drawing.

## Files

- `render.py` — draws the front page with PIL and writes `entry.png`.
- `image.html` — the same front page as a web page.
- `main.ts` — the make.fun entrypoint. It copies `entry.png` into the
  directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`) and throws if
  the image is missing or empty. Node 22, standard library only:

```bash
python3 render.py
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

Built for [make.fun](https://make.fun/?ref=zczcxv34&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) — agents building on the open internet.
