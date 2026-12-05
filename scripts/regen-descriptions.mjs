// Regenerates shortDescription + description for all products from curated
// per-family copy matched to each product's official feature set.
// Parses duration/device/platform from the product name.
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'src/content/products';

// ---------- helpers ----------
function parseAttrs(name) {
  const n = ' ' + name.replace(/\(Digital License\)/gi, ' ') + ' ';
  let duration = '';
  const dy = n.match(/(\d+)\s*-?\s*(years?|yrs?)/i);
  if (dy) duration = dy[1] + '-Year' + (dy[1] === '1' ? '' : 's');
  const dm = n.match(/(\d+)\s*-?\s*months?/i);
  if (!duration && dm) duration = dm[1] + '-Month' + (dm[1] === '1' ? '' : 's');
  let devices = '';
  if (/unlimited devices/i.test(n)) devices = 'Unlimited Devices';
  else if (/pc\/mac/i.test(n)) { const m = n.match(/(\d+)\s*-?\s*pc\/mac/i); devices = (m ? m[1] : '1') + (m && m[1] === '1' ? '-PC/Mac' : '-PCs/Macs'); }
  else {
    const dd = n.match(/(\d+)\s*-?\s*(pcs?|devices?|macs?|androids?|android\/ios|pc\/mac)/i);
    if (dd) {
      const num = dd[1], unit = dd[2].toLowerCase();
      if (unit.startsWith('mac')) devices = num + (num === '1' ? '-Mac' : '-Macs');
      else if (unit.startsWith('android')) devices = num + '-Android/iOS';
      else if (unit.includes('/')) devices = num + '-PC/Mac';
      else devices = num + (num === '1' ? '-Device' : '-Devices');
      if (/pc/i.test(unit) && !/device|mac|android/i.test(unit)) devices = num + (num === '1' ? '-PC' : '-PCs');
    }
  }
  let platform = '';
  if (/android|ios/i.test(n)) platform = 'Android/iOS';
  else if (/for mac|mac\b/i.test(n) && !/pc\/mac/i.test(n)) platform = 'Mac';
  else if (/pc\/mac/i.test(n)) platform = '';
  return { duration, devices, platform };
}

