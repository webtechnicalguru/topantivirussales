// Hand-polished content batch 11 (May 10-20, 2027 articles).
import fs from 'node:fs';
const fp = 'src/data/guides.json';
const guides = JSON.parse(fs.readFileSync(fp, 'utf8'));
const C = {}; const P = {};

C['malwarebytes-free-vs-premium'] = `<p>Malwarebytes is unique — it offers both a free on-demand scanner and a premium real-time protection subscription. Understanding the difference helps you decide which version you need.</p>
<p>This guide compares Malwarebytes Free vs Premium and explains when each makes sense.</p>

<h2>What Malwarebytes Free Does</h2>
<p>Malwarebytes Free is an on-demand scanner — you run it manually to check for malware. It does NOT provide real-time protection; it only scans when you tell it to. It excels at:</p>
<ul>
<li><strong>Second-opinion scans</strong> — catches malware other antivirus misses</li>
<li><strong>Adware and PUP removal</strong> — best-in-class at removing annoying software</li>
<li><strong>Ransomware detection</strong> — identifies ransomware during scans</li>
<li><strong>Free forever</strong> — no cost, no subscription required</li>
</ul>

<h2>What Malwarebytes Premium Adds</h2>
<p>Malwarebytes Premium adds real-time protection — it actively blocks malware as you browse, download and use your computer. It includes:</p>
<ul>
<li><strong>Real-time protection</strong> — blocks threats as they happen, not just during scans</li>
<li><strong>Ransomware protection</strong> — behavioral detection blocks encryption attempts</li>
<li><strong>Web protection</strong> — blocks malicious websites and phishing</li>
<li><strong>Exploit protection</strong> — shields against browser and app exploits</li>
<li><strong>Scheduled scans</strong> — automatic background scanning</li>
</ul>

<h2>Feature Comparison</h2>
<table>
<thead><tr><th></th><th>Malwarebytes Free</th><th>Malwarebytes Premium</th></tr></thead>
<tbody>
<tr><td><strong>Price</strong></td><td>Free</td><td>$55.54/year</td></tr>
<tr><td><strong>Real-time protection</strong></td><td>No — on-demand only</td><td>Yes</td></tr>
<tr><td><strong>Ransomware protection</strong></td><td>Detection only</td><td>Real-time blocking</td></tr>
<tr><td><strong>Web protection</strong></td><td>No</td><td>Yes</td></tr>
<tr><td><strong>Scheduled scans</strong></td><td>No</td><td>Yes</td></tr>
<tr><td><strong>Best for</strong></td><td>Second-opinion scans</td><td>Primary protection</td></tr>
</tbody>
</table>

<h2>When Free Is Enough</h2>
<p>Malwarebytes Free makes sense if:</p>
<ul>
<li>You already have another antivirus providing real-time protection</li>
<li>You want a second-opinion scanner for periodic checks</li>
<li>You need to remove adware or PUPs that other tools miss</li>
<li>You are on a tight budget and accept manual scanning</li>
</ul>

<h2>When You Need Premium</h2>
<p>Malwarebytes Premium is necessary if:</p>
<ul>
<li>It is your only antivirus — you need real-time protection</li>
<li>You want ransomware blocking, not just detection</li>
<li>You need web protection against phishing and malicious sites</li>
<li>You want scheduled automatic scans</li>
</ul>

<h2>The Smart Setup: Free + Defender</h2>
<p>The most cost-effective approach: keep Windows Defender enabled for real-time protection and use Malwarebytes Free for periodic second-opinion scans. This gives you two engines checking for threats at zero cost.</p>
<p>Malwarebytes is designed to work alongside Defender without conflicts — they complement each other rather than compete.</p>

<h2>Premium Pricing</h2>
<ul>
<li><strong>1 device:</strong> $55.54/year</li>
<li><strong>3 devices:</strong> $69.99/year</li>
<li><strong>10 devices:</strong> $123.30/year</li>
</ul>
<p>Premium also includes a Privacy VPN option in the bundle ($91.98 for 2 devices) — VPN + anti-malware in one subscription.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is Malwarebytes Free safe to use?</h3>
<p>Yes — it is a legitimate scanner. It just lacks real-time protection, so you must run it manually.</p>
<h3>Can I use Malwarebytes Free with Windows Defender?</h3>
<p>Yes — they are designed to work together. Defender provides real-time protection; Malwarebytes Free adds second-opinion scans.</p>
<h3>Is Malwarebytes Premium worth it?</h3>
<p>If it is your only antivirus, yes — you need real-time protection. If you have Defender, Free is sufficient.</p>
<h3>What is the difference between detection and protection?</h3>
<p>Detection finds malware during scans; protection blocks it in real-time before it can execute.</p>`;
P['malwarebytes-free-vs-premium'] = ['malwarebytes-premium-standard-1-year-1-device', 'malwarebytes-premium-standard-1-year-3-device', 'malwarebytes-premium-privacy-vpn-bundle-1-year-2-device'];

