const GUIDES = [
  {
    slug: 'kelly-criterion-position-sizing',
    title: 'The Kelly Criterion Formula for Traders',
    category: 'Position Sizing',
    readTime: '4 MIN READ',
    formulaTag: 'f* = W − [(1 − W) / R]',
    relatedToolSlug: 'position-size-calculator',
    summary: 'Compute mathematically optimal bet sizing from your win rate and payoff ratio—and understand why professionals scale down to Half-Kelly.',
    contentHtml: `
      <h2>What Is the Kelly Criterion?</h2>
      <p>Developed by John L. Kelly Jr. at Bell Labs in 1956, the Kelly Criterion calculates the exact fraction of capital to wager on a favorable bet to maximize the long-term geometric growth rate of equity.</p>
      <pre class="formula-box">Kelly % (f*) = Win Rate − [ (1 − Win Rate) ÷ Win/Loss Ratio ]</pre>
      <h3>Worked Trading Example</h3>
      <p>Suppose your strategy wins <strong>50%</strong> of trades (<code>W = 0.50</code>) and your average winner is <strong>2.0×</strong> larger than your average loser (<code>R = 2.0</code>):</p>
      <pre class="formula-box">f* = 0.50 − (0.50 ÷ 2.0) = 0.50 − 0.25 = 0.25 (25%)</pre>
      <h3>Why Retail & Institutional Traders Use Fractional Kelly</h3>
      <p>Full Kelly assumes your win rate and payoff ratio never fluctuate. In live markets, estimation errors and fat-tail events make Full Kelly volatility too severe. Dividing <code>f*</code> by 4 or 8 (<strong>Quarter-Kelly</strong>) captures most of the geometric growth while cutting drawdown volatility in half.</p>
    `
  },
  {
    slug: 'sharpe-ratio-formula-explained',
    title: 'Sharpe Ratio Formula: Measuring Risk-Adjusted Return',
    category: 'Performance Metrics',
    readTime: '4 MIN READ',
    formulaTag: 'S = (Rp − Rf) / σp',
    relatedToolSlug: 'compound-growth-calculator',
    summary: 'How hedge funds evaluate whether a trading strategy generates genuine excess return per unit of volatility rather than reckless leverage.',
    contentHtml: `
      <h2>The Sharpe Ratio Equation</h2>
      <p>Introduced by Nobel laureate William F. Sharpe, the Sharpe Ratio measures excess return earned per unit of total return volatility (standard deviation):</p>
      <pre class="formula-box">Sharpe Ratio = (Portfolio Return Rp − Risk-Free Rate Rf) ÷ Standard Deviation (σp)</pre>
      <h3>Annualizing Daily or Monthly Sharpe</h3>
      <p>To annualize a Sharpe Ratio computed from periodic returns, multiply by the square root of the number of trading periods per year:</p>
      <pre class="formula-box">Annualized Sharpe = Daily Sharpe × √252   |   Monthly Sharpe × √12</pre>
      <ul>
        <li><strong>Below 1.0:</strong> Suboptimal risk-to-volatility efficiency.</li>
        <li><strong>1.0 to 1.99:</strong> Solid institutional-grade risk-adjusted performance.</li>
        <li><strong>Above 2.0:</strong> High consistency with low equity curve variance.</li>
      </ul>
    `
  },
  {
    slug: 'sortino-ratio-downside-risk',
    title: 'Sortino Ratio vs. Sharpe Ratio: Isolating Downside Volatility',
    category: 'Performance Metrics',
    readTime: '3 MIN READ',
    formulaTag: 'Sortino = (Rp − Rf) / σd',
    relatedToolSlug: 'drawdown-recovery-calculator',
    summary: 'Why penalizing upside breakout gains distorts the Sharpe Ratio, and how the Sortino Ratio measures only harmful downside deviation.',
    contentHtml: `
      <h2>Why Upside Volatility Isn't Risk</h2>
      <p>The standard Sharpe Ratio treats large positive outlier wins the same as large losses because both increase standard deviation. The <strong>Sortino Ratio</strong> fixes this by replacing total standard deviation with <strong>Downside Deviation (σd)</strong>—measuring only returns that fall below a minimum acceptable threshold (MAR).</p>
      <pre class="formula-box">Sortino Ratio = (Portfolio Return Rp − Target Return MAR) ÷ Downside Deviation (σd)</pre>
      <p>For asymmetric trend-following and breakout systems with large positive skew, the Sortino Ratio provides a far more accurate measure of strategy quality than Sharpe.</p>
    `
  },
  {
    slug: 'expectancy-and-breakeven-win-rate',
    title: 'Trading Expectancy & Minimum Breakeven Win Rate',
    category: 'Edge Validation',
    readTime: '4 MIN READ',
    formulaTag: 'E = (W × R) − L',
    relatedToolSlug: 'risk-reward-calculator',
    summary: 'Prove mathematically whether a strategy has a positive edge over 100+ trades regardless of short-term winning or losing streaks.',
    contentHtml: `
      <h2>Mathematical Expectancy in R-Multiples</h2>
      <p>Expectancy measures your average profit or loss per unit of risk (<code>1R</code>) over a large sample of trades:</p>
      <pre class="formula-box">Expectancy (R) = (Win Rate × Average Win R) − (Loss Rate × 1R)</pre>
      <h3>Breakeven Win Rate Table</h3>
      <pre class="formula-box">Breakeven Win Rate = 1 ÷ (1 + Reward-to-Risk Ratio)</pre>
      <ul>
        <li><strong>1:1.5 R:R</strong> requires a <strong>40.0%</strong> win rate to break even.</li>
        <li><strong>1:2.0 R:R</strong> requires a <strong>33.3%</strong> win rate to break even.</li>
        <li><strong>1:3.0 R:R</strong> requires a <strong>25.0%</strong> win rate to break even.</li>
        <li><strong>1:4.0 R:R</strong> requires a <strong>20.0%</strong> win rate to break even.</li>
      </ul>
    `
  },
  {
    slug: 'asymmetric-drawdown-recovery-math',
    title: 'The Mathematics of Asymmetric Drawdown Recovery',
    category: 'Risk Control',
    readTime: '3 MIN READ',
    formulaTag: 'Gain = DD ÷ (1 − DD)',
    relatedToolSlug: 'drawdown-recovery-calculator',
    summary: 'Why a 50% loss requires a 100% gain to recover—and how fixed-fractional risk keeps you out of geometric equity holes.',
    contentHtml: `
      <h2>Geometric Capital Decay</h2>
      <p>Losses and gains are asymmetric because a loss shrinks the remaining principal available to generate the recovery:</p>
      <pre class="formula-box">Required Gain % = [ Drawdown % ÷ (100 − Drawdown %) ] × 100</pre>
      <ul>
        <li><strong>5% Drawdown:</strong> +5.26% gain needed to recover.</li>
        <li><strong>20% Drawdown:</strong> +25.00% gain needed to recover.</li>
        <li><strong>50% Drawdown:</strong> +100.00% gain needed to recover.</li>
        <li><strong>80% Drawdown:</strong> +400.00% gain needed to recover.</li>
      </ul>
    `
  },
  {
    slug: 'fixed-fractional-position-sizing',
    title: 'Fixed-Fractional Position Sizing: The 1% Risk Rule',
    category: 'Position Sizing',
    readTime: '4 MIN READ',
    formulaTag: 'Units = (Eq × Risk%) / Stop',
    relatedToolSlug: 'position-size-calculator',
    summary: 'How dynamic share and lot calculation normalizes dollar risk across volatile and low-volatility instruments.',
    contentHtml: `
      <h2>Normalizing Risk Across Every Trade</h2>
      <p>Buying a fixed dollar amount or fixed share count on every trade exposes you to erratic losses when stop-loss distances vary. Fixed-fractional sizing keeps your dollar loss constant on every setup:</p>
      <pre class="formula-box">Position Size = (Account Equity × Risk %) ÷ |Entry Price − Stop-Loss Price|</pre>
      <p>Whether your stop-loss is 0.5% wide on an index ETF or 6% wide on a small-cap stock, a 1% risk allocation guarantees your maximum loss equals exactly 1% of account equity.</p>
    `
  },
  {
    slug: 'risk-of-ruin-probability-formula',
    title: 'Risk of Ruin (RoR) Formula & Survival Probability',
    category: 'Risk Control',
    readTime: '4 MIN READ',
    formulaTag: 'RoR = [(1 − Edge)/(1 + Edge)]^U',
    relatedToolSlug: 'position-size-calculator',
    summary: 'Calculate the statistical probability of hitting your maximum drawdown threshold before doubling your account.',
    contentHtml: `
      <h2>What Is Risk of Ruin?</h2>
      <p>Even a profitable system with positive expectancy can suffer a losing streak deep enough to hit a prop firm drawdown limit or blow up an over-leveraged account.</p>
      <pre class="formula-box">Risk of Ruin = [ (1 − Advantage) ÷ (1 + Advantage) ] ^ Capital Units</pre>
      <p>Increasing the number of capital units (by lowering risk per trade from 5% down to 1%) reduces Risk of Ruin exponentially—often from >20% down to less than 0.01%.</p>
    `
  },
  {
    slug: 'atr-volatility-position-sizing',
    title: 'ATR Position Sizing & Volatility-Adjusted Stops',
    category: 'Position Sizing',
    readTime: '4 MIN READ',
    formulaTag: 'Stop = Entry ± (k × ATR)',
    relatedToolSlug: 'position-size-calculator',
    summary: 'Use Wilder’s Average True Range (ATR) to place stops outside normal market noise and scale position sizes inversely to volatility.',
    contentHtml: `
      <h2>Average True Range (ATR) Formula</h2>
      <p>True Range captures the greatest of three price spans: current High minus Low, absolute High minus previous Close, or absolute Low minus previous Close. A 14-period smoothed average yields the ATR.</p>
      <pre class="formula-box">Volatility Position Size = (Account Equity × Risk %) ÷ (ATR Multiplier × ATR)</pre>
      <p>When market volatility doubles, ATR doubles—automatically halving your position size so your portfolio dollar volatility remains stable.</p>
    `
  },
  {
    slug: 'profit-factor-and-payoff-ratio',
    title: 'Profit Factor vs. Payoff Ratio: Strategy Diagnostics',
    category: 'Edge Validation',
    readTime: '3 MIN READ',
    formulaTag: 'PF = Gross Profit / Gross Loss',
    relatedToolSlug: 'risk-reward-calculator',
    summary: 'How to audit a backtest or trading journal using Gross Profit Factor and Average Win/Loss Payoff Ratio.',
    contentHtml: `
      <h2>Calculating Profit Factor</h2>
      <p>Profit Factor divides total gross dollars won by total gross dollars lost across all closed trades:</p>
      <pre class="formula-box">Profit Factor = Gross Winning Dollars ÷ Gross Losing Dollars</pre>
      <p>A Profit Factor of <strong>1.00</strong> is breakeven; <strong>1.50 to 2.20</strong> indicates a durable, tradable edge after commissions and slippage.</p>
    `
  },
  {
    slug: 'forex-pip-value-and-lot-sizing',
    title: 'Forex Pip Value & Standard Lot Sizing Math',
    category: 'Forex Mechanics',
    readTime: '4 MIN READ',
    formulaTag: 'Pip $ = (Pip ÷ Rate) × Units',
    relatedToolSlug: 'pip-value-calculator',
    summary: 'Convert stop-loss distance in pips into exact USD dollar risk across EUR/USD, USD/JPY, and XAU/USD (Gold).',
    contentHtml: `
      <h2>Connecting Pips to Account Risk</h2>
      <p>Before entering any forex or metals trade, your stop-loss distance in pips must be converted into dollar risk so your lot size matches your account rules:</p>
      <pre class="formula-box">Lot Size = Max Dollar Risk ÷ (Stop-Loss Pips × Pip Value per Standard Lot)</pre>
      <ul>
        <li><strong>EUR/USD, GBP/USD, AUD/USD:</strong> Fixed at <strong>$10.00 per pip</strong> per 1.00 Standard Lot.</li>
        <li><strong>USD/JPY (at 150.00):</strong> <code>(0.01 ÷ 150.00) × 100,000 = $6.67 per pip</code>.</li>
        <li><strong>XAU/USD Gold (100 oz):</strong> <strong>$1.00 per $0.01 move</strong> per 1.00 Standard Lot.</li>
      </ul>
    `
  },
  {
    slug: 'margin-leverage-and-liquidation-math',
    title: 'Margin, Leverage & Liquidation Price Formulas',
    category: 'Risk Control',
    readTime: '4 MIN READ',
    formulaTag: 'Margin = Notional ÷ Leverage',
    relatedToolSlug: 'position-size-calculator',
    summary: 'Understand initial margin, maintenance margin, and why high leverage does not increase risk when position size is controlled.',
    contentHtml: `
      <h2>Separating Leverage from Risk</h2>
      <p>Leverage determines how much collateral (margin) your broker locks up—not how much money you lose if your stop-loss is hit:</p>
      <pre class="formula-box">Required Margin = (Position Units × Entry Price) ÷ Account Leverage</pre>
      <p>Risk is governed strictly by <strong>Position Size × Stop-Loss Distance</strong>. High leverage only becomes dangerous when traders use it to open oversized positions without stop-losses.</p>
    `
  },
  {
    slug: 'floor-pivot-points-formulas',
    title: 'Classic, Fibonacci & Camarilla Pivot Point Formulas',
    category: 'Technical Levels',
    readTime: '4 MIN READ',
    formulaTag: 'P = (H + L + C) ÷ 3',
    relatedToolSlug: 'pivot-point-calculator',
    summary: 'How intraday institutional desks compute objective support and resistance levels from prior session High, Low, and Close.',
    contentHtml: `
      <h2>Classic Floor Pivot Equations</h2>
      <p>Floor pivots project prior session range symmetry onto the current trading session:</p>
      <pre class="formula-box">Pivot (P) = (High + Low + Close) ÷ 3
R1 = (2 × P) − Low    |   S1 = (2 × P) − High
R2 = P + (High − Low) |   S2 = P − (High − Low)</pre>
      <p>When price opens above <code>P</code>, institutional algorithms treat <code>P</code> and <code>S1</code> as intraday support zones; opening below <code>P</code> flips <code>P</code> into overhead resistance.</p>
    `
  },
  {
    slug: 'compound-annual-growth-rate-cagr',
    title: 'CAGR & Geometric Compounding in Trading Accounts',
    category: 'Account Growth',
    readTime: '3 MIN READ',
    formulaTag: 'CAGR = (End/Start)^(1/n) − 1',
    relatedToolSlug: 'compound-growth-calculator',
    summary: 'Why arithmetic average returns overstate real portfolio growth and how Compound Annual Growth Rate measures true equity expansion.',
    contentHtml: `
      <h2>Arithmetic Mean vs. Geometric CAGR</h2>
      <p>If an account gains +50% in Year 1 and loses −50% in Year 2, the arithmetic average return is <strong>0%</strong>—yet the actual account dropped from $10,000 to $7,500 (a <strong>−13.4% CAGR</strong>).</p>
      <pre class="formula-box">CAGR = (Ending Balance ÷ Starting Balance) ^ (1 ÷ Years) − 1</pre>
      <p>Reducing return variance directly boosts CAGR even if your average monthly return stays unchanged.</p>
    `
  },
  {
    slug: 'calmar-ratio-drawdown-efficiency',
    title: 'Calmar Ratio: Return Relative to Maximum Drawdown',
    category: 'Performance Metrics',
    readTime: '3 MIN READ',
    formulaTag: 'Calmar = CAGR ÷ Max DD',
    relatedToolSlug: 'drawdown-recovery-calculator',
    summary: 'The primary metric used by commodity trading advisors (CTAs) and prop funds to evaluate tail-risk efficiency.',
    contentHtml: `
      <h2>Calmar Ratio Formula</h2>
      <p>The Calmar Ratio divides annualized compound return by the worst peak-to-trough drawdown experienced during the measurement period:</p>
      <pre class="formula-box">Calmar Ratio = Annualized Return (CAGR) ÷ Maximum Drawdown %</pre>
      <p>A Calmar Ratio above <strong>2.0</strong> (for example, 30% annual return with less than a 15% maximum drawdown) signals tight risk governance.</p>
    `
  },
  {
    slug: 'slippage-spread-and-breakeven-cost',
    title: 'Transaction Cost Drag: Spread, Commission & Slippage Math',
    category: 'Edge Validation',
    readTime: '3 MIN READ',
    formulaTag: 'Net E = Gross E − Cost(R)',
    relatedToolSlug: 'risk-reward-calculator',
    summary: 'How to express broker commissions and bid-ask spread as a fraction of 1R so hidden friction never erodes a scalping edge.',
    contentHtml: `
      <h2>Measuring Friction in R-Multiples</h2>
      <p>Every trade starts slightly negative due to the bid-ask spread, commissions, and execution slippage. Expressing total round-trip cost in R-multiples reveals how much edge is lost to friction:</p>
      <pre class="formula-box">Cost in R = Total Round-Trip Fees & Slippage ($) ÷ Initial Dollar Risk (1R)</pre>
      <p>If your stop-loss is very tight ($20 risk) and round-trip fees + spread equal $4, you lose <strong>0.20R</strong> on every single trade before price even moves.</p>
    `
  },
  {
    slug: 'essential-quantitative-trading-glossary',
    title: 'Essential Quantitative Trading & Risk Glossary (A–Z)',
    category: 'Trading Glossary',
    readTime: '6 MIN READ',
    formulaTag: '20 CORE TERMS',
    relatedToolSlug: 'position-size-calculator',
    summary: 'Clear definitions of Alpha, Beta, Drawdown, Expectancy, Fat Tails, Kelly Criterion, MAE/MFE, Pip, R-Multiple, Sharpe Ratio, and Slippage.',
    contentHtml: `
      <h2>Core Quantitative Trading Definitions</h2>
      <ul>
        <li><strong>Alpha (α):</strong> Excess return generated by a strategy above its benchmark index after adjusting for market risk.</li>
        <li><strong>ATR (Average True Range):</strong> A smoothed moving average of price range including overnight gaps, used to measure volatility.</li>
        <li><strong>Drawdown:</strong> The peak-to-trough percentage decline in account equity before a new equity high is reached.</li>
        <li><strong>Expectancy:</strong> The average amount won or lost per dollar risked over a large series of trades.</li>
        <li><strong>Fat Tails (Leptokurtosis):</strong> Market distributions where extreme 3-to-5 standard deviation price shocks occur far more often than a normal bell curve predicts.</li>
        <li><strong>Kelly Criterion:</strong> Mathematical formula determining optimal position size based on win probability and win/loss payoff ratio.</li>
        <li><strong>MAE (Maximum Adverse Excursion):</strong> The largest unrealized intraday drawdown experienced during a trade before exit.</li>
        <li><strong>MFE (Maximum Favorable Excursion):</strong> The highest unrealized profit reached during a trade before exit.</li>
        <li><strong>Pip:</strong> The smallest standardized price increment in forex pairs (0.0001 for EUR/USD; 0.01 for USD/JPY).</li>
        <li><strong>Profit Factor:</strong> Ratio of gross profits from winning trades divided by gross losses from losing trades.</li>
        <li><strong>R-Multiple:</strong> Standardizing every trade outcome as a multiple of initial risk (<code>1R</code>). A +3R trade earns 3× your initial stop-loss risk.</li>
        <li><strong>Risk of Ruin:</strong> The statistical probability of losing a specified fraction of trading capital over a sequence of trades.</li>
        <li><strong>Sharpe Ratio:</strong> Excess return per unit of total return standard deviation.</li>
        <li><strong>Slippage:</strong> The difference between expected order fill price and actual execution price during fast markets.</li>
        <li><strong>Sortino Ratio:</strong> Risk-adjusted return metric that penalizes only downside volatility below a target threshold.</li>
      </ul>
    `
  }
];

module.exports = GUIDES;