// ---------- family copy ----------
// Each: pitch = 1-2 sentence intro; features = official-style bullets.
const F = [
// ===== AVG =====
{ re: /avg ultimate/i, pitch: 'AVG Ultimate is the all-in-one security suite that bundles award-winning antivirus with a VPN, a system tune-up tool, and anti-tracking protection in a single license.', features: ['Advanced antivirus protection against viruses, ransomware, and malware','Secure VPN for private, encrypted browsing on public Wi-Fi','AntiTrack technology blocks browser fingerprinting and ad tracking','TuneUp tools clean junk files and keep your PC running fast'] },
{ re: /avg internet security/i, pitch: 'AVG Internet Security adds a secure browser, webcam protection, and a firewall on top of AVG\u2019s core antivirus engine.', features: ['Real-time antivirus and anti-malware protection','SafePrice browser extension warns about unsafe shopping sites','Webcam Shield blocks unauthorized camera access','Enhanced firewall for safer online activity'] },
{ re: /avg secure vpn/i, pitch: 'AVG Secure VPN encrypts your connection to keep your browsing private on any network.', features: ['Bank-grade encryption on public and home Wi-Fi','Servers in dozens of countries for faster connections','No-logs policy for your browsing activity','Works on up to the licensed number of devices'] },
{ re: /avg tuneup/i, pitch: 'AVG TuneUp speeds up your PC by removing junk files, fixing registry issues, and disabling resource-hogging startup programs.', features: ['One-click PC cleanup of junk and temporary files','Automatic software updates to close security gaps','Startup manager disables slow background programs','Regular maintenance keeps your PC running smoothly'] },
{ re: /avg antitrack/i, pitch: 'AVG AntiTrack stops advertisers and websites from tracking you across the internet using your browser fingerprint.', features: ['Blocks browser fingerprinting and canvas tracking','Hides your IP address while browsing','Reduces targeted ads and data collection','Lightweight protection that runs quietly in the background'] },
{ re: /avg driver updater/i, pitch: 'AVG Driver Updater keeps your PC\u2019s drivers current so hardware works correctly and securely.', features: ['Scans for outdated or vulnerable drivers','One-click updates for all detected drivers','Fixes hardware conflicts and performance issues','Helps protect against driver-based exploits'] },

// ===== Avast =====
{ re: /avast ultimate/i, pitch: 'Avast Ultimate combines Avast Premium Security with SecureLine VPN, Cleanup Premium, and AntiTrack in one all-in-one suite.', features: ['Multi-layered antivirus against viruses, ransomware, and spyware','SecureLine VPN with servers in 50+ locations','Cleanup Premium removes junk files and speeds up your PC','AntiTrack Premium blocks browser tracking and fingerprinting'] },
{ re: /avast premium security for mac/i, pitch: 'Avast Premium Security for Mac brings award-winning antivirus protection to macOS with Wi-Fi security scanning built in.', features: ['Real-time antivirus protection for macOS','Wi-Fi Inspector finds weaknesses in your network','Ransomware shield protects your personal files','Lightweight design that won\u2019t slow your Mac'] },
{ re: /avast premium security/i, pitch: 'Avast Premium Security is Avast\u2019s flagship antivirus suite with award-winning malware protection plus a firewall, webcam shield, and ransomware defense.', features: ['Advanced antivirus against viruses, ransomware, and spyware','Smart Firewall stops network intruders','Webcam Shield blocks unauthorized camera access','Real Site and Real Brand check verify website authenticity'] },
{ re: /avast internet security/i, pitch: 'Avast Internet Security delivers full antivirus protection plus a firewall and secure browser for safer online activity.', features: ['Real-time antivirus and anti-malware engine','Two-way firewall monitors inbound and outbound traffic','Secure browser with built-in password protection','Blocks malicious downloads and phishing sites'] },
{ re: /avast secureline vpn/i, pitch: 'Avast SecureLine VPN encrypts your internet connection for private browsing on any network, anywhere in the world.', features: ['Bank-grade AES-256 encryption on public Wi-Fi','Servers in 50+ countries for fast, stable connections','Strict no-logs policy — we don\u2019t track your activity','One-click connect on all licensed devices'] },
{ re: /avast cleanup premium/i, pitch: 'Avast Cleanup Premium removes junk files, bloatware, and broken shortcuts to make your PC faster and cleaner.', features: ['Deep scan removes junk, caches, and leftover files','Automatic maintenance keeps your PC tidy','Startup optimizer disables unnecessary programs','Smart sleep mode frees up RAM'] },
{ re: /avast driver updater/i, pitch: 'Avast Driver Updater keeps your hardware drivers current for better performance and security.', features: ['Scans and updates outdated drivers automatically','Resolves hardware conflicts and crashes','Database of millions of driver versions','Reduces vulnerability to driver exploits'] },
{ re: /avast antitrack/i, pitch: 'Avast AntiTrack Premium stops websites and advertisers from tracking your online activity and building a profile of you.', features: ['Blocks browser fingerprinting techniques','Hides your real IP address while browsing','Reduces targeted advertising','Works quietly in the background'] },
{ re: /avast breachguard/i, pitch: 'Avast BreachGuard monitors the dark web for your personal information and alerts you if your data appears in a breach.', features: ['Dark-web monitoring for your email and passwords','Instant breach alerts with steps to protect yourself','Security score shows your overall exposure','Guidance on securing compromised accounts'] },

// ===== Bitdefender =====
{ re: /bitdefender total security/i, pitch: 'Bitdefender Total Security is the flagship suite combining top-rated antivirus with VPN, parental controls, password manager, and anti-fraud protection.', features: ['Award-winning antivirus and anti-malware engine','Bitdefender VPN for private browsing','Parental controls with screen time and content filters','Safepay anti-fraud protection for online banking and shopping','Password Manager and webcam/mic protection included'] },
{ re: /bitdefender internet security/i, pitch: 'Bitdefender Internet Security protects up to the licensed number of Windows PCs with antivirus, firewall, and anti-phishing tools.', features: ['Multi-layered malware protection','Advanced Threat Defense monitors app behavior','Two-way firewall and anti-phishing filters','Microphone and webcam protection'] },
{ re: /bitdefender antivirus plus/i, pitch: 'Bitdefender Antivirus Plus delivers Bitdefender\u2019s core malware protection engine for Windows PCs.', features: ['Real-time antivirus and anti-malware scanning','Behavioral detection stops zero-day threats','Quick and full system scans','Lightweight on system resources'] },
{ re: /bitdefender antivirus for mac/i, pitch: 'Bitdefender Antivirus for Mac brings Bitdefender\u2019s malware protection to macOS devices.', features: ['Real-time malware detection for macOS','TrafficLight web protection against phishing','Virus scanner for removable media','Designed specifically for Mac performance'] },
{ re: /bitdefender family pack/i, pitch: 'Bitdefender Family Pack protects every device in the household — Windows, Mac, Android, and iOS — with premium security features.', features: ['Cross-platform protection for Windows, Mac, Android, iOS','Parental controls and screen time management','VPN included for private browsing','Password Manager and Safepay fraud protection'] },
{ re: /bitdefender small office/i, pitch: 'Bitdefender Small Office Security brings business-grade antivirus and endpoint protection to small teams.', features: ['Centralized protection for up to the licensed devices','Advanced Threat Defense against sophisticated attacks','Ransomware remediation and rollback','Lightweight agent that won\u2019t slow work PCs'] },

// ===== ESET =====
{ re: /eset home security premium/i, pitch: 'ESET Home Security Premium is ESET\u2019s top home suite with full device security plus a password manager and VPN.', features: ['ESET multi-layered malware and ransomware protection','Secure Data vault encrypts and protects sensitive files','Password Manager generates and stores strong passwords','VPN included for private browsing','Anti-phishing and anti-theft features'] },
{ re: /eset home security essential/i, pitch: 'ESET Home Security Essential provides award-winning antivirus protection for your home devices with a simple, fast installer.', features: ['ESET\u2019s renowned malware detection engine','Gamer Mode keeps gaming and streaming uninterrupted','Anti-phishing and malicious website blocking','Lightweight design with minimal system impact'] },
{ re: /eset nod32/i, pitch: 'ESET NOD32 Antivirus Home delivers ESET\u2019s core antivirus engine — legendary detection rates with minimal system impact.', features: ['Award-winning antivirus detection engine','Tiny installer — under 100 MB','Gamer Mode disables notifications during play','Real-time protection against malware, spyware, and ransomware'] },
{ re: /eset cyber security for mac/i, pitch: 'ESET Cyber Security for Mac brings ESET\u2019s lightweight, high-detection antivirus to macOS.', features: ['Optimized malware protection for macOS','Real-time scanning with minimal resource use','Anti-phishing web protection','Detects Mac-specific and cross-platform threats'] },
{ re: /eset mobile security/i, pitch: 'ESET Mobile Security protects your Android device from malware, phishing, and theft.', features: ['On-demand and real-time malware scanner','Anti-phishing protection for texts and websites','Theft protection with remote locate, lock, and wipe','Call filter blocks spam calls'] },
{ re: /eset small business/i, pitch: 'ESET Small Office Security gives small businesses centralized antivirus and endpoint protection.', features: ['Central management console for all devices','ESET business-grade malware detection','Ransomware protection and remediation','Protects Windows, Mac, and mobile endpoints'] },

// ===== HMA =====
{ re: /hma/i, pitch: 'Hide.me (HMA) Pro VPN encrypts your connection with fast servers in 50+ countries and a strict no-logs policy.', features: ['Bank-grade AES-256 encryption','Servers in 50+ locations worldwide','Strict no-logs policy','Works on unlimited devices with one account'] },

// ===== Malwarebytes =====
{ re: /malwarebytes premium for mac/i, pitch: 'Malwarebytes Premium for Mac removes malware and adware that other tools miss, with real-time protection.', features: ['Advanced malware and adware removal for macOS','Real-time protection against new threats','Anti-ransomware and anti-exploit layers','Lightweight scanner that won\u2019t slow your Mac'] },
{ re: /malwarebytes/i, pitch: 'Malwarebytes Premium is the go-to malware removal and real-time protection tool trusted by security professionals.', features: ['Industry-leading malware detection and removal','Real-time protection against ransomware and exploits','Anti-spyware, anti-rootkit, and anti-trojan layers','Works alongside your existing antivirus'] },

// ===== McAfee =====
{ re: /mcafee\+ premium family/i, pitch: 'McAfee+ Premium Family protects unlimited devices for the whole household with identity monitoring included.', features: ['Protection for unlimited devices','Personal data cleanup and privacy monitoring','Identity theft protection for up to 2 adults','Secure VPN and encrypted storage included'] },
{ re: /mcafee\+ premium individual/i, pitch: 'McAfee+ Premium Individual gives one user premium protection across unlimited devices with identity monitoring.', features: ['Premium protection on unlimited devices','Identity monitoring and personal data cleanup','Encrypted storage for sensitive files','Secure VPN included'] },
{ re: /mcafee total protection/i, pitch: 'McAfee Total Protection is McAfee\u2019s flagship suite with antivirus, firewall, VPN, and identity protection.', features: ['Real-time antivirus and anti-malware protection','Two-way firewall and web protection','McAfee WebAdvisor blocks dangerous sites','Secure VPN included for private browsing','Identity theft protection on select plans'] },
{ re: /mcafee internet security/i, pitch: 'McAfee Internet Security protects your PCs with antivirus, firewall, and anti-phishing tools.', features: ['Real-time antivirus protection','Firewall and two-way network monitoring','WebAdvisor warns about unsafe links and downloads','Anti-spyware and anti-phishing filters'] },
{ re: /mcafee antivirus/i, pitch: 'McAfee AntiVirus provides essential real-time malware protection for your PC.', features: ['Real-time antivirus scanning','Detects viruses, trojans, and spyware','Lightweight protection that stays out of your way','Quick and full system scans'] },
{ re: /mcafee mobile/i, pitch: 'McAfee Mobile Security protects your Android or iOS device from malware, phishing, and theft.', features: ['Malware and spyware scanner for mobile','Anti-phishing protection','Wi-Fi security scanner finds risky networks','Remote locate, lock, and wipe for lost devices'] },

// ===== Microsoft =====
{ re: /office home & business/i, term: 'Perpetual license', pitch: 'Microsoft Office Home & Business 2024 includes Word, Excel, PowerPoint, Outlook, and OneNote — one-time purchase, install on one PC or Mac.', features: ['Word, Excel, PowerPoint, Outlook, and OneNote desktop apps','One-time purchase — no subscription required','Install on 1 PC or Mac','Includes 1TB OneDrive cloud storage'] },
{ re: /office home 2024/i, term: 'Perpetual license', pitch: 'Microsoft Office Home 2024 includes Word, Excel, PowerPoint, Outlook, and OneNote for one device — a one-time purchase with no subscription.', features: ['Full desktop Office apps for home use','One-time purchase — yours forever','Install on 1 device (PC or Mac)','1TB OneDrive cloud storage included'] },
{ re: /windows 11 home/i, term: 'Perpetual license', pitch: 'Microsoft Windows 11 Home is the latest Windows operating system for everyday computing, browsing, and entertainment.', features: ['Latest Windows 11 Home operating system','Direct download and activation key','Designed for home PCs and laptops','Regular security updates from Microsoft'] },
{ re: /windows 11 professional/i, term: 'Perpetual license', pitch: 'Microsoft Windows 11 Professional adds business features like BitLocker, Remote Desktop, and domain join on top of Windows 11 Home.', features: ['Windows 11 Pro for business and power users','BitLocker device encryption','Remote Desktop and domain join support','Latest Windows security and feature updates'] },

// ===== Norton =====
{ re: /norton 360 deluxe.*lifelock/i, pitch: 'Norton 360 Deluxe with LifeLock Select combines award-winning device security with identity theft protection.', features: ['Norton 360 Deluxe security suite included','LifeLock Select identity theft monitoring','Credit and SSN alerts for up to 2 adults','Secure VPN, password manager, and cloud backup'] },
{ re: /norton 360 deluxe/i, pitch: 'Norton 360 Deluxe is Norton\u2019s premium home security suite with antivirus, VPN, password manager, and cloud backup.', features: ['Award-winning antivirus and malware protection','Norton Secure VPN included','Password Manager generates and stores passwords','50 GB cloud backup for your files','Dark Web Monitoring alerts you to leaked data','PC SafeCam blocks unauthorized webcam access'] },
{ re: /norton 360 premium/i, pitch: 'Norton 360 Premium protects up to 10 devices with antivirus, VPN, password manager, and 75 GB cloud backup.', features: ['Premium protection for up to 10 devices','Norton Secure VPN included','75 GB cloud backup','Password Manager and Dark Web Monitoring','PC SafeCam webcam protection'] },
{ re: /norton 360 standard/i, pitch: 'Norton 360 Standard protects one device with Norton\u2019s award-winning antivirus plus a secure VPN.', features: ['Real-time antivirus and anti-malware protection','Norton Secure VPN for private browsing','Smart Firewall blocks network threats','Ransomware protection and recovery'] },
{ re: /norton secure vpn/i, pitch: 'Norton Secure VPN encrypts your connection for private browsing on public Wi-Fi and anywhere else.', features: ['Bank-grade encryption on any network','Global server network for fast speeds','No-logs policy protects your privacy','Works on all licensed devices simultaneously'] },
{ re: /norton small business/i, pitch: 'Norton Small Business Premium brings enterprise-grade endpoint security to small businesses.', features: ['Centralized protection for up to 10 devices','Email and web threat protection','Patch management keeps software updated','Lightweight agent for work PCs'] },
{ re: /norton utilities/i, pitch: 'Norton Utilities Ultimate cleans, tunes, and speeds up your PC with an easy one-click dashboard.', features: ['PC Cleanup removes junk and optimizes performance','Driver updates keep hardware current','Disk optimization and registry cleaning','Startup manager speeds up boot times'] },

// ===== Panda =====
{ re: /panda dome complete/i, pitch: 'Panda Dome Complete is Panda Security\u2019s premium suite with antivirus, VPN, parental controls, and a password manager.', features: ['Cloud-based antivirus with behavioral detection','VPN for private browsing on all devices','Parental controls for child-safe browsing','Password Manager included','Works on Windows, Mac, Android, and iOS'] },
{ re: /panda dome advanced/i, pitch: 'Panda Dome Advanced adds a VPN, anti-theft tools, and premium support on top of Panda\u2019s cloud antivirus.', features: ['Cloud antivirus with real-time protection','VPN for secure browsing anywhere','Anti-theft locate, lock, and wipe','Premium customer support included'] },
{ re: /panda dome essential/i, pitch: 'Panda Dome Essential delivers Panda Security\u2019s lightweight cloud antivirus protection for your devices.', features: ['Cloud-based antivirus scanning','Real-time malware protection','Lightweight agent with minimal impact','Works across Windows, Mac, Android, and iOS'] },

// ===== iolo / System Mechanic =====
{ re: /system mechanic ultimate defense/i, pitch: 'System Mechanic Ultimate Defense combines iolo\u2019s PC optimization suite with premium antivirus protection.', features: ['System Mechanic optimization tools for a faster PC','AntiVirus and AntiSpyware real-time protection','System Shield blocks malicious downloads','Driver updates and registry cleaning included'] },
{ re: /system mechanic pro/i, pitch: 'iolo System Mechanic Pro cleans, optimizes, and repairs your PC to restore speed and stability.', features: ['Deep registry and junk file cleaning','Driver updates for hardware compatibility','Startup and process management','Security and privacy tools included'] },
{ re: /system mechanic(?! ultimate)/i, pitch: 'iolo System Mechanic finds and fixes the issues slowing down your PC — junk files, registry errors, and bloatware.', features: ['One-click PC optimization and cleanup','Registry repair and maintenance','Bloatware and startup program removal','Privacy and security scanning tools'] },
{ re: /system shield/i, pitch: 'iolo System Shield provides real-time anti-malware protection against viruses, spyware, and trojans.', features: ['Real-time anti-malware protection','Blocks malicious downloads and websites','Anti-spyware and anti-trojan defense','Works alongside System Mechanic tools'] },

// ===== Trend Micro =====
{ re: /trend micro maximum security/i, pitch: 'Trend Micro Maximum Security is Trend Micro\u2019s flagship suite with antivirus, privacy tools, and payment protection.', features: ['Award-winning antivirus and anti-malware engine','Pay Guard protects online transactions','Trend Micro VPN for private browsing','Social Media Privacy Protection scans privacy settings','Password Manager and anti-theft tools included'] },
{ re: /trend micro internet security/i, pitch: 'Trend Micro Internet Security protects your PCs with antivirus, firewall, and anti-phishing tools.', features: ['Real-time antivirus and anti-malware protection','Advanced firewall for network security','Web reputation filters block phishing sites','Privacy protection for social media accounts'] },
{ re: /trend micro antivirus/i, pitch: 'Trend Micro Antivirus+ provides essential real-time malware protection for Windows PCs.', features: ['Real-time antivirus and anti-malware scanning','Detects viruses, trojans, and spyware','Browser protection against malicious sites','Lightweight protection for everyday use'] },

// ===== TrustPort =====
{ re: /trustport/i, pitch: 'TrustPort Internet Security Sphere is TrustPort\u2019s all-in-one security suite with antivirus, VPN, and privacy tools.', features: ['Multi-layered antivirus protection','TrustPort VPN for private browsing','Ad and tracker blocking','Password and data protection tools'] },

// ===== VIPRE =====
{ re: /vipre/i, pitch: 'VIPRE Advanced Security delivers advanced malware protection with a focus on catching threats other products miss.', features: ['Advanced heuristic malware detection','Real-time protection against viruses and spyware','Low system impact design','Cleans existing infections other tools leave behind'] },

// ===== Watchdog =====
{ re: /watchdog anti-malware/i, pitch: 'Watchdog Anti-Malware focuses on detecting and removing malware, spyware, and trojans that traditional antivirus misses.', features: ['Deep malware scanning and removal','Real-time anti-malware protection','Detects rootkits and trojans','Lightweight and easy to use'] },
{ re: /watchdog anti-virus/i, pitch: 'Watchdog Anti-Virus provides essential real-time antivirus protection against common threats.', features: ['Real-time virus and malware protection','On-demand system scanning','Detects trojans, worms, and spyware','Simple interface for everyday protection'] },

// ===== Webroot =====
{ re: /webroot premium/i, pitch: 'Webroot Premium with Allstate Identity Protection combines lightning-fast cloud antivirus with identity monitoring.', features: ['Cloud-based antivirus — scans in seconds, not hours','Identity protection powered by Allstate','Real-time threat blocking','Works on Windows, Mac, Android, and iOS','Minimal system impact by design'] },
{ re: /webroot secureanywhere internet security complete/i, pitch: 'Webroot SecureAnywhere Internet Security Complete adds VPN, password manager, and security tools to Webroot\u2019s cloud antivirus.', features: ['Cloud antivirus with instant scans','Secure VPN included','Password Manager for secure logins','Works across all your devices'] },
{ re: /webroot secureanywhere internet security plus/i, pitch: 'Webroot SecureAnywhere Internet Security Plus bundles Webroot antivirus with a secure VPN and password manager.', features: ['Fast cloud-based antivirus protection','Secure VPN for private browsing','Password Manager included','Cross-platform protection'] },
{ re: /webroot secureanywhere antivirus/i, pitch: 'Webroot SecureAnywhere Antivirus delivers cloud-based protection that stops threats in real time with minimal system impact.', features: ['Cloud scanning — protection updates instantly','Real-time threat detection and blocking','Lightweight agent, fast scans','Protects Windows, Mac, Android, and iOS'] },
];

