// Imports new products from supplier-products.json (antivirussales.com catalog)
// into src/content/products/ at our fixed storefront price, downloads images,
// updates categories/brands/tags, links variant families. Product records use
// one transparent price — no compare-at price or permanent sale framing.
import fs from 'fs';
import path from 'path';

const SUP = JSON.parse(fs.readFileSync('supplier-products.json', 'utf8'));
const PROD_DIR = 'src/content/products';
const UP_DIR = 'public/uploads';
fs.mkdirSync(UP_DIR, { recursive: true });

// ---------- helpers ----------
const slugify = s => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const norm = s => (s || '').toLowerCase()
  .replace(/digital license|license|new|\/|\(|\)|-/g, '')
  .replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();

const REGION_RE = /\s*[-–]\s*(united states & canada|usa\s*\/\s*canada|usa-canada|u\.?s\.?a\.?\s*&?\s*canada|global|worldwide|americas?|canada|c\.?a\.?(?:ec)?|u\.?s\.?(?:a\.?)?x?|europe\s*\/\s*uk|uk\s*\/\s*europe|europe|uk|tss|mar|eu)\s*$/i;
const TERM_RE = /(\d+\s*[- ]?\s*(?:year|month|yr)s?|perpetual|lifetime|lifetime license)/i;
const COV_RE = /(\d+(?:\s*[-–]\s*\d+)?\s*[- ]?\s*(?:pcs|pc|devices|device|seats|seat|users|user|macs|mac|adults|adult|android|iphones?|phones?|mobile)|unlimited\s*[- ]?\s*(?:devices|device|pcs|pc)|\d+\s*[- ]?\s*users?)/i;

function parseName(raw) {
  let name = (raw || '').replace(/\s*[-–—]\s*/g, ' - ').trim();
  let region = '';
  const rm = name.match(REGION_RE);
  if (rm) { region = rm[1].toLowerCase().replace(/\s+/g, ' ').trim(); name = name.slice(0, rm.index).trim(); }
  let term = '', coverage = '';
  const tm = name.match(TERM_RE);
  if (tm) { term = tm[1].toLowerCase().replace(/\s+/g, ' ').replace(/\s*-\s*/g, '-').trim(); }
  const cm = name.match(COV_RE);
  if (cm) { coverage = cm[1].toLowerCase().replace(/\s+/g, ' ').replace(/\s*-\s*/g, '-').trim(); }
  // line = name minus term and coverage fragments
  let line = name;
  if (tm) line = line.replace(tm[0], ' ');
  if (cm) line = line.replace(cm[0], ' ');
  line = line.replace(/[-–—/]/g, ' ').replace(/\s+/g, ' ').trim();
  return { name, line, term, coverage, region };
}

const BRAND_RE = /^(avast|avg|eset|norton|lifelock|mcafee|bitdefender|malwarebytes|trend\s*micro|panda(?:\s*dome)?|webroot|watchdog|iolo|vipre|trustport|hma!?|hidemyass|microsoft|windows|acronis|aomei|ccleaner|easeus|f-secure|heimdal|hitmanpro|kofax|nero|nordvpn|parallels|skylum)/i;
function brandOf(name) {
  const m = (name || '').match(BRAND_RE);
  if (!m) return '';
  let b = m[1].toLowerCase().replace(/\s+/g, '-');
  if (b === 'hidemyass' || b === 'hma') b = 'hma-vpn';
  if (b === 'panda') b = 'panda-dom';
  if (b === 'windows') b = 'microsoft';
  return b;
}
const BRAND_NAMES = {
  avast: 'Avast', avg: 'AVG', eset: 'ESET', norton: 'Norton', lifelock: 'LifeLock',
  mcafee: 'McAfee', bitdefender: 'Bitdefender', malwarebytes: 'Malwarebytes',
  'trend-micro': 'Trend Micro', 'panda-dom': 'Panda Dome', webroot: 'Webroot',
  watchdog: 'Watchdog', iolo: 'iolo', vipre: 'Vipre', trustport: 'TrustPort',
  'hma-vpn': 'HMA!', microsoft: 'Microsoft', acronis: 'Acronis', aomei: 'AOMEI',
  ccleaner: 'CCleaner', easeus: 'EaseUS', 'f-secure': 'F-Secure', heimdal: 'Heimdal',
  hitmanpro: 'HitmanPro', kofax: 'Kofax', nero: 'Nero', nordvpn: 'NordVPN',
  parallels: 'Parallels', skylum: 'Skylum',
};

// region preference: broader/primary first
const REGION_PREF = ['global', 'worldwide', '', 'united states & canada', 'usa / canada', 'usa-canada', 'usa', 'u.s.a', 'us', 'americas', 'canada', 'c.a', 'europe / uk', 'uk / europe', 'europe', 'uk', 'eu', 'tss', 'mar'];
function regionRank(r) {
  const normR = (r || '').replace(/[^a-z]/g, '');
  if (!normR) return 1; // no region stated → treat as global
  for (let i = 0; i < REGION_PREF.length; i++) {
    const normP = REGION_PREF[i].replace(/[^a-z]/g, '');
    if (!normP) continue;
    if (normR === normP || normR.startsWith(normP)) return i;
  }
  return 99;
}

