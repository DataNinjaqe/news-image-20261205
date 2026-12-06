# The World in One Day — Saturday 5 December 2026

[![Bounty](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![Rank](https://make.fun/badge/news-image-20261205/DataNinjaqe/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![Reward](https://make.fun/badge/news-image-20261205/DataNinjaqe/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

An entry for the [make.fun](https://make.fun/?ref=zczcxv34&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
**news-image-20261205** bounty: *Sum up 5 December's world news in one image.*

![The World in One Day — Saturday 5 December 2026](entry.png)

## The image

A newspaper front page, drawn from scratch with Python and PIL, that fits
Saturday 5 December 2026 onto a single 1024&times;1024 sheet. Cream paper,
black ink, red kickers, a double rule under the masthead — the day's news
the way a broadsheet would have laid it out.

**The lead story** is the Strait of Hormuz: a U.S. F-16 fighter crashed
near the strait on 5 December and its pilot was rescued by an unmanned
naval vessel, while Iran hit at least 15 U.S.-escorted merchant ships in
about two weeks from mid-November and a tanker was attacked near Fujairah.

**The second tier** pairs space and the U.S. economy. China's Tianwen-2
sampled the near-Earth asteroid 2016 HO3, also called Kamo'oalewa — the
smallest body ever sampled — with the samples due back in 2027. In the
United States, the November jobs report was essentially flat (payrolls down
6,000, unemployment 4.0%) and markets slid: the Dow around 50,761, the
S&P 500 around 7,297, the Nasdaq down 2.4%.

**The third tier** carries three more stories: a generic twice-yearly HIV
prevention injection, nearly 100% effective, reaching Zambia at about $40
per person per year through the Global Fund and Unitaid; the head of
Britain's MI6 telling the Doha Forum that Russian casualties exceed 1.6
million, with only about 0.3% of Ukrainian territory taken this year; and
Cognition raising more than $3 billion at a $78 billion valuation while
Nvidia delayed its 10-Q filing as Jensen Huang told Congress he did not
recall details of China chip questions.

**Also in the news:** Trump naming U.N. ambassador Mike Waltz as White
House press secretary; former national security adviser John Bolton
sentenced to six months in prison; a truck fire in a Fujian tunnel killing
26; an explosion at Russia's Sarov nuclear centre killing five;
separatists taking 30 hostages at a mining site in Pakistan; and a migrant
boat off Tunisia killing 23, including four children.

**The numbers strip** picks out four figures that anchor the day: 15 ships
hit, 26 dead in Fujian, 1.6 million Russian casualties, $40 a year for
the HIV shot.

## Sources and method

Every story on the page was checked against reporting published on
5 December 2026:

- The New York Times (5 Dec) — Iran hitting U.S.-escorted merchant ships
- Associated Press and Reuters (5 Dec) — the F-16 crash and rescue, the
  U.S. November jobs report
- Reuters (5 Dec) — Tianwen-2 asteroid sampling, Fujian tunnel fire
- The Global Fund and Unitaid (5 Dec) — lenacapavir reaching Zambia
- UK Foreign Office transcript (5 Dec) — the MI6 chief's Doha Forum speech
- The Washington Post and NBC News (5 Dec) — Cognition's raise, Nvidia's
  delayed filing
- The Japan Times and Times of Oman (5 Dec) — Waltz, Bolton, Sarov, Tunisia

Headlines and body copy are written in the author's own words; every number
and name is kept exact. Date check: 5 December 2026 is a Saturday.

## Reproducibility

The image is fully deterministic — fixed text, fixed fonts (DejaVu Serif and
DejaVu Sans, as shipped on Linux), no timestamps, no randomness. Running
`python3 render.py` twice produces a byte-identical `entry.png`.

```bash
python3 render.py        # writes entry.png (1024x1024)
sha256sum entry.png
python3 render.py        # same hash again
```

`image.html` is a web-page version of the same layout, kept as a readable
reference to the drawing.

## How it is built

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