C['how-to-choose-right-antivirus-tier'] = `<p>Antivirus products come in tiers — basic, standard, premium, family, business. Choosing the right tier prevents overpaying for features you do not need or underpaying for protection you do need.</p>
<p>This guide helps you pick the correct tier for your situation.</p>

<h2>The Antivirus Tier Ladder</h2>
<table>
<thead><tr><th>Tier</th><th>Typical Price</th><th>Includes</th><th>Best For</th></tr></thead>
<tbody>
<tr><td><strong>Basic/Antivirus</strong></td><td>$30–50</td><td>Antivirus only</td><td>Single user, tight budget</td></tr>
<tr><td><strong>Standard/Internet Security</strong></td><td>$50–80</td><td>Antivirus + web protection + firewall</td><td>Most home users</td></tr>
<tr><td><strong>Premium/Total Security</strong></td><td>$80–120</td><td>Everything + VPN + password manager + parental controls</td><td>Families, privacy-conscious</td></tr>
<tr><td><strong>Family</strong></td><td>$80–150</td><td>Premium features + per-child controls</td><td>Households with kids</td></tr>
<tr><td><strong>Business</strong></td><td>$200+</td><td>Central management, endpoint protection</td><td>Small businesses</td></tr>
</tbody>
</table>

<h2>Questions to Ask Before Choosing</h2>
<ol>
<li><strong>How many devices?</strong> — 1 device needs basic; 3+ devices need multi-device tier</li>
<li><strong>Do you need a VPN?</strong> — if yes, choose a suite that includes one or buy separately</li>
<li><strong>Do you have kids?</strong> — parental controls require premium or family tier</li>
<li><strong>Do you handle sensitive data?</strong> — banking, work, client info needs premium protection</li>
<li><strong>What is your budget?</strong> — basic antivirus is sufficient for most users</li>
</ol>

<h2>Recommended Tier by User Type</h2>
<table>
<thead><tr><th>User Type</th><th>Recommended Tier</th><th>Example Product</th></tr></thead>
<tbody>
<tr><td>Student on a budget</td><td>Basic antivirus</td><td>ESET NOD32 $29.99</td></tr>
<tr><td>Average home user</td><td>Standard internet security</td><td>AVG Internet Security $49.99</td></tr>
<tr><td>Family with kids</td><td>Premium or family suite</td><td>Bitdefender Total Security $79.99</td></tr>
<tr><td>Privacy-conscious user</td><td>VPN + antivirus bundle</td><td>NordVPN + ESET combo</td></tr>
<tr><td>Small business owner</td><td>Business suite</td><td>Bitdefender GravityZone</td></tr>
</tbody>
</table>

<h2>Common Tier Mistakes</h2>
<ul>
<li><strong>Buying premium for one device</strong> — basic antivirus is sufficient for most single users</li>
<li><strong>Skipping VPN</strong> — a VPN is more valuable than most premium suite extras</li>
<li><strong>Buying family tier for no kids</strong> — parental controls are wasted on adults-only households</li>
<li><strong>Underbuying for sensitive work</strong> — business users need business-grade protection</li>
</ul>

<h2>Best Value Picks by Tier</h2>
<ul>
<li><strong>Basic:</strong> ESET NOD32 Antivirus Home — $29.99</li>
<li><strong>Standard:</strong> AVG Internet Security — $49.99</li>
<li><strong>Premium:</strong> Norton 360 Deluxe — $59.99</li>
<li><strong>Family:</strong> Bitdefender Total Security — $79.99</li>
<li><strong>Business:</strong> Bitdefender GravityZone Business Security</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>What tier do most people need?</h3>
<p>Standard internet security — antivirus + web protection + firewall covers most home users' needs.</p>
<h3>Is premium antivirus worth it?</h3>
<p>If you want VPN, password manager and parental controls, yes. If you only need antivirus, basic is sufficient.</p>
<h3>What is the cheapest adequate protection?</h3>
<p>ESET NOD32 at $29.99 — top-tier detection at the lowest price.</p>
<h3>Can I upgrade later?</h3>
<p>Yes — most vendors let you upgrade from basic to premium mid-subscription.</p>`;
P['how-to-choose-right-antivirus-tier'] = ['eset-nod32-antivirus-home-1-year-1-device', 'avg-internet-security-1-year-1-pc', 'bitdefender-total-security-1-year-5-device', 'norton-360-deluxe-2026-1-year-5-device'];