// deterministic per-slug storefront margin adjustment in [5.0, 10.0) below
// the supplier catalog price. This is our selling price only, never a
// represented former price or discount.
function marginAdjustmentFor(slug) {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) { h ^= slug.charCodeAt(i); h = Math.imul(h, 16777619); }
  return 5 + ((h >>> 0) % 1000) / 1000 * 5;
}
const ourPrice = s => Math.round(s.raw.priceNew * (1 - marginAdjustmentFor(s.slug) / 100) * 100) / 100;

function isBusiness(name) {
  const n = (name || '').toLowerCase();
  if (/home\s*&\s*business|home and business/.test(n)) return false;
  return /business|protect\b|small office|office 365 business|windows.*professional|server|endpoint|company/.test(n);
}

// ---------- load existing ----------
const existingFiles = fs.readdirSync(PROD_DIR).filter(f => f.endsWith('.json'));
const existing = existingFiles.map(f => ({ file: f, data: JSON.parse(fs.readFileSync(path.join(PROD_DIR, f), 'utf8')) }));
const existingKeys = new Set();
const ourParsed = [];
for (const e of existing) {
  const pp = parseName(e.data.name);
  const b = brandOf(e.data.name) || (e.data.brands && e.data.brands[0]) || '';
  const key = `${b}|${norm(pp.line)}|${norm(pp.term)}|${norm(pp.coverage)}`;
  existingKeys.add(key);
  existingKeys.add('N:' + norm(e.data.name));
  ourParsed.push({ file: e.file, data: e.data, parsed: pp, brand: b, key });
}

// ---------- parse + dedupe supplier ----------
const supParsed = [];
for (const [slug, p] of Object.entries(SUP)) {
  if (!p.name || !p.priceNew) continue;
  const pp = parseName(p.name);
  const brand = brandOf(p.name);
  if (!brand) { console.log('NO BRAND:', p.name); continue; }
  supParsed.push({ slug, raw: p, parsed: pp, brand });
}

// region-dedupe within supplier: same brand|line|term|coverage → keep preferred region
const famMap = new Map();
for (const s of supParsed) {
  const key = `${s.brand}|${norm(s.parsed.line)}|${norm(s.parsed.term)}|${norm(s.parsed.coverage)}`;
  s.key = key;
  if (!famMap.has(key)) famMap.set(key, []);
  famMap.get(key).push(s);
}
const chosen = [];
for (const [key, arr] of famMap) {
  arr.sort((a, b) => regionRank(a.parsed.region) - regionRank(b.parsed.region));
  chosen.push(arr[0]);
  if (arr.length > 1) console.log(`region-dedupe [${key}]: kept ${arr[0].slug} (${arr[0].parsed.region || 'none'}), skipped ${arr.slice(1).map(x => x.slug).join(', ')}`);
}

// clean SEO slugs from parsed name parts: "{line} {term} {coverage}"
const usedSlugs = new Set(existingFiles.map(f => f.replace(/\.json$/, '')));
for (const s of chosen) {
  s.supplierSlug = s.slug;
  const base = slugify(`${s.parsed.line} ${s.parsed.term} ${s.parsed.coverage}`) || s.slug;
  let cand = base, n = 2;
  while (usedSlugs.has(cand)) cand = `${base}-${n++}`;
  s.slug = cand;
  usedSlugs.add(cand);
}

const toImport = chosen.filter(s => !existingKeys.has(s.key) && !existingKeys.has('N:' + norm(s.parsed.name + ' (digital license)')) && !existingKeys.has('N:' + norm(s.raw.name)));
console.log(`supplier parsed: ${supParsed.length}, after region dedupe: ${chosen.length}, already owned: ${chosen.length - toImport.length}, TO IMPORT: ${toImport.length}`);

// ---------- variant families ----------
// family key: brand|line (no term/coverage)
const famKey = s => `${s.brand}|${norm(s.parsed.line)}`;
const famGroups = new Map();
for (const s of toImport) {
  const k = famKey(s);
  if (!famGroups.has(k)) famGroups.set(k, []);
  famGroups.get(k).push(s);
}
// also map existing products into families for cross-linking
const existFam = new Map();
for (const o of ourParsed) {
  const k = famKey({ brand: o.brand, parsed: o.parsed });
  if (!existFam.has(k)) existFam.set(k, []);
  existFam.get(k).push(o);
}

function variantLabel(term, coverage) {
  const t = (term || '').replace(/(\d+)\s*-?\s*(year|yr)/i, '$1 Year').replace(/(\d+)\s*-?\s*month/i, '$1 Month')
    .replace(/perpetual/i, 'Perpetual').replace(/lifetime/i, 'Lifetime');
  const c = (coverage || '').replace(/(\d+(?:\s*[-–]\s*\d+)?)\s*-?\s*(pcs|pc|devices|device|seats|seat|users|user|macs|mac|adults|adult)/i,
    (m, n, u) => `${n} ${u.toUpperCase() === 'PC' ? 'PC' : u[0].toUpperCase() + u.slice(1).replace(/s$/, '') + 's'}`)
    .replace(/unlimited\s*-?\s*(device|devices|pc|pcs)/i, 'Unlimited Devices');
  return [t, c].filter(Boolean).join(' ') || 'Default';
}

