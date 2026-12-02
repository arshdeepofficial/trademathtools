const express = require('express');
const fs = require('fs');
const path = require('path');
const helmet = require('helmet');
const compression = require('compression');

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

// 6 Live Calculators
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
  }
];

app.use((req, res, next) => {
  res.locals.tools = TOOLS;
  res.locals.guides = GUIDES;
  res.locals.currentPath = req.path;
  res.locals.domain = DOMAIN;
  next();
});

// Homepage (Displays top 3 calculators + top 3 guides)
app.get('/', (req, res) => {
  res.render('index', {
    metaTitle: 'TradeMathTools - Free Trading Calculators & Quantitative Guides | Glent Global',
    metaDescription: 'Free, instant trading math calculators for position sizing, risk-to-reward, pip values, pivot points, and drawdown recovery.'
  });
});

// Dedicated All-Calculators Directory Page
app.get('/calculators', (req, res) => {
  res.render('calculators', {
    metaTitle: 'All Trading Calculators & Risk Tools - TradeMathTools',
    metaDescription: 'Browse all free trading math calculators including Position Size, Risk-to-Reward, Drawdown Recovery, Forex Pip Value, Compound Growth, and Pivot Points.'
  });
});

// Individual Calculator Routes
TOOLS.forEach((tool) => {
  app.get('/' + tool.slug, (req, res) => {
    res.render(tool.view, {
      tool: tool,
      metaTitle: tool.title + ' - TradeMathTools',
      metaDescription: tool.description
    });
  });
});

// Dedicated All-Guides Directory Page
app.get('/guides', (req, res) => {
  res.render('guides', {
    activeGuide: null,
    metaTitle: 'Trading Math & Formula Guides - TradeMathTools',
    metaDescription: 'Learn the mathematics behind Kelly Criterion, Sharpe Ratio, strategy expectancy, drawdown recovery, and forex pip valuation.'
  });
});

// Individual Guide Article Route
app.get('/guides/:slug', (req, res) => {
  const guide = GUIDES.find((g) => g.slug === req.params.slug);
  if (!guide) {
    return res.redirect('/guides');
  }
  res.render('guides', {
    activeGuide: guide,
    metaTitle: guide.title + ' - TradeMathTools',
    metaDescription: guide.summary
  });
});

// Legal & Trust Pages
const LEGAL_PAGES = {
  'about': {
    title: 'About TradeMathTools',
    metaDescription: 'About TradeMathTools by Glent Global Enterprises.',
    type: 'about'
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    metaDescription: 'Privacy Policy for TradeMathTools.com.',
    type: 'privacy'
  },
  'disclaimer': {
    title: 'Financial & Educational Disclaimer',
    metaDescription: 'Financial disclaimer for TradeMathTools.com.',
    type: 'disclaimer'
  },
  'contact': {
    title: 'Contact Us',
    metaDescription: 'Contact Glent Global Enterprises regarding TradeMathTools.',
    type: 'contact'
  }

  
};

Object.entries(LEGAL_PAGES).forEach(([slug, page]) => {
  app.get('/' + slug, (req, res) => {
    res.render('legal', {
      page: page,
      metaTitle: page.title + ' - TradeMathTools',
      metaDescription: page.metaDescription
    });
  });
});

// Dynamic Sitemap.xml
app.get('/sitemap.xml', (req, res) => {
  const urls = [
    { loc: DOMAIN + '/', priority: '1.0' },
    { loc: DOMAIN + '/calculators', priority: '0.9' },
    ...TOOLS.map((t) => ({ loc: DOMAIN + '/' + t.slug, priority: '0.9' })),
    { loc: DOMAIN + '/guides', priority: '0.8' },
    ...GUIDES.map((g) => ({ loc: DOMAIN + '/guides/' + g.slug, priority: '0.8' })),
    ...Object.keys(LEGAL_PAGES).map((slug) => ({ loc: DOMAIN + '/' + slug, priority: '0.4' }))
  ];

  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => '  <url>\n    <loc>' + u.loc + '</loc>\n    <changefreq>weekly</changefreq>\n    <priority>' + u.priority + '</priority>\n  </url>').join('\n') +
    '\n</urlset>';

  res.header('Content-Type', 'application/xml');
  res.send(xml);
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send('User-agent: *\nAllow: /\nSitemap: ' + DOMAIN + '/sitemap.xml');
});

app.get('/ads.txt', (req, res) => {
  res.type('text/plain');
  res.send('google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0');
});

app.use((req, res) => {
  res.status(404).render('index', {
    metaTitle: 'Page Not Found - TradeMathTools',
    metaDescription: 'Explore free trading math calculators on TradeMathTools.com.'
  });
});

app.listen(PORT, () => {
  console.log('TradeMathTools running at http://localhost:' + PORT);
});