const express = require('express');
const fs = require('fs');
const path = require('path');
const helmet = require('helmet');
const compression = require('compression');

// Automatically load guides.js whether placed in ./data/guides.js or ./guides.js
const GUIDES = fs.existsSync(path.join(__dirname, 'data', 'guides.js'))
  ? require('./data/guides')
  : require('./guides');

const app = express();
const PORT = process.env.PORT || 3000;
const DOMAIN = 'https://trademathtools.com';

app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 115 High-Intent Quantitative Trading, Forex, Crypto, Prop Firm & Charting Keywords
const GLOBAL_SEO_KEYWORDS = [
  // Core Brand & Suite (10)
  'trademathtools', 'trademathtools.com', 'glent global enterprises', 'free trading calculators',
  'quantitative trading tools', 'online trading calculator suite', 'day trading math tools',
  'swing trading calculators', 'institutional risk management tools', 'browser trading utilities',

  // Position Sizing & Risk Management (18)
  'position size calculator', 'forex position size calculator', 'stock position size calculator',
  'crypto position size calculator', 'lot size calculator', 'exact share size calculator',
  'risk management calculator', '1 percent risk rule calculator', '2 percent risk rule calculator',
  'stop loss position calculator', 'trade risk calculator', 'capital allocation calculator',
  'futures contract size calculator', 'gold xauusd lot size calculator', 'atr stop loss sizing',
  'account risk calculator', 'margin position sizing', 'portfolio risk calculator',

  // Risk-to-Reward & Expectancy (14)
  'risk to reward calculator', 'risk reward ratio calculator', 'r multiple calculator',
  'trading expectancy calculator', 'breakeven win rate calculator', 'win rate vs risk reward',
  'strategy expectancy formula', 'positive expectancy trading', 'payoff ratio calculator',
  'profit factor calculator', 'trade setup visualizer', 'stop loss take profit calculator',
  'reward risk ratio chart', 'statistical edge calculator',

  // Prop Firm Challenge & Drawdown (15)
  'prop firm challenge calculator', 'prop firm pass simulator', 'ftmo challenge calculator',
  'fundednext drawdown calculator', 'topstep risk calculator', 'prop firm pass probability',
  'max drawdown calculator', 'daily drawdown limit calculator', 'trailing drawdown calculator',
  'drawdown recovery calculator', 'asymmetric drawdown calculator', 'percentage gain to recover loss',
  'account recovery calculator', 'risk of ruin calculator', 'prop trading risk management',

  // Forex Pip Value & Currency Pairs (15)
  'forex pip value calculator', 'pip calculator usd', 'standard lot pip value',
  'mini lot pip value', 'micro lot pip value', 'eurusd pip calculator',
  'gbpusd pip value', 'usdjpy pip calculator', 'usdinr pip calculator',
  'xauusd pip value calculator', 'gold pip calculator', 'forex margin and pip tool',
  'currency pair pip value', 'jpy pair pip formula', 'forex lot converter',

  // Crypto, Leverage & Liquidation (13)
  'crypto liquidation calculator', 'futures liquidation price calculator', 'binance futures liquidation calculator',
  'bybit liquidation calculator', 'isolated margin liquidation', 'leverage risk calculator',
  'bitcoin position size calculator', 'btcusd leverage calculator', 'ethusd liquidation price',
  'crypto perpetual futures calculator', 'margin buffer calculator', 'short liquidation price formula',
  'long liquidation price calculator',

  // Technical Levels: Fibonacci & Pivot Points (12)
  'fibonacci retracement calculator', 'fibonacci extension calculator', 'golden ratio 61.8 calculator',
  'swing high low fibonacci tool', 'uptrend downtrend fibonacci levels', 'floor pivot point calculator',
  'classic pivot points formula', 'support and resistance calculator', 'intraday pivot levels r1 r2 s1 s2',
  'camarilla pivot calculator', 'daily pivot point generator', 'technical analysis level calculator',

  // Compounding, Kelly Criterion & Quantitative Guides (10)
  'trading compound growth calculator', 'daily compound interest trading', 'forex compounding calculator',
  'equity curve simulator', 'monte carlo trading simulator', 'kelly criterion calculator',
  'half kelly position sizing', 'optimal f calculator', 'sharpe ratio formula trading',
  'sortino ratio trading guide',

  // Live Charts, Screener & Economic Calendar (8)
  'live forex charts', 'live crypto charts', 'live etf charts', 'real time economic calendar',
  'forex and crypto screener', 'live xauusd gold chart', 'live btcusd chart', 'global trading sessions clock'
];