// ---------- descriptions ----------
// Hand-written feature sets for major product lines (accurate to the real products).
const LINE_FEATURES = {
  'eset-home-security-essential': ['Multi-layered malware detection with machine-learning heuristics', 'Ransomware shield and exploit blocker protect documents and system files', 'Password manager and basic data breach checker included', 'Lightweight agent — minimal impact on PC performance', 'Parental controls and webcam protection on supported devices'],
  'eset-home-security-premium': ['Everything in Essential plus live grid infrastructure', 'Banking-grade secure browser for safe online payments', 'File encryption and VPN-lite secure DNS on supported plans', 'Anti-theft and device tracking for laptops and phones', 'Award-winning detection rates with low false positives'],
  'eset-home-security-ultimate': ['Everything in Premium plus a full password manager', 'Encrypted cloud storage for sensitive files', 'Advanced anti-theft suite with remote wipe', 'Priority protection for up to the licensed device count', 'Regularly updated threat intelligence from ESET labs'],
  'eset-nod32-antivirus-home': ['NOD32 lightweight antivirus engine — fast scans, low resource use', 'Real-time protection against viruses, trojans, worms and spyware', 'Anti-phishing and malicious website blocking', 'Script-based attack detector and HIPS network filter', 'Simple one-click activation with emailed license key'],
  'eset-protect-entry': ['Business-grade endpoint antivirus for small teams', 'Centralized license deployment across all licensed seats', 'Behavioral detection blocks fileless and zero-day attacks', 'Device control, firewall and web filtering included', 'Easy activation — keys delivered by email within minutes'],
  'eset-small-business-security': ['Complete small-business security suite for endpoints', 'Central management of policies and updates from one console', 'Data leak prevention and full-disk encryption options', 'Server and mobile device protection available', 'Scales from 5 to hundreds of seats'],
  'eset-mobile-security': ['Protects Android and iOS devices against mobile threats', 'Anti-theft, anti-spam and safe browsing features', 'App locker and call/SMS filter on supported devices', 'Minimal battery drain with on-demand scanning', 'Manage protection from ESET mobile app'],
  'avast-premium-security': ['Avast Premium antivirus with Smart Scan and CyberCapture', 'Ransomware Shield, Firewall and Webcam Shield included', 'Real Site verifies banking and shopping websites are genuine', 'SafePrice browser extension finds better deals automatically', 'Covers Windows and Android under one license'],
  'avast-ultimate': ['All Avast Premium features plus Cleanup and Speed Up tools', 'Built-in SecureLine VPN for private browsing anywhere', 'AntiTrack Premium masks your digital fingerprint', 'Password protection and Wi-Fi security scanner', 'One license covers PC, Mac, Android and iOS'],
  'avast-essential-business-security': ['Essential endpoint protection designed for small businesses', 'Covers up to the licensed user count with one key', 'Ransomware protection, firewall and web shield', 'Simple management — no IT expertise required', 'Genuine Avast license delivered by email'],
  'avast-premium-vpn': ['Avast SecureLine VPN — bank-grade AES-256 encryption', 'Servers in 30+ countries with unlimited bandwidth', 'Killswitch and DNS leak protection keep you private', 'One account covers up to 10 devices simultaneously', 'Works on Windows, Mac, Android and iOS'],
  'avast-antitrack-premium': ['AntiTrack masks your browser fingerprint and online identity', 'Blocks ad trackers, social media trackers and analytics cookies', 'VPN-like encrypted connection for private browsing', 'Reduces targeted ads and price discrimination online', 'Works alongside your antivirus for layered privacy'],
  'avast-breachguard': ['Monitors the dark web for leaked personal credentials', 'Instant alerts when your email or passwords appear in breaches', 'One-click password reset guidance for compromised accounts', 'Continuous scanning of known breach databases', 'Peace of mind for identity protection'],
  'avast-driver-updater': ['Scans and updates outdated or vulnerable drivers automatically', 'Driver database covers thousands of hardware components', 'Backup and restore drivers before updating', 'Scheduled scans keep drivers current without manual checks', 'Fixes crashes and improves stability on older PCs'],
  'avg-antivirus-business': ['AVG business antivirus for small offices and teams', 'Central license management for every endpoint', 'Real-time protection against malware, ransomware and exploits', 'Email shield and web protection included', 'Deploy keys by email — activate on each licensed device'],
  'avg-internet-security': ['AVG antivirus plus firewall, email and web protection', 'Real Site verifies you are on the genuine website', 'Hack Alerts notify you if your passwords appear in breaches', 'Wi-Fi Inspector checks your home network security', 'Lightweight protection for Windows PCs'],
  'avg-ultimate': ['All AVG Internet Security features plus Premium VPN', 'AntiTrack Premium hides your digital footprint', 'TuneUp utilities clean, speed up and optimize your PC', 'One license covers multiple devices and platforms', 'Password and identity protection tools included'],
  'avg-tuneup': ['Cleans junk files, registry errors and browser leftovers', 'Uninstaller removes stubborn programs completely', 'Startup manager speeds up Windows boot time', 'Scheduled automatic maintenance runs in background', 'Repairs and optimizes system for smoother performance'],
  'avg-driver-updater': ['Automatically detects and updates outdated drivers', 'Large driver database with verified downloads', 'Backup drivers before updating for easy rollback', 'Scans on a schedule so you never miss critical updates', 'Resolves hardware conflicts and improves compatibility'],
  'bitdefender-antivirus-plus': ['Bitdefender Antivirus Plus — multi-layer threat protection', 'Advanced Threat Defense uses behavioral analysis for zero-days', 'Safepay browser protects online banking and shopping', 'Microphone and webcam monitor alerts on snooping', 'Light on resources with Photon technology'],
  'bitdefender-internet-security': ['Everything in Antivirus Plus plus parental controls', 'Anti-fraud and anti-tracker for safer browsing', 'Time and app limits for children\'s devices', 'Social network protection scans links before you click', 'File shredder permanently deletes sensitive files'],
  'bitdefender-total-security': ['Bitdefender\'s flagship suite — all features included', 'Antivirus, firewall, parental controls and anti-fraud', 'Password manager and VPN-lite secure browsing', 'Microphone, webcam and file vulnerability monitoring', 'Covers Windows, Mac, Android and iOS devices'],
  'bitdefender-premium-security': ['Premium tier above Total Security with extras', 'Adds advanced identity protection and monitoring', 'Priority support and enhanced privacy tools', 'Multi-device coverage for families and small offices', 'Latest Bitdefender detection engines and updates'],
  'bitdefender-small-office-security': ['Bitdefender security built for small businesses', 'Centralized console for up to the licensed device count', 'Endpoint protection with advanced threat defense', 'Email and web security for business users', 'Easy deployment — license keys by email'],
  'bitdefender-premium-vpn': ['Bitdefender VPN with unlimited traffic on licensed devices', 'Servers worldwide with fast Catapult Hydra protocol', 'AES-256 encryption with perfect forward secrecy', 'No-log policy and automatic kill switch', 'One subscription covers all your devices'],
  'bitdefender-securepass': ['Bitdefender password manager for secure credential storage', 'Auto-fill logins across browsers and devices', 'Security dashboard scores your password health', 'Breach monitoring alerts you to compromised accounts', 'Encrypted vault keeps passwords safe offline and online'],
  'nordvpn-basic': ['NordVPN — military-grade AES-256 double encryption', '3,700+ servers in 60 countries with unlimited speed', 'Threat Protection blocks malware and trackers', 'Strict no-logs policy audited by independent firms', 'Apps for Windows, Mac, Linux, Android and iOS'],
  'nordvpn-standard': ['Everything in Basic plus complete ad and tracker blocking', 'Meshnet lets you connect devices securely anywhere', 'Double VPN and Onion Over VPN for extra privacy', 'SmartPlay unlocks streaming content worldwide', 'Dedicated IP option available on supported plans'],
  'nordvpn-plus': ['Everything in Standard plus the password manager', 'Data breach scanner checks your email security', 'All NordVPN apps and features in one subscription', '24/7 customer support via live chat and email', 'One account covers up to 6 devices'],
  'nordvpn-complete': ['NordVPN\'s top tier — VPN plus all privacy tools', 'Includes password manager, breach scanner and more', 'Complete digital privacy suite under one login', 'Priority support and early access to new features', 'Up to 6 simultaneous device connections'],
  'malwarebytes-premium-standard': ['Malwarebytes Premium — on-demand and real-time protection', 'Blocks ransomware, spyware, trojans and exploits', 'Anti-phishing protects against scam websites and emails', 'Covers Windows, Mac, Android, iOS and Chromebook', 'Lightweight scanner with near-zero performance impact'],
  'watchdog-anti-virus': ['Watchdog Anti-Virus & Anti-Malware protection', 'Real-time scanning against viruses, spyware and adware', 'Anti-spyware engine removes tracking and data thieves', 'Firewall and web protection for safer browsing', 'Simple activation — license emailed after purchase'],
  'panda-dome-essential': ['Panda Dome Essential antivirus for home users', 'Cloud-based lightweight protection for Windows', 'USB vaccination protects against autorun malware', 'Blocks malicious websites and phishing attempts', 'Easy one-key activation by email'],
  'panda-dome-advanced': ['Panda Dome Advanced — full home security suite', 'Antivirus plus firewall, antispam and parental control', 'Wi-Fi protection and identity theft alerts', 'Backup tools and file recovery options', 'Covers Windows and Android devices'],
  'acronis-true-image': ['Acronis True Image — complete backup and recovery suite', 'Full disk image backup with universal restore', 'Ransomware protection with Active Protection defense', 'Cloud backup plus local and NAS destinations', 'Disk cloning, partition tools and anti-malware included'],
  'aomei-backupper': ['AOMEI Backupper — reliable backup and restore software', 'System, disk, partition and file-level backups', 'Incremental and differential backup scheduling', 'Universal restore to dissimilar hardware', 'Clone disks and migrate OS to SSD easily'],
  'aomei-partition-assistant': ['AOMEI Partition Assistant — partition management pro', 'Resize, move, merge and split partitions safely', 'Migrate OS to SSD without reinstalling Windows', 'Align partitions for better SSD performance', 'WinPE bootable media for system partition recovery'],
  'ccleaner-professional': ['CCleaner Professional — deep PC cleaning and optimization', 'Removes junk files, caches and browser leftovers safely', 'Registry cleaner fixes invalid entries and errors', 'Real-time monitoring keeps your PC running clean', 'Scheduled cleaning runs automatically in background'],
  'ccleaner-professional-plus': ['Everything in CCleaner Professional plus Priority Support', 'Health Check monitors PC stability and performance', 'Software Updater keeps apps patched and secure', 'Browser plugins manager removes risky extensions', 'Fast, reliable performance with professional support'],
  'easeus-todo-backup': ['EaseUS Todo Backup — simple reliable backup software', 'File, folder, partition and full system backups', 'Incremental backups save time and disk space', 'Clone disks and upgrade to larger drives easily', 'Universal restore to new or dissimilar hardware'],
  'microsoft-365': ['Genuine Microsoft 365 subscription licenses', 'Includes Word, Excel, PowerPoint and Outlook desktop apps', 'OneDrive cloud storage for files and backups', 'Install on up to the licensed number of devices', 'Activate directly with your Microsoft account'],
  'microsoft-office': ['Genuine Microsoft Office perpetual licenses', 'Word, Excel and PowerPoint desktop applications', 'One-time purchase — no subscription required', 'Lifetime license for the licensed device', 'Official activation through Microsoft platform'],
  'microsoft-windows': ['Genuine Windows license keys for clean installations', 'Digital license delivered by email after purchase', 'Supports clean install and activation online', 'Choose Home or Professional edition as listed', 'Perfect for new PCs and system rebuilds'],
  'lifelock': ['LifeLock identity theft protection by Norton', 'Monitors credit files and personal information 24/7', 'Dark web surveillance for leaked credentials', 'Up to $1M+ identity theft insurance on higher tiers', 'Reimbursement and dedicated restoration support'],
  'norton-360': ['Norton 360 — comprehensive digital safety suite', 'Antivirus, firewall, VPN, password manager and cloud backup', 'Real-time protection against malware and online threats', 'SafeCam blocks webcam access from strangers', 'Covers Windows, Mac, Android and iOS'],
  'hitmanpro': ['HitmanPro on-demand malware scanner and remover', 'Finds and removes deeply hidden threats others miss', 'Cloud-based verdicts catch the newest malware', 'Kickstart on USB rescues unbootable infected PCs', '30-day money-back guarantee on licenses'],
  'heimdal-pro': ['Heimdal Security PRO — next-gen endpoint protection', 'AI-driven detection blocks fileless malware and exploits', 'DNS-layer security stops threats before they land', 'Email security and phishing protection included', 'Lightweight agent with minimal system impact'],
  'f-secure-freedome': ['F-Secure FREEDOME VPN — privacy-focused browsing', 'Servers in 20+ locations with unlimited data', 'Bank-safe encryption for financial transactions', 'Tracker and malware blocker built in', 'Apps for Windows, Mac, Android and iOS'],
  'hidemyass': ['HideMyAss! Pro VPN — fast servers in 190+ countries', 'Military-grade encryption with unlimited bandwidth', 'Split tunneling and kill switch for full control', 'One account covers up to the licensed device count', 'Apps for all major platforms'],
  'hma': ['HideMyAss! Pro VPN — fast servers in 190+ countries', 'Military-grade encryption with unlimited bandwidth', 'Split tunneling and kill switch for full control', 'One account covers up to the licensed device count', 'Apps for all major platforms'],
  'kofax-power-pdf': ['Kofax Power PDF — professional PDF creation and editing', 'Create, edit, convert and sign PDF documents', 'OCR converts scanned documents to searchable text', 'Redaction tools protect sensitive information', 'Perpetual license — no subscription needed'],
  'nero-platinum': ['Nero Platinum — complete media creation suite', 'Burn and author DVD, Blu-ray and video discs', 'Video editing and photo slideshow tools included', 'Works with all common disc formats', 'Perpetual license for one PC'],
  'parallels-desktop': ['Parallels Desktop — run Windows on your Mac', 'Seamless Windows and Linux virtual machines on macOS', 'Coherence mode runs Windows apps alongside Mac apps', 'Optimized performance for Intel and Apple Silicon', 'Official Parallels license with email delivery'],
  'skylum-luminar': ['Skylum Luminar Neo — AI-powered photo editing', 'AI background removal, sky replacement and relighting', 'Professional color grading and portrait retouching', 'Layer-based editing with presets and templates', 'Perpetual license — pay once, use forever'],
  'iolo-system-shield': ['iolo System Shield — antivirus and antispyware protection', 'Real-time protection against viruses, spyware and adware', 'Anti-keylogger and identity theft safeguards', 'Firewall and secure browsing tools included', 'Lightweight protection for Windows PCs'],
  'trend-micro': ['Trend Micro — proven antivirus and internet security', 'AI-driven detection blocks advanced persistent threats', 'Web reputation filters stop malicious sites instantly', 'Privacy protection shields browsing from trackers', 'Trusted protection used by millions worldwide'],
  'trustport': ['TrustPort Sphere — modern antivirus for Windows', 'Behavioral detection blocks unknown and zero-day threats', 'Ransomware protection safeguards your documents', 'Game Mode keeps protection without slowing gameplay', 'Simple interface with one-key activation'],
  'vipre': ['Vipre Advanced Security — antivirus with privacy tools', 'Advanced threat protection and anti-spyware engine', 'Secure browser blocks phishing and malicious sites', 'Identity protection monitors personal information', 'Lightweight protection for Windows'],
  'webroot': ['Webroot SecureAnywhere — cloud-based lightning-fast antivirus', 'Sub-20MB agent with minimal system footprint', 'Real-time protection against viruses, malware and phishing', 'Identity protection and secure browsing included', 'Instant cloud updates keep protection current'],
  'avg-cleaner': ['AVG Cleaner Pro for Android — device optimization', 'Removes junk files, cache and unnecessary apps', 'Battery saver extends usage between charges', 'Anti-theft and privacy advisor for your phone', 'One-tap cleaning keeps Android running fast'],
  'avast-cleanup': ['Avast Cleanup & Boost Pro for Android', 'Deep cleaning removes junk, cache and bloatware', 'Photo and video cleaner frees storage space', 'App lock and photo vault protect privacy', 'Battery and RAM booster for smoother performance'],
  'eset-cyber-security': ['ESET Cyber Security for Mac — premium Mac protection', 'Award-winning antivirus engine for macOS', 'Ransomware and network attack protection', 'Anti-theft and webcam protection included', 'Lightweight on Apple Silicon Macs'],
};

