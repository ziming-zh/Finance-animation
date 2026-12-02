# Outline of main.pdf (31 slides) and what it leaves unexplained

Deck: "Financial Intermediaries, Liquidity Provision, and Asset Prices": Nagel (2012, RFS) and
Adrian, Etula & Muir (2014, JF). Tags: C claim, E evidence, M model/formula, X example, D internal detail, Q open question.

## Each slide's claim in one sentence

| # | Tag | Claim |
|---|---|---|
| 1 | – | Title: two papers on intermediaries, liquidity provision and asset prices. |
| 2 | – | Section title: Nagel (2012), "Evaporating Liquidity". |
| 3 | C | In 2007–09 trading quickly became very expensive; this could be adverse selection (information) or a fall in liquidity supply, and Nagel measures how much, and how predictably, the return to supplying liquidity rose (channel 2). |
| 4 | M | A Kyle-type model: liquidity traders, informed traders who see news one period early, and a competitive CARA market maker who buys γ·(expected value − price); γ is the aggressiveness of liquidity supply. |
| 5 | M | Market clearing gives P = v + (1/γ + φ)x; of next period's return only −x/γ is predictable, so a price pushed down by public selling rebounds by |x|/γ, the market maker's pay for holding inventory. |
| 6 | C | A short-term reversal strategy (buy recent losers, sell recent winners) does what a market maker does; the information part of price impact is permanent, the inventory part reverses. |
| 7 | M | Across N stocks with a 50% margin, the market maker's return per dollar of capital tends to √(2π)·σx/γ: the supply price of liquidity (1/γ) times the demand for it (σx). |
| 8 | M | Inventories are unobservable, but lagged market-adjusted returns are correlated with them (ρ), so the reversal strategy's return is ρ times the market maker's return and tracks its time variation if ρ is stable. |
| 9 | D | Data: CRSP daily 1998–2010, transaction prices and (Nasdaq) quote midpoints, 48 industry portfolios, VIX. |
| 10 | E | Liquidity provision paid 0.29%/day (Sharpe 9.6) with positive skew and no crash loss; industry reversals earn ≈ 0, so imbalances are stock-specific. |
| 11 | E | The reversal return swings from ≈1%/day to <0.2%/day, spikes in crises (1998, 2000–01, above 1998 in 2008) and moves with VIX. |
| 12 | M | Main test: regress the day-t reversal return on VIX from day t−5 (before every return the strategy uses), with a pre-decimalization dummy and the past 4-week market return, Newey–West errors. |
| 13 | E | VIX predicts the return in all 9 specifications: +16 VIX points ⇒ +0.22%/day (vs. 0.29% average); adj. R² 7% daily, 56% monthly; even industry reversals pay at VIX = 60. |
| 14 | M/E | Higher returns could be pay for more risk (Sharpe constant) or a higher price of risk (Sharpe rises); a two-step estimate shows the conditional Sharpe ratio rises with VIX, so liquidity supply withdraws. |
| 15 | C | Conclusion: reversal returns proxy the return to liquidity provision; it rose ~10× in 2007–09 with VIX; Sharpe ratios rise; liquidity evaporates partly because suppliers demand more. |
| 16 | – | Section title: AEM (2014). |
| 17 | C | The household SDF needs assumptions that fail; intermediaries trade everything cheaply and constantly, so their marginal value of wealth should price assets, and broker-dealer leverage can measure it. |
| 18 | M | With margin constraints, even risk-neutral intermediaries value a dollar more in tight-funding states; positing that value ≈ a − b·ln(leverage) gives E[R] = λ·Cov(ln leverage, R) with λ > 0. |
| 19 | C | Funding-constraint models (procyclical leverage) predict a positive price of leverage risk, equity-capital models a negative one; AEM find positive. |
| 20 | D | Leverage = assets / (assets − liabilities) for the broker-dealer sector (Flow of Funds, quarterly, 1968–2009); ≈20× in 2010Q4; use innovations, not levels. |
| 21 | E | The leverage factor (seasonally adjusted log change) falls with shrinking balance sheets, volatility spikes, wider credit spreads and falling financial stocks. |
| 22 | E | Leverage drops sharply in crises; households' leverage falls when assets rise, broker-dealers' rises: broker-dealer leverage is procyclical. |
| 23 | M | Two-pass regressions (time-series betas, then a cross-section of mean returns on betas) on 41 portfolios (25 size–B/M, 10 momentum, 6 Treasuries), addressing the Lewellen–Nagel–Shanken critique. |
| 24 | E | One factor gives R² 0.77, intercept ≈ 0, λ = 62% p.a.; CAPM and FF3 fail; it matches a 5-factor benchmark; the market adds nothing. |
| 25 | E | Realized vs. predicted returns line up on the 45° line for the leverage factor, not for FF3; exceptions are Mom 10 and S1B1. |
| 26 | E | Dropping either problem portfolio, the leverage model is no longer rejected while the 5-factor model still is. |
| 27 | E | The price of leverage risk is similar across size–B/M, size–momentum and Treasuries (53–70% p.a.). |
| 28 | M | The 62% is inflated by noise in a non-traded factor (≈ ×6); the traded price is ≈10% p.a.; noise also explains weak time-series fits. |
| 29 | E | Robustness: placebo factors, start dates, pre-crisis sample, a mimicking portfolio, leverage-beta sorts, link to betting-against-beta. |
| 30 | C/Q | Takeaways; caveats: netted, quarterly, book-value data; noisy factor; He–Kelly–Manela find the opposite sign with market capital ratios. |
| 31 | C | Same mechanism in both: tight funding ⇒ intermediaries shrink balance sheets ⇒ the price of liquidity rises (Nagel) and assets that do badly then carry premia (AEM). |