C['antivirus-for-online-shopping-safety'] = `<p>Online shopping exposes you to credit card theft, phishing, fake stores and malicious downloads. The right antivirus protects your financial transactions and personal data during every purchase.</p>
<p>This guide covers the best security for online shoppers.</p>

<h2>Shopping-Specific Threats</h2>
<ul>
<li><strong>Fake stores</strong> — scam websites selling nonexistent products</li>
<li><strong>Phishing</strong> — fake order confirmations and delivery notices</li>
<li><strong>Card skimming</strong> — malware that steals payment info</li>
<li><strong>Malicious downloads</strong> — fake "receipts" or "invoices" that install malware</li>
<li><strong>Public Wi-Fi interception</strong> — unencrypted networks expose payment data</li>
</ul>

<h2>What Online Shoppers Need</h2>
<ul>
<li><strong>Web protection</strong> — blocks phishing sites and fake stores</li>
<li><strong>Safe payment</strong> — encrypted connections for transactions</li>
<li><strong>Anti-malware</strong> — protects against card skimmers and trojans</li>
<li><strong>VPN for public Wi-Fi</strong> — encrypts payment data on café and store networks</li>
<li><strong>Identity protection</strong> — monitors for stolen personal info</li>
</ul>

<h2>Our Top 5 Picks for Online Shoppers</h2>

<h3>1. Norton 360 Deluxe — $59.99 (Best Complete Protection)</h3>
<p>Norton 360 Deluxe includes antivirus, Secure VPN, password manager, cloud backup and identity protection — everything a shopper needs. The secure VPN encrypts transactions on public Wi-Fi, and the password manager protects account credentials.</p>
<p><strong>Best for:</strong> frequent online shoppers who want complete protection.</p>
<p><strong>Price:</strong> $59.99/year for 5 devices.</p>

<h3>2. Bitdefender Total Security — $79.99 (Best Detection)</h3>
<p>Bitdefender Total Security has the strongest malware detection — it blocks card skimmers, banking trojans and phishing attempts better than any competitor. It includes Safepay for secure online transactions.</p>
<p><strong>Best for:</strong> shoppers who want maximum malware protection.</p>
<p><strong>Price:</strong> $79.99/year for 5 devices.</p>

<h3>3. ESET NOD32 Antivirus Home — $29.99 (Best Value)</h3>
<p>ESET NOD32 provides top-tier detection at the lowest price — it blocks malware and phishing effectively. Pair it with a VPN for complete shopping protection.</p>
<p><strong>Best for:</strong> budget-conscious shoppers who want solid protection.</p>
<p><strong>Price:</strong> $29.99/year for 1 device.</p>

<h3>4. NordVPN — $80.29 (Best Privacy)</h3>
<p>A VPN is essential for online shopping on public Wi-Fi — it encrypts your payment data and hides your activity. NordVPN covers 6 devices and offers the best privacy protection.</p>
<p><strong>Best for:</strong> shoppers who use public Wi-Fi or want privacy.</p>
<p><strong>Price:</strong> $80.29/year for 6 devices.</p>

<h3>5. LifeLock Ultimate Plus by Norton — $309.85 (Best Identity Protection)</h3>
<p>LifeLock Ultimate Plus monitors your identity for theft — it alerts you to suspicious credit inquiries, account openings and data breaches. Combined with Norton 360, it offers complete financial protection.</p>
<p><strong>Best for:</strong> high-value shoppers who want identity monitoring.</p>
<p><strong>Price:</strong> $309.85/year for 1 adult.</p>

<h2>Comparison Table</h2>
<table>
<thead><tr><th></th><th>Norton 360 Deluxe</th><th>Bitdefender Total Security</th><th>ESET NOD32</th><th>NordVPN</th><th>LifeLock Ultimate Plus</th></tr></thead>
<tbody>
<tr><td><strong>Price</strong></td><td>$59.99</td><td>$79.99</td><td>$29.99</td><td>$80.29</td><td>$309.85</td></tr>
<tr><td><strong>Web protection</strong></td><td>Yes</td><td>Yes — best</td><td>Yes</td><td>No</td><td>Yes</td></tr>
<tr><td><strong>VPN included</strong></td><td>Yes</td><td>No</td><td>No</td><td>Yes — core</td><td>Yes</td><td></tr>
<tr><td><strong>Password manager</strong></td><td>Yes</td><td>No</td><td>No</td><td>No</td><td>Yes</td></tr>
<tr><td><strong>Identity protection</strong></td><td>Basic</td><td>No</td><td>No</td><td>No</td><td>Yes — comprehensive</td></tr>
<tr><td><strong>Best for</strong></td><td>Best complete</td><td>Best detection</td><td>Best value</td><td>Best privacy</td><td>Best identity</td></tr>
</tbody>
</table>

<h2>Online Shopping Safety Tips</h2>
<ul>
<li><strong>Shop only on HTTPS sites</strong> — look for the padlock icon</li>
<li><strong>Use a credit card, not debit</strong> — credit cards have better fraud protection</li>
<li><strong>Enable 2FA on shopping accounts</strong> — prevents account takeover</li>
<li><strong>Use unique passwords</strong> — a password manager helps</li>
<li><strong>Be skeptical of deals that seem too good</strong> — fake stores use deep discounts to lure buyers</li>
<li><strong>Check the URL carefully</strong> — typosquatting domains mimic real stores</li>
<li><strong>Use a VPN on public Wi-Fi</strong> — encrypts payment data</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Do I need antivirus for online shopping?</h3>
<p>Yes — antivirus blocks phishing sites, card skimmers and malicious downloads that target shoppers.</p>
<h3>Is a VPN necessary for online shopping?</h3>
<p>Recommended — a VPN encrypts your traffic on public Wi-Fi and adds privacy. Not strictly necessary on secured home networks.</p>
<h3>What is the best antivirus for online shopping?</h3>
<p>Norton 360 Deluxe for complete protection; Bitdefender Total Security for best detection.</p>
<h3>How do I know if a store is fake?</h3>
<p>Check the URL, look for HTTPS, verify contact info and search for reviews — fake stores often have typosquatting domains and no real company info.</p>`;
P['antivirus-for-online-shopping-safety'] = ['norton-360-deluxe-2026-1-year-5-device', 'bitdefender-total-security-1-year-5-device', 'eset-nod32-antivirus-home-1-year-1-device', 'nordvpn-standard-1-year-6-devices', 'lifelock-ultimate-plus-by-norton-1-year-1-adult'];