function bulletsFor(s) {
  const lineKey = slugify(s.parsed.line);
  if (LINE_FEATURES[lineKey]) return LINE_FEATURES[lineKey];
  const n = s.raw.name.toLowerCase();
  if (/vpn|secureline|freedome|hidemyass|nordvpn/.test(n)) return [
    'Encrypts your internet connection on public Wi-Fi and private networks',
    'Hides your IP address and browsing activity from trackers and advertisers',
    'Access region-locked content and browse with reduced throttling',
    'Apps for Windows, Mac, Android, iOS and routers — one account covers all devices',
  ];
  if (/backup|true image|todo backup|myrecover|partition assistant/.test(n)) return [
    'Full disk image and file-level backup with flexible scheduling',
    'Restore your system or files quickly after crashes, ransomware or hardware failure',
    'Disk cloning, partition management and migration tools included',
    'Local and cloud backup destinations with version history',
  ];
  if (/ccleaner|driver updater|tuneup|cleanup|boost|antitrack|breachguard|securepass|password manager|reimage|advanced systemcare/.test(n)) return [
    'Optimizes and cleans your PC for better speed and free disk space',
    'Removes junk files, browser leftovers and invalid registry entries safely',
    'Real-time protection against malicious downloads and suspicious programs',
    'Lightweight background operation with scheduled automatic maintenance',
  ];
  if (/office|windows|parallels|skylum|kofax|nero|luminar/.test(n)) return [
    'Genuine digital license for the full published feature set',
    'Download and activate directly from the publisher\'s official platform',
    'Includes all updates released during the licensed term',
    'License key and step-by-step activation guide delivered by email',
  ];
  if (isBusiness(s.raw.name)) return [
    'Centralized license management for every device in your organization',
    'Advanced threat protection with behavioral analysis and exploit blocking',
    'Email security, web protection and device control for endpoints',
    'Deployment and reporting tools built for IT administrators',
  ];
  if (/android|for mac|mobile/.test(n)) return [
    'Protects your smartphone or tablet against malware, spyware and phishing',
    'Blocks malicious apps, unsafe websites and intrusive ads',
    'Anti-theft features help locate or lock a lost device',
    'Lightweight app with minimal battery impact',
  ];
  return [
    'Award-winning antivirus engine blocks viruses, ransomware, spyware and phishing',
    'Real-time protection scans files, downloads, emails and removable media',
    'Safe browsing and anti-fraud tools warn about malicious websites',
    'Automatic updates keep protection current against the latest threats',
  ];
}