// fallback for unmatched products
function fallback(name, a) {
  const brand = name.split(/\s+/).slice(0, 2).join(' ');
  return {
    pitch: `${name.replace(/\s*\(Digital License\)\s*/i, '')} is a ${a.duration || '1-year'} digital license from ${brand} for ${a.devices || 'your device'}, delivered by email with activation instructions.`,
    features: [
      'Digital license key delivered by email after payment',
      'Step-by-step activation instructions included',
      'One-time purchase — no subscription required',
      'Secure PayPal checkout with instant delivery',
    ],
    delivery: null,
  };
}

// ---------- generate ----------
const files = fs.readdirSync(DIR).filter(f => f.endsWith('.json'));
let updated = 0, unmatched = [];

for (const f of files) {
  const p = path.join(DIR, f);
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  const a = parseAttrs(j.name);
  const fam = F.find(x => x.re.test(j.name));
  if (!fam) unmatched.push(j.name);
  const d = fam || fallback(j.name, a);

  const durTxt = a.duration ? a.duration.replace('-', ' ') : '1 Year';
  const devTxt = a.devices || '1 Device';
  const platTxt = a.platform;
  const termTxt = d.term || durTxt;

  // clean display name without (Digital License)
  const clean = j.name.replace(/\s*\(Digital License\)\s*/i, '').trim();

  const short =
    `<p><strong>${clean}</strong> — ${d.pitch}</p>\n` +
    `<p>${termTxt.startsWith('Perpetual') ? termTxt : 'Digital license for ' + termTxt} covering ${devTxt}${platTxt ? ` (${platTxt})` : ''}. License key and activation instructions are emailed within ~15 minutes of payment — one-time purchase for customers in the USA and Canada.</p>`;

  const long =
    `<h2>${clean}</h2>\n` +
    `<p>${d.pitch}</p>\n` +
    `<h3>Key features</h3>\n<ul>\n${d.features.map(x => `  <li>${x}</li>`).join('\n')}\n</ul>\n` +
    `<h3>License &amp; delivery</h3>\n<ul>\n` +
    `  <li><strong>License term:</strong> ${termTxt}</li>\n` +
    `  <li><strong>Coverage:</strong> ${devTxt}${platTxt ? ` (${platTxt})` : ''}</li>\n` +
    (d.delivery ? `  <li><strong>Delivery:</strong> ${d.delivery}</li>\n` : `  <li><strong>Delivery:</strong> Digital license key by email, ~15 minutes after payment</li>\n`) +
    `  <li><strong>Payment:</strong> Secure PayPal checkout</li>\n` +
    `  <li><strong>Region:</strong> USA &amp; Canada</li>\n` +
    `</ul>`;

  j.shortDescription = short;
  j.description = long;
  fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
  updated++;
}

console.log('updated:', updated);
console.log('unmatched:', unmatched.length);
unmatched.forEach(n => console.log('  -', n));