## What a general finance reader needs explained or motivated

Concepts used without explanation:
- immediacy, liquidity provision, market maker inventory; "liquidity evaporated"
- adverse selection vs. inventory (supply) explanations of price impact
- Kyle-type model; liquidity (noise) traders; informed traders seeing news early; zero net supply
- CARA utility and why it gives a linear demand; γ as risk-bearing capacity (why ↓ in risk)
- order imbalance x and why market clearing makes the dealer's inventory −x
- φ as a regression coefficient (signal-to-noise of order flow)
- permanent vs. transitory price impact; martingale prices (Glosten–Milgrom); negative autocorrelation
- Reg T 50% margin and "capital needed"; $1 long / $1 short normalization
- market-adjusted (market-hedged) returns; why subtract the market
- bid–ask bounce (why transaction prices vs. quote midpoints)
- annualized Sharpe ratio; skewness as crash risk
- VIX (option-implied 30-day S&P 500 volatility, annualized)
- predictive regression with a lag; why t−5; why VIX/√250
- decimalization (tick size 1/16 before April 2001); past market return as a capital proxy
- Newey–West standard errors (overlapping positions); why monthly R² ≫ daily R²
- Grossman–Miller: compensation proportional to risk; price of risk vs. quantity of risk
- κ = √(π/2) (mean absolute value vs. standard deviation)
- SDF, marginal value of wealth, "bad times"; why the household SDF fails
- shadow value of a funding (margin) constraint; why it creates state prices with risk neutrality
- leverage (assets / equity), repo funding, haircuts/margins
- procyclical vs. countercyclical leverage; passive vs. active balance-sheet management
- log changes as innovations; seasonal adjustment in real time; Flow of Funds data
- two-pass (Fama–MacBeth) regressions; price of risk λ; intercept λ0; pricing errors α
- MAPE, χ² test, Shanken correction; adj. R² with bootstrap CI
- size–B/M, momentum and Treasury portfolios; S1B1, Mom 10
- Lewellen–Nagel–Shanken critique (25 FF portfolios ≈ 3 degrees of freedom)
- non-traded factor; attenuation from noise; factor-mimicking portfolio

Formulas whose form needs motivating:
- m = γ(E[δ|M] + v − P): CARA–normal demand = expected gain / (risk aversion × variance)
- φ = βσδ² / (β²σδ² + σz²): Cov(δ, x)/Var(x)
- P = v + (1/γ + φ)x: from x + m = 0
- R(t+1) decomposition; why only −x/γ is predictable
- L^MM → √(2π)·σx/γ: E[x²]/γ over ½·E|x| with E|x| = σx√(2/π)
- L^R → ρ·L^MM: a noisy copy of inventory
- E[L | VIX] = σ·θ: expected return = volatility × Sharpe ratio
- P = E[φP1]/E[φ] ⇒ E[R] = −Cov(φ, R)/E[φ]
- φ ≈ a − b ln(Leverage) ⇒ E[R] = λ·Cov(ln Lev, R), λ = b/E[φ] > 0
- SDF = 1 − b·LevFac ⇒ E[R] = λ·β
- λ inflated by Var(LevFac)/Var(LMP)

Reasoning underneath the later material:
- why the reversal return is a measurement, not a free lunch (gross of trading costs)
- why "Sharpe ratio rises" separates "less supply" from "more risk"
- why low leverage is bad times for broker-dealers (margins rise with volatility) although high leverage sounds risky
- why the sign of λ tells funding-constraint theories from equity-constraint theories
- why one factor fitting 25 size–B/M portfolios is weak evidence, and why momentum and bonds help
- why a noisy factor gives a huge λ but the same R²

## The revised deck (26 pages, Dec 1) and where the talk covers it

Pages 1–15 are unchanged (Nagel). Pages 16–26 (AEM) drop the old sign table, problem-portfolio, stability, noise,
robustness, critical-thoughts and synthesis slides (old 19, 26–31) and add a step-by-step empirical strategy.
The talk keeps the dropped material it already had (λ's noise inflation, the He–Kelly–Manela caveat) and now covers every new page:

| page | claim | scene |
|---|---|---|
| 16–18 | whose M; funding constraints ⇒ M ≈ a − b ln Lev, λ > 0 | balance-sheet, sdf, whose-m, leverage-sdf |
| 19 | leverage = A/(A − L), Flow of Funds 1968–2009 (pre-1968 equity tiny or negative), test assets, benchmark factors | measure, two-pass, result |
| 20 | LevFac = seasonally adjusted Δ ln Lev; correlations 0.73, −0.37, −0.16, 0.18 | measure |
| 21 | Fig. 2: plunges in the 1970s, 1987, 2008; Fig. 3: households passive, dealers active | history (new), procyclical |
| 22 | SDF = 1 − b·LevFac, 0 = E[Rᵉ·SDF] ⇒ E[Rᵉ] = b·Cov = λ·β | beta (new) |
| 23 | two passes; λ0 ≈ 0; αᵢ pricing errors | two-pass |
| 24 | Table III: intercepts, MAPE by group, total MAPE, adj. R², χ², Shanken t | result, scorecard (new) |
| 25 | realized vs. predicted; Mom 10 and S1B1 | result, scorecard |
| 26 | conclusion: idea, mechanism, results by group, interpretation | aem-answer (new) |