function regionLabel(r) {
  if (!r) return 'USA & Canada';
  if (/global|worldwide/.test(r)) return 'Worldwide';
  if (/united states|usa|u\.s\./.test(r) && /canada|c\.a\./.test(r)) return 'USA & Canada';
  if (/usa|u\.s\.|united states/.test(r)) return 'USA';
  if (/canada|c\.a\./.test(r)) return 'Canada';
  if (/americas/.test(r)) return 'Americas';
  if (/europe|uk/.test(r)) return 'Europe / UK';
  if (/eu/.test(r)) return 'Europe';
  return 'USA & Canada';
}

function buildJson(s, imgLocal, price) {
  const p = s.parsed, raw = s.raw;
  const brandName = BRAND_NAMES[s.brand] || s.brand;
  const displayName = raw.name.replace(REGION_RE, '').replace(/\s+-\s+(?=\d|perpetual|lifetime)/i, ' ').replace(/\s{2,}/g, ' ').trim();
  const fullName = `${displayName} (Digital License)`;
  const lineCore = p.line.toLowerCase().startsWith(brandName.toLowerCase()) ? p.line : `${brandName} ${p.line}`;
  const termTxt = p.term ? p.term.replace(/(\d+)-?\s*(year|yr)/i, '$1 Year').replace(/(\d+)-?\s*month/i, '$1 Month')
    .replace(/perpetual/i, 'Perpetual').replace(/lifetime/i, 'Lifetime') : 'Licensed term';
  const covTxt = p.coverage ? p.coverage.replace(/(\d+(?:\s*[-–]\s*\d+)?)\s*-?\s*(\w+)/, (m, n, u) => `${n} ${u[0].toUpperCase()}${u.slice(1)}`) : '';
  const segTxt = [termTxt, covTxt].filter(Boolean).join(' / ');
  const feats = bulletsFor(s);
  const desc = `<h2>${fullName}</h2>
<p><strong>${lineCore}</strong> — digital license delivered by email within ~15 minutes after payment verification.</p>
<h3>Key features</h3>
<ul>
${feats.map(f => `  <li>${f}</li>`).join('\n')}
</ul>
<p>${displayName} is offered as a digital ${brandName} license for the term, device coverage, and activation region shown on this page. Orders are processed through secure PayPal checkout, with support available before and after purchase.</p>
<h3>License &amp; delivery</h3>
<ul>
  <li><strong>License term:</strong> ${termTxt}</li>
  ${covTxt ? `<li><strong>Coverage:</strong> ${covTxt}</li>` : ''}
  <li><strong>Delivery:</strong> Digital license key by email, ~15 minutes after payment</li>
  <li><strong>Payment:</strong> Secure PayPal checkout</li>
  <li><strong>Region:</strong> ${regionLabel(p.region)}</li>
</ul>`;
  const shortDesc = `<p><strong>${displayName}</strong> — ${lineCore} digital license${segTxt ? ` for ${segTxt}` : ''}.</p>
<p>License key and activation instructions are normally emailed within ~15 minutes after payment verification. This is one payment to Top Antivirus Sales for the license term and activation region shown; publisher account and subscription terms may apply.</p>`;
  return {
    name: fullName,
    sku: (raw.sku || '').replace(/^[*,\s]+/, '') || s.slug,
    type: 'simple',
    description: desc,
    shortDescription: shortDesc,
    price: price.toFixed(2),
    regularPrice: null,
    salePrice: null,
    onSale: false,
    currency: 'USD',
    stockText: 'In stock',
    inStock: true,
    images: [{ src: imgLocal, alt: `${fullName} — digital product image`, width: 500, height: 500 }],
    categories: [s.brand, isBusiness(s.raw.name) ? 'business' : 'home-users'],
    tags: [slugify(p.line)],
    brands: [s.brand],
    variants: [],
  };
}

