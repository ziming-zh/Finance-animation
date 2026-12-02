# Spine

Audience: people who know basic finance (returns, Sharpe ratio, CAPM, regression, beta), but not market
microstructure models, stochastic discount factors or two-pass tests.

Running example, used in every part: one dealer and one stock at $100.
- A fund must sell $10m of the stock now. The dealer buys it. Each $1m of selling moves the price 0.3%:
  0.1% because the dealer suspects news (information), 0.2% to pay it for holding inventory.
  The price falls 3%, and the dealer expects 2% of it back.
- In a crisis the dealer's capacity halves: the inventory part doubles, so the same sale costs 5% and the dealer expects 4% back.
- The same dealer funds its book with borrowed money: margin 5%, leverage 20. When volatility rises the margin
  doubles to 10%, so its leverage must fall to 10: it has to sell.
- The stock it sells then is the asset that loses in the squeeze. Two states (normal, squeeze), a dollar worth
  more to the dealer in the squeeze: an asset that loses 18% in the squeeze must earn 7% in normal times, 2% more on average than cash.

1. **Question.** When the dealers who stand between buyers and sellers run short of capital, what happens to asset prices?
2. To see why dealers matter, start with a trade: a fund that must sell now sells to a dealer, who holds the shares until buyers come back. The price falls, and the part that comes back is the dealer's pay: the price of *immediacy*. In 2007–09 that price rose sharply.
3. **But** a price can fall for two reasons: the dealer suspects the seller knows bad news (information), or it wants a discount to carry risky inventory (inventory). Nagel asks how much the second rose.
4. **So** model the dealer: it buys γ shares per dollar of expected gain, where γ is its capacity to bear risk (less capital or more risk ⇒ smaller γ). Market clearing then gives the price drop: φ|x| for information plus |x|/γ for inventory.
5. **But only the inventory part comes back:** the information is confirmed by later news, while the inventory discount disappears once the dealer sells. **So** losers rebound by |x|/γ, and that rebound is the dealer's pay.
6. **So** the dealer's return per dollar of capital is √(2π)·σx/γ: the price of liquidity (1/γ) times the demand for it (σx). A crisis raises both.
7. **But** nobody sees dealers' inventories. Last period's returns contain them, **so** buying yesterday's losers and selling yesterday's winners (a reversal strategy) holds a noisy copy of the dealers' book and earns a fixed fraction ρ of their return.
8. **So** measure it: from 1998 to 2010 the reversal strategy paid 0.29% a day before trading costs, with no crash losses, and its return swings with crises and with the VIX.
9. **Does VIX predict it?** The day-t return, regressed on VIX five days earlier: 16 more VIX points ⇒ 0.22% a day more, close to the whole average; monthly R² 56%.
10. **But** a higher return could just pay for higher risk. The return per unit of risk (the Sharpe ratio) rises with VIX too, **so** dealers became less willing to bear risk: liquidity supply withdrew. That is Nagel's answer for the price of trading now.
11. **Which raises the question:** if dealers' constraints set the price of immediacy, do they set the prices of all assets? Asset pricing says an asset's expected return depends on how it pays off when the investor who sets prices values a dollar most: E[R] = −Cov(M, R)/E[M], where M is the value of a dollar in each state (the stochastic discount factor).
12. **Whose M?** Households' M needs assumptions that fail; dealers trade everything, cheaply and constantly. With a margin constraint, a dollar is worth more to a dealer when funding is tight, and that is exactly when it is forced to cut leverage. **So** M ≈ a − b·ln(leverage), which gives E[R] = λ·Cov(Δln leverage, R) with λ > 0: assets that lose when dealers delever must pay a premium.
13. **That needs dealer leverage to fall in bad times, and it does:** margins cap leverage and rise with volatility, so dealers' leverage is procyclical, the opposite of households'. The sign of λ therefore separates funding-constraint theories (λ > 0) from equity-capital theories (λ < 0).
14. **So test it:** shocks to US broker-dealer leverage, used as the only factor, price 41 size, value, momentum and Treasury portfolios (R² 0.77, intercept ≈ 0) about as well as five factors. Its 62% a year price of risk is inflated by noise in the factor; the traded equivalent is about 10%.

    Filled in from the revised deck (26 pages, Dec 1), in the same order, so part two is as complete as part one:
    - 14a (slide 21, Fig. 2) **Its history shows it:** the factor plunges in the mid-1970s oil crisis, the 1987 crash and after Lehman in 2008: the margin spiral our dealer went through. Not every plunge has a crisis behind it (end of 1994): the factor is noisy, which matters later.
    - 14b (slide 22) **To test it, make it a regression:** write M = 1 − b·f (f: the leverage surprise, mean 0). An excess return costs nothing, so E[M·Rᵉ] = 0 ⇒ E[Rᵉ] = b·Cov(Rᵉ, f) = λ·β, with β = Cov/Var (exposure: the slope of the return on f) and λ = b·Var(f) (the premium per unit of β). Running example: b = 0.72 gives back M = 0.9 / 1.4; the stock's return falls 25 points as log leverage falls 0.69 ⇒ β ≈ 0.36; λ ≈ 5.5% a quarter; 0.36 × 5.5% = the same 2%.
    - 14c (slide 23) two passes (as before, β now already defined).
    - 14d (slide 24, first rows) R² and intercepts; what the benchmark factors are (SMB, HML, momentum, the yield-curve level).
    - 14e (slide 24, the rest) **Where the misses are:** mean absolute pricing error by group (momentum 3.75 → 1.79, bonds 1.59 → 0.37 for FF3 → leverage), total incl. intercept lowest for leverage (1.31 vs 1.66 for five factors; the average to explain is 6.45%); χ² lowest (67.9 vs 110.2 vs 167.5); λ's Shanken t 3.12. Every model is still rejected; drop past winners or small growth and leverage is not (p 27%, 18%), five factors still are.
    - 14f (old slide 28, kept) the 62% is inflated by noise ≈ ×6 ⇒ ≈ 10%.
    - 14g (slide 26) **AEM's answer:** leverage measures a dealer's M; as one factor it beats FF3 on size–value (adj. R² 0.74 vs 0.68) and the level factor on Treasuries (0.85 vs 0.78), explains less than four factors on size–momentum (0.51 vs 0.84) but isn't rejected; on all 41 it matches 4–5 factors with a significant, stable λ. It supports funding-constraint theories and gives average returns an economic explanation.
15. **Answer.** When dealers run short of capital, the price of trading now rises, and assets that lose in those moments carry a premium on average: one balance-sheet mechanism, seen over a day and over four decades.

Cut or folded in: the data slide (folded into the measurement scenes), the robustness slide (cut), most citations
(kept only where a reader needs the name to follow: Nagel; Adrian, Etula and Muir; the theory each sign comes from).
The He–Kelly–Manela opposite-sign result stays as one honest sentence near the end.