// All 10 Live Calculators
const TOOLS = [
  {
    slug: 'position-size-calculator',
    view: 'position-size',
    title: 'Position Size & Risk Calculator',
    shortTitle: 'Position Size',
    description: 'Calculate exact share, contract, or lot size based on your account balance, risk percentage, entry price, and stop-loss.',
    category: 'Risk Management'
  },
  {
    slug: 'risk-reward-calculator',
    view: 'risk-reward',
    title: 'Risk-to-Reward & Expectancy Calculator',
    shortTitle: 'Risk / Reward',
    description: 'Find your exact R:R ratio, required breakeven win rate, and mathematical strategy expectancy per trade.',
    category: 'Strategy Math'
  },
  {
    slug: 'drawdown-recovery-calculator',
    view: 'drawdown-recovery',
    title: 'Drawdown & Recovery Calculator',
    shortTitle: 'Drawdown Recovery',
    description: 'See the exact percentage gain required to recover from any account drawdown and avoid asymmetric losses.',
    category: 'Account Protection'
  },
  {
    slug: 'pip-value-calculator',
    view: 'pip-value',
    title: 'Forex Pip Value & Lot Size Calculator',
    shortTitle: 'Pip Value',
    description: 'Calculate exact pip values in USD for Standard, Mini, and Micro lots across major, cross, and JPY currency pairs.',
    category: 'Forex & CFDs'
  },
  {
    slug: 'compound-growth-calculator',
    view: 'compound-growth',
    title: 'Trading Compound Growth Calculator',
    shortTitle: 'Compounding',
    description: 'Project your account equity curve over weeks or months with consistent percentage gains and optional deposits.',
    category: 'Account Growth'
  },
  {
    slug: 'pivot-point-calculator',
    view: 'pivot-points',
    title: 'Floor Pivot Point Calculator',
    shortTitle: 'Pivot Points',
    description: 'Generate classic institutional support (S1, S2) and resistance (R1, R2) levels from prior High, Low, and Close.',
    category: 'Technical Levels'
  },
  {
    slug: 'prop-firm-simulator',
    view: 'prop-firm',
    title: 'Prop Firm Challenge Pass Simulator',
    shortTitle: 'Prop Firm Sim',
    description: 'Estimate your probability of passing an 8%–10% prop firm evaluation without violating daily or max drawdown rules.',
    category: 'Prop Trading'
  },
  {
    slug: 'kelly-criterion-calculator',
    view: 'kelly-criterion',
    title: 'Kelly Criterion Optimal Sizing Calculator',
    shortTitle: 'Kelly Criterion',
    description: 'Calculate Full, Half, and Quarter-Kelly capital allocation percentages from your win rate and payoff ratio.',
    category: 'Position Sizing'
  },
  {
    slug: 'fibonacci-calculator',
    view: 'fibonacci',
    title: 'Fibonacci Retracement & Extension Calculator',
    shortTitle: 'Fibonacci',
    description: 'Compute 38.2%, 50%, 61.8%, and 78.6% retracements plus 161.8% extensions for uptrends and downtrends.',
    category: 'Technical Levels'
  },
  {
    slug: 'liquidation-calculator',
    view: 'liquidation',
    title: 'Futures & Crypto Liquidation Calculator',
    shortTitle: 'Liquidation',
    description: 'Calculate exact isolated liquidation price, notional exposure, and distance-to-liquidation percentage.',
    category: 'Leverage & Margin'
  }
];