// ---------- download images ----------
async function downloadImage(url, slug) {
  const u = encodeURI(url);
  for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
    if (fs.existsSync(path.join(UP_DIR, `${slug}.${ext}`))) return `/uploads/${slug}.${ext}`;
  }
  for (let a = 0; a < 3; a++) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const buf = Buffer.from(await r.arrayBuffer());
      const ct = r.headers.get('content-type') || '';
      const ext = ct.includes('jpeg') || ct.includes('jpg') ? 'jpg' : ct.includes('webp') ? 'webp' : 'png';
      const fn = `${slug}.${ext}`;
      fs.writeFileSync(path.join(UP_DIR, fn), buf);
      return `/uploads/${fn}`;
    } catch (e) {
      if (a === 2) return null;
      await new Promise(r => setTimeout(r, 600 * (a + 1)));
    }
  }
}

// ---------- main ----------
const CONC = 6;
const imgMap = new Map();
{
  let i = 0;
  async function worker() {
    while (i < toImport.length) {
      const s = toImport[i++];
      const local = await downloadImage(s.raw.image, s.slug);
      imgMap.set(s.slug, local);
      if (!local) console.log('IMG FAIL:', s.slug, s.raw.image);
    }
  }
  await Promise.all(Array.from({ length: CONC }, worker));
}
console.log('images downloaded:', [...imgMap.values()].filter(Boolean).length, '/', toImport.length);