C['what-happens-when-license-expires'] = `<p>When your antivirus license expires, protection does not stop immediately — but it will eventually lapse, leaving you vulnerable. Understanding the timeline helps you renew before a gap.</p>
<p>This guide explains exactly what happens at each stage after expiry.</p>

<h2>The Expiry Timeline</h2>
<table>
<thead><tr><th>Time After Expiry</th><th>What Happens</th><th>Risk Level</th></tr></thead>
<tbody>
<tr><td>Day 0–30</td><td>Grace period — warnings appear, protection may still work</td><td>Low — still protected</td></tr>
<tr><td>Day 30–60</td><td>Real-time protection stops; manual scans may still work</td><td>Medium — vulnerable to new threats</td></tr>
<tr><td>Day 60+</td><td>Software reverts to free tier or stops functioning</td><td>High — completely unprotected</td></tr>
<tr><td>Day 90+</td><td>Virus definitions stop updating entirely</td><td>Critical — cannot detect new malware</td></tr>
</tbody>
</table>

<h2>What You Lose When Protection Stops</h2>
<ul>
<li><strong>Real-time scanning</strong> — malware can execute without detection</li>
<li><strong>Virus definition updates</strong> — cannot detect new threats released after expiry</li>
<li><strong>Web protection</strong> — phishing sites and malicious downloads are not blocked</li>
<li><strong>Ransomware protection</strong> — behavioral engines stop working</li>
<li><strong>Firewall</strong> — network monitoring stops</li>
<li><strong>Password manager</strong> — if bundled, it may stop syncing</li>
<li><strong>VPN</strong> — if bundled, encryption stops</li>
</ul>

<h2>The Hidden Cost of a Protection Gap</h2>
<p>Every day without protection is a risk — malware does not wait for you to renew. A single ransomware attack during a protection gap can cost thousands in lost data, or a phishing attack can compromise your bank account. The cost of renewed antivirus is trivial compared to the cost of one successful attack.</p>

<h2>What to Do When Your License Expires</h2>
<ol>
<li><strong>Renew immediately</strong> — every day unprotected increases risk</li>
<li><strong>Buy from authorized resellers</strong> — get genuine keys at 30–60% off retail</li>
<li><strong>Consider switching</strong> — expiry is a chance to switch to a better product</li>
<li><strong>Set a renewal reminder</strong> — 30 days before expiry next time</li>
</ol>

<h2>Best Renewal Options</h2>
<ul>
<li><strong>ESET NOD32 ($29.99)</strong> — cheapest top-tier option if switching</li>
<li><strong>McAfee Antivirus ($39.99)</strong> — budget-friendly renewal</li>
<li><strong>Bitdefender Antivirus Plus ($47.37)</strong> — premium protection at fair price</li>
<li><strong>AVG Internet Security ($49.99)</strong> — multi-device coverage</li>
</ul>

<h2>Prevention: Never Let It Expire Again</h2>
<ul>
<li><strong>Enable auto-renewal</strong> — most vendors offer automatic renewal</li>
<li><strong>Set calendar reminders</strong> — 30 days before expiry</li>
<li><strong>Buy multi-year licenses</strong> — 2–3 year terms cost less per year and reduce renewal hassle</li>
<li><strong>Keep receipts and license keys</strong> — you need them to reactivate</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Does protection stop immediately when license expires?</h3>
<p>No — most vendors offer a 30-day grace period, then protection stops entirely.</p>
<h3>Can I still use my PC without antivirus?</h3>
<p>Yes, but you are completely unprotected — every download, email and website visit is a risk.</p>
<h3>Does Windows Defender protect me if my antivirus expires?</h3>
<p>Defender provides basic protection — better than nothing but lacks dedicated ransomware protection.</p>
<h3>How long should I renew for?</h3>
<p>1-year for flexibility, 2–3 years for better per-year pricing. Multi-year is cheaper but ties you to one product.</p>`;
P['what-happens-when-license-expires'] = ['eset-nod32-antivirus-home-1-year-1-device', 'mcafee-antivirus-1-year-1-pc', 'bitdefender-antivirus-plus-multiplatform-1-year-1-device', 'avg-internet-security-1-year-1-pc'];

let updated = 0;
for (const [slug, content] of Object.entries(C)) {
  const g = guides.find(x => x.slug === slug);
  if (!g) { console.log('MISSING:', slug); continue; }
  g.content = content;
  if (P[slug]) g.products = P[slug];
  updated++;
}
fs.writeFileSync(fp, JSON.stringify(guides, null, 1) + '\n');
console.log(`polished ${updated} articles`);