app.use((req, res, next) => {
  res.locals.tools = TOOLS;
  res.locals.guides = GUIDES;
  res.locals.currentPath = req.path;
  res.locals.domain = DOMAIN;
  res.locals.isEmbed = req.query.embed === '1';
  res.locals.ogType = 'website';
  res.locals.metaKeywords = GLOBAL_SEO_KEYWORDS.join(', ');
  next();
});

// Homepage
app.get('/', (req, res) => {
  res.render('index', {
    metaTitle: 'TradeMathTools — Free Trading Calculators, Live Charts & Risk Tools (2026)',
    metaDescription: 'Free instant trading calculators for position sizing, prop firm challenges, risk-to-reward, forex pip value, Kelly criterion, and live multi-asset charts. Zero signup.',
    metaKeywords: GLOBAL_SEO_KEYWORDS.join(', ')
  });
});

// Dedicated Calculators Hub
app.get('/calculators', (req, res) => {
  res.render('calculators', {
    metaTitle: '10 Free Trading Calculators (2026) — Position Size, Pip Value, Prop Firm & Crypto',
    metaDescription: 'All 10 free browser-based trading calculators: Position Size, Risk-to-Reward, Prop Firm Pass Simulator, Kelly Criterion, Drawdown Recovery, Pip Value, Fibonacci, and Liquidation.',
    metaKeywords: 'all trading calculators, position sizing tool, crypto liquidation calculator, fibonacci retracement calculator, drawdown recovery calculator, ' + GLOBAL_SEO_KEYWORDS.slice(0, 40).join(', ')
  });
});

// Live Charts Terminal
app.get('/charts', (req, res) => {
  res.render('charts', {
    metaTitle: 'Live Forex, Crypto & ETF Charts + Economic Calendar & Screener — TradeMathTools',
    metaDescription: 'Stream real-time candlestick charts for EUR/USD, Gold (XAU/USD), Bitcoin, SPY, and QQQ alongside a live Economic Calendar, Forex/Crypto Screener, and auto-fill risk calculators.',
    metaKeywords: 'live forex charts, live crypto charts, economic calendar, forex screener, crypto screener, xauusd live chart, btcusd live chart, ' + GLOBAL_SEO_KEYWORDS.slice(0, 35).join(', ')
  });
});

// Individual Calculator Routes
TOOLS.forEach((tool) => {
  app.get('/' + tool.slug, (req, res) => {
    res.render(tool.view, {
      tool: tool,
      metaTitle: tool.title + ' (Free & Instant) — TradeMathTools',
      metaDescription: tool.description + ' Free, zero-latency browser calculator with shareable trade setup links by Glent Global Enterprises.',
      metaKeywords: tool.shortTitle.toLowerCase() + ' calculator, ' + tool.category.toLowerCase() + ', free trading calculator, ' + GLOBAL_SEO_KEYWORDS.slice(0, 45).join(', ')
    });
  });
});

// Formula Guides Hub & Articles
app.get('/guides', (req, res) => {
  res.render('guides', {
    activeGuide: null,
    metaTitle: '16 Quantitative Trading Math & Formula Guides — TradeMathTools',
    metaDescription: 'Master the equations behind Kelly Criterion, Sharpe Ratio, Strategy Expectancy, Asymmetric Drawdown, ATR Volatility Stops, and Risk of Ruin with worked examples.',
    metaKeywords: 'trading math formulas, kelly criterion formula, sharpe ratio trading, risk of ruin formula, trading expectancy guide, ' + GLOBAL_SEO_KEYWORDS.slice(0, 35).join(', ')
  });
});