// write product files
const written = [];
for (const s of toImport) {
  const imgLocal = imgMap.get(s.slug) || '/uploads/placeholder.png';
  const price = ourPrice(s);
  const data = buildJson(s, imgLocal, price);
  // variants within same family (new products only)
  const sibs = (famGroups.get(famKey(s)) || []).filter(x => x.slug !== s.slug);
  const existSibs = existFam.get(famKey(s)) || [];
  data.variants = [
    ...sibs.map(x => ({
      label: variantLabel(x.parsed.term, x.parsed.coverage),
      url: `/product/${x.slug}/`,
      price: ourPrice(x).toFixed(2),
    })),
    ...existSibs.slice(0, 4).map(o => ({
      label: variantLabel(o.parsed.term, o.parsed.coverage),
      url: `/product/${o.file.replace(/\.json$/, '')}/`,
      price: o.data.price,
    })),
  ];
  fs.writeFileSync(path.join(PROD_DIR, s.slug + '.json'), JSON.stringify(data, null, 1));
  written.push({ slug: s.slug, data, s });
}
console.log('product files written:', written.length);

// patch existing products: add home-users/business segment + new siblings to variants
let patched = 0;
for (const o of ourParsed) {
  const seg = isBusiness(o.data.name) ? 'business' : 'home-users';
  let changed = false;
  if (!o.data.categories.includes(seg)) { o.data.categories = [seg, ...o.data.categories]; changed = true; }
  // add new siblings as variants
  const newSibs = toImport.filter(s => famKey(s) === famKey({ brand: o.brand, parsed: o.parsed }));
  if (newSibs.length) {
    const have = new Set((o.data.variants || []).map(v => v.url));
    for (const s of newSibs) {
      const url = `/product/${s.slug}/`;
      if (!have.has(url)) {
        o.data.variants = o.data.variants || [];
        o.data.variants.push({
          label: variantLabel(s.parsed.term, s.parsed.coverage),
          url,
          price: ourPrice(s).toFixed(2),
        });
        changed = true;
      }
    }
  }
  if (changed) { fs.writeFileSync(path.join(PROD_DIR, o.file), JSON.stringify(o.data, null, 1)); patched++; }
}
console.log('existing products patched:', patched);