app.get('/guides/:slug', (req, res) => {
  const guide = GUIDES.find((g) => g.slug === req.params.slug);
  if (!guide) {
    return res.redirect('/guides');
  }
  res.render('guides', {
    activeGuide: guide,
    ogType: 'article',
    metaTitle: guide.title + ' — Formula, Examples & Calculator | TradeMathTools',
    metaDescription: guide.summary + ' Includes mathematical formula, worked trading example, and free calculator.',
    metaKeywords: guide.title.toLowerCase() + ', ' + guide.category.toLowerCase() + ', trading formula, ' + GLOBAL_SEO_KEYWORDS.slice(0, 30).join(', ')
  });
});

// Legal & Trust Pages
// Legal & Trust Pages (AdSense & Compliance Ready)
const LEGAL_PAGES = {
  'about': {
    title: 'About TradeMathTools',
    metaDescription: 'Learn about TradeMathTools.com, a quantitative trading utility platform built by Glent Global Enterprises.',
    type: 'about'
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    metaDescription: 'Privacy Policy for TradeMathTools.com detailing browser LocalStorage, Google Analytics, and Google AdSense cookie disclosures.',
    type: 'privacy'
  },
  'terms-and-conditions': {
    title: 'Terms and Conditions',
    metaDescription: 'Terms and Conditions governing the use of TradeMathTools.com calculators, live market charts, and embeddable widgets.',
    type: 'terms'
  },
  'disclaimer': {
    title: 'Financial & Educational Disclaimer',
    metaDescription: 'Important financial, market data, and educational disclaimer for TradeMathTools.com.',
    type: 'disclaimer'
  },
  'contact': {
    title: 'Contact Us',
    metaDescription: 'Contact Glent Global Enterprises regarding TradeMathTools.com, bug reports, partnerships, or advertising inquiries.',
    type: 'contact'
  }
};

Object.entries(LEGAL_PAGES).forEach(([slug, page]) => {
  app.get('/' + slug, (req, res) => {
    res.render('legal', {
      page: page,
      metaTitle: page.title + ' — TradeMathTools',
      metaDescription: page.metaDescription
    });
  });
});

// Dynamic Sitemap.xml with ISO <lastmod> dates
app.get('/sitemap.xml', (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const urls = [
    { loc: DOMAIN + '/', priority: '1.0', changefreq: 'daily' },
    { loc: DOMAIN + '/charts', priority: '0.95', changefreq: 'daily' },
    { loc: DOMAIN + '/calculators', priority: '0.95', changefreq: 'weekly' },
    ...TOOLS.map((t) => ({ loc: DOMAIN + '/' + t.slug, priority: '0.90', changefreq: 'weekly' })),
    { loc: DOMAIN + '/guides', priority: '0.85', changefreq: 'weekly' },
    ...GUIDES.map((g) => ({ loc: DOMAIN + '/guides/' + g.slug, priority: '0.80', changefreq: 'monthly' })),
    ...Object.keys(LEGAL_PAGES).map((slug) => ({ loc: DOMAIN + '/' + slug, priority: '0.40', changefreq: 'yearly' }))
  ];

  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) =>
      '  <url>\n' +
      '    <loc>' + u.loc + '</loc>\n' +
      '    <lastmod>' + today + '</lastmod>\n' +
      '    <changefreq>' + u.changefreq + '</changefreq>\n' +
      '    <priority>' + u.priority + '</priority>\n' +
      '  </url>'
    ).join('\n') +
    '\n</urlset>';

  res.header('Content-Type', 'application/xml');
  res.send(xml);
});

// Robots.txt
app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send('User-agent: *\nAllow: /\nSitemap: ' + DOMAIN + '/sitemap.xml');
});

// Ads.txt
app.get('/ads.txt', (req, res) => {
  res.type('text/plain');
  res.send('google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0');
});

// 404 Handler
app.use((req, res) => {
  res.status(404).render('index', {
    metaTitle: 'Page Not Found — TradeMathTools',
    metaDescription: 'Explore free trading math calculators and live charts on TradeMathTools.com.'
  });
});

app.listen(PORT, () => {
  console.log('TradeMathTools running at http://localhost:' + PORT);
});