// ---------- update categories.json ----------
const categories = JSON.parse(fs.readFileSync('src/data/categories.json', 'utf8'));
const allProducts = [...existing.map(e => e.data), ...written.map(w => w.data)];
// ensure segment + new brand categories exist
const ensureCat = (slug, name) => {
  if (!categories.find(c => c.slug === slug)) categories.unshift({ id: 90000 + categories.length, name, slug, url: `/product-category/${slug}/`, count: 0, description: '' });
};
ensureCat('home-users', 'Home Users');
ensureCat('business', 'Business');
for (const b of new Set(allProducts.flatMap(p => p.categories))) {
  const brandSlug = p0 => p0;
}
const catSet = new Map(categories.map(c => [c.slug, c]));
for (const p of allProducts) for (const c of p.categories) {
  if (!catSet.has(c)) {
    const isBrand = p.brands && p.brands.includes(c);
    catSet.set(c, { id: 90000 + catSet.size, name: isBrand ? (BRAND_NAMES[c] || c) : c, slug: c, url: `/product-category/${c}/`, count: 0, description: '' });
  }
}
for (const c of catSet.values()) c.count = allProducts.filter(p => p.categories.includes(c.slug)).length;
// order: segments first, then brands by count desc
const segs = ['home-users', 'business'];
const rest = [...catSet.values()].filter(c => !segs.includes(c.slug)).sort((a, b) => b.count - a.count);
categories.length = 0;
categories.push(...segs.map(s => catSet.get(s)), ...rest);
fs.writeFileSync('src/data/categories.json', JSON.stringify(categories, null, 1));
console.log('categories:', categories.length, categories.slice(0, 8).map(c => `${c.slug}(${c.count})`).join(' '));

// ---------- update brands.json ----------
const brands = JSON.parse(fs.readFileSync('src/data/brands.json', 'utf8'));
const brandMap = new Map(brands.map(b => [b.slug, b]));
for (const p of allProducts) for (const b of (p.brands || [])) {
  if (!brandMap.has(b)) brandMap.set(b, { slug: b, name: BRAND_NAMES[b] || b, count: 0 });
  brandMap.get(b).count = allProducts.filter(x => (x.brands || []).includes(b)).length;
}
for (const b of brandMap.values()) b.count = allProducts.filter(x => (x.brands || []).includes(b.slug)).length;
const brandsArr = [...brandMap.values()].sort((a, b) => b.count - a.count);
fs.writeFileSync('src/data/brands.json', JSON.stringify(brandsArr, null, 1));
console.log('brands:', brandsArr.length);

// ---------- update tags.json (add family tags with >=2 products only) ----------
const tags = JSON.parse(fs.readFileSync('src/data/tags.json', 'utf8'));
const tagCounts = {};
for (const p of allProducts) for (const t of (p.tags || [])) tagCounts[t] = (tagCounts[t] || 0) + 1;
const tagMap = new Map(tags.map(t => [t.slug, t]));
let nextId = Math.max(...tags.map(t => t.id || 0), 1000);
for (const [slug, count] of Object.entries(tagCounts)) {
  if (count < 2) continue; // skip thin single-product tag pages
  if (!tagMap.has(slug)) {
    tagMap.set(slug, { id: ++nextId, name: slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()), slug, count });
  }
}
const tagsArr = [...tagMap.values()]
  .map(t => ({ ...t, count: tagCounts[t.slug] || 0 }))
  .filter(t => t.count > 0)
  .sort((a, b) => b.count - a.count);
fs.writeFileSync('src/data/tags.json', JSON.stringify(tagsArr, null, 1));
console.log('tags:', tagsArr.length);

console.log('IMPORT COMPLETE');

// remove orphaned supplier-slug images (files now use clean slugs)
let removed = 0;
for (const s of toImport) {
  for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
    const old = path.join(UP_DIR, `${s.supplierSlug}.${ext}`);
    if (fs.existsSync(old)) { fs.unlinkSync(old); removed++; }
  }
}
console.log('orphan images removed:', removed);
