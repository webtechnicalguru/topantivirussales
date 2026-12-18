// Hand-polished content batch 13 (Jun 7-17, 2027 buying guides).
import fs from 'node:fs';
const fp = 'src/data/guides.json';
const guides = JSON.parse(fs.readFileSync(fp, 'utf8'));
const C = {}; const P = {};

C['how-much-to-spend-on-antivirus'] = `<p>Antivirus pricing ranges from free to $300+/year — but the relationship between price and protection is not linear. This guide helps you determine the right budget for your needs.</p>
<p>This guide breaks down what you should spend on antivirus based on your situation.</p>

<h2>The Price Tiers Explained</h2>
<table>
<thead><tr><th>Price Range</th><th>What You Get</th><th>Who It's For</th></tr></thead>
<tbody>
<tr><td>Free ($0)</td><td>Windows Defender, Avast Free, Malwarebytes Free</td><td>Budget users, light browsing</td></tr>
<tr><td>$30–50/year</td><td>ESET NOD32, McAfee Antivirus, Bitdefender AV Plus</td><td>Most home users — best value</td></tr>
<tr><td>$50–80/year</td><td>AVG Internet Security, Norton 360 Standard, Avast Premium</td><td>Families, multi-device, VPN needed</td></tr>
<tr><td>$80–150/year</td><td>Bitdefender Total Security, Norton 360 Deluxe, NordVPN</td><td>Premium protection, complete suites</td></tr>
<tr><td>$150+/year</td><td>Norton 360 Platinum, LifeLock, business suites</td><td>Identity protection, large households</td></tr>
</tbody>
</table>

<h2>How Much Should You Spend?</h2>
<p>The honest answer: <strong>$30–50/year for most users</strong>. ESET NOD32 at $29.99 or McAfee Antivirus at $39.99 provides top-tier protection that rivals $100+ products. The extra money buys convenience features (VPN, password manager) not better core protection.</p>

<h2>What Each Budget Level Gets You</h2>
<h3>$0 — Free Options</h3>
<ul>
<li>Windows Defender — adequate for light users</li>
<li>Malwarebytes Free — second-opinion scans</li>
<li>Avast Free — real-time protection with ads</li>
</ul>
<p><strong>Limitations:</strong> no VPN, no password manager, limited ransomware protection.</p>

<h3>$30–50 — Best Value Zone</h3>
<ul>
<li>ESET NOD32 $29.99 — cheapest top-tier antivirus</li>
<li>McAfee Antivirus $39.99 — budget-friendly</li>
<li>Bitdefender AV Plus $47.37 — premium features</li>
<li>AVG Internet Security $49.99 — multi-device coverage</li>
</ul>
<p><strong>This is where most users should spend</strong> — excellent protection at reasonable cost.</p>

<h3>$50–80 — Suite Zone</h3>
<ul>
<li>Avast Premium Security $55.99 — antivirus + VPN + password manager</li>
<li>Norton 360 Standard $49.99 — antivirus + VPN + backup</li>
<li>Norton 360 Deluxe $59.99 — complete suite for 5 devices</li>
<li>NordVPN $80.29 — VPN-only for privacy</li>
</ul>
<p><strong>Worth it if</strong> you want bundled extras and would buy them separately anyway.</p>

<h3>$80–150 — Premium Zone</h3>
<ul>
<li>Bitdefender Total Security $79.99 — best protection + parental controls</li>
<li>NordVPN Plus $90.45 — VPN + password manager + threat protection</li>
<li>Malwarebytes Premium $55.54 — specialist anti-malware</li>
</ul>
<p><strong>Worth it for</strong> families, privacy-conscious users and those wanting maximum features.</p>

<h2>Budget Recommendations by User Type</h2>
<table>
<thead><tr><th>User Type</th><th>Recommended Spend</th><th>Product</th></tr></thead>
<tbody>
<tr><td>Student</td><td>$30–40</td><td>ESET NOD32 $29.99</td></tr>
<tr><td>Average home user</td><td>$30–50</td><td>ESET NOD32 or McAfee $39.99</td></tr>
<tr><td>Family with kids</td><td>$60–80</td><td>Bitdefender Total Security $79.99</td></tr>
<tr><td>Privacy-conscious</td><td>$80–100</td><td>NordVPN $80.29</td></tr>
<tr><td>Small business</td><td>$150+</td><td>Business suite</td></tr>
</tbody>
</table>

<h2>The $30 Antivirus Is Better Than $100 Antivirus</h2>
<p>ESET NOD32 at $29.99 has detection rates within 1–2% of $100+ products — the difference is features, not protection. Paying more buys VPN, password managers and parental controls — useful extras, but not better core antivirus.</p>

<h2>Frequently Asked Questions</h2>
<h3>How much should I spend on antivirus?</h3>
<p>$30–50/year for most users — ESET NOD32 or McAfee Antivirus provides excellent protection at the best price.</p>
<h3>Is expensive antivirus better?</h3>
<p>Not necessarily — expensive products add features (VPN, backup, password manager) but core detection is similar across price tiers.</p>
<h3>Is free antivirus safe?</h3>
<p>Windows Defender and Avast Free are safe — they provide adequate protection for light users.</p>
<h3>What is the best value antivirus?</h3>
<p>ESET NOD32 at $29.99 — top-tier detection at the lowest price from a premium vendor.</p>`;
P['how-much-to-spend-on-antivirus'] = ['eset-nod32-antivirus-home-1-year-1-device', 'mcafee-antivirus-1-year-1-pc', 'bitdefender-antivirus-plus-multiplatform-1-year-1-device', 'bitdefender-total-security-1-year-5-device'];

C['best-time-to-buy-antivirus-license'] = `<p>Antivirus pricing fluctuates throughout the year — knowing when to buy can save you 30–50% on multi-year licenses. This guide covers the best times to purchase.</p>
<p>This guide identifies the best times to buy antivirus and VPN licenses.</p>

<h2>Annual Sale Calendar</h2>
<table>
<thead><tr><th>Period</th><th>Typical Discount</th><th>Best For</th></tr></thead>
<tbody>
<tr><td>Black Friday / Cyber Monday</td><td>40–50% off</td><td>Best deals of the year — deepest discounts</td></tr>
<tr><td>Back-to-school (July–Aug)</td><td>30–40% off</td><td>Students, families</td></tr>
<tr><td>New Year sales</td><td>20–30% off</td><td>January promotions</td></tr>
<tr><td>Spring sales</td><td>15–25% off</td><td>March–May promotions</td></tr>
<tr><td>Random sales</td><td>15–30% off</td><td>Authorized resellers run sales year-round</td></tr>
</tbody>
</table>

<h2>Black Friday / Cyber Monday — The Deepest Discounts</h2>
<p>Black Friday (late November) and Cyber Monday (following Monday) offer the deepest antivirus discounts of the year — 40–50% off retail on multi-year licenses. If you can wait, this is the best time to buy.</p>
<p><strong>What to buy:</strong> 2–3 year licenses for maximum savings — a 3-year ESET license at 50% off costs less than a 1-year license at full price.</p>

<h2>Back-to-School Season — July to August</h2>
<p>July and August bring back-to-school promotions — antivirus and security software often discounted 30–40%. This is the second-best time to buy, especially for families needing multiple device coverage.</p>

<h2>New Year Sales — January</h2>
<p>January brings New Year promotions — vendors clear inventory with 20–30% discounts. It is a good time to buy if you missed Black Friday.</p>

<h2>The Best Time to Buy Multi-Year Licenses</h2>
<p>Multi-year licenses (2–3 years) offer the best per-year pricing — but only if you are confident in the product. A 3-year license at 50% off costs less per year than a 1-year license at full price.</p>
<p><strong>Recommended strategy:</strong></p>
<ul>
<li><strong>Wait for Black Friday</strong> — buy 2–3 year licenses at maximum discount</li>
<li><strong>Buy 1-year if unsure</strong> — test the product before committing to multi-year</li>
<li><strong>Renew before expiry</strong> — do not let licenses lapse; protection gaps are risky</li>
</ul>

<h2>Best Products to Buy on Sale</h2>
<table>
<thead><tr><th>Product</th><th>Best Time</th><th>Expected Discount</th></tr></thead>
<tbody>
<tr><td>ESET NOD32 multi-year</td><td>Black Friday</td><td>40–50% off</td></tr>
<tr><td>Norton 360 Deluxe</td><td>Black Friday / Cyber Monday</td><td>40–50% off</td></tr>
<tr><td>Bitdefender Total Security</td><td>Black Friday / Back-to-school</td><td>30–40% off</td></tr>
<tr><td>NordVPN multi-year</td><td>Black Friday</td><td>50–60% off</td></tr>
<tr><td>McAfee Total Protection</td><td>Black Friday / Cyber Monday</td><td>40–50% off</td></tr>
</tbody>
</table>

<h2>What NOT to Do</h2>
<ul>
<li><strong>Do not buy "lifetime" licenses</strong> — they are often scams or unsustainable</li>
<li><strong>Do not wait too long</strong> — if your license expires, you are unprotected; buy before expiry</li>
<li><strong>Do not buy from unknown sellers</strong> — random discount sites often sell fake keys</li>
<li><strong>Do not buy single-device licenses for families</strong> — multi-device is cheaper per device</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>When is the best time to buy antivirus?</h3>
<p>Black Friday / Cyber Monday — the deepest discounts of the year (40–50% off).</p>
<h3>Should I buy a 1-year or 3-year license?</h3>
<p>3-year costs less per year but ties you to one product — 1-year is safer if you might switch.</p>
<h3>Are antivirus sales real?</h3>
<p>Yes — authorized resellers and vendors run genuine sales. Avoid "too good to be true" offers.</p>
<h3>Can I get a discount if I renew early?</h3>
<p>Some vendors offer loyalty discounts — check your account or contact support.</p>`;
P['best-time-to-buy-antivirus-license'] = ['eset-nod32-antivirus-home-1-year-3-device', 'norton-360-deluxe-2026-1-year-5-device', 'bitdefender-total-security-1-year-5-device', 'nordvpn-standard-2-year-6-devices'];

C['genuine-vs-pirated-antivirus-keys'] = `<p>Pirated antivirus keys are everywhere — cheap marketplace listings, "cracked" downloads, key generators. They seem like a bargain but carry severe risks. This guide explains why genuine licenses are the only safe choice.</p>
<p>This guide covers the risks of pirated antivirus and why genuine licenses are worth it.</p>

<h2>What Are Pirated Antivirus Keys?</h2>
<p>Pirated keys come from several sources:</p>
<ul>
<li><strong>Volume license abuse</strong> — keys meant for businesses sold individually</li>
<li><strong>Stolen credit cards</strong> — keys purchased with stolen payment info</li>
<li><strong>Key generators</strong> — software that creates fake license keys</li>
<li><strong>Cracked versions</strong> — modified software that bypasses activation</li>
<li><strong>"Free" downloads</strong> — malware disguised as antivirus</li>
</ul>

<h2>The Real Risks of Pirated Antivirus</h2>
<table>
<thead><tr><th>Risk</th><th>Consequence</th></tr></thead>
<tbody>
<tr><td>Key revocation</td><td>License stops working when vendor detects piracy</td></tr>
<tr><td>No updates</td><td>Cannot detect new threats — protection becomes useless</td></tr>
<tr><td>Malware bundled</td><td>"Antivirus" download contains actual malware</td></tr>
<tr><td>No support</td><td>Cannot get help if something goes wrong</td></tr>
<tr><td>Legal liability</td><td>Copyright infringement — potential fines</td></tr>
<tr><td>No warranty</td><td>If it fails, you have no recourse</td></tr>
<tr><td>Data theft</td><td>Pirated software often steals personal data</td></tr>
</tbody>
</table>

<h2>Why Pirated Keys Fail</h2>
<p>Pirated keys work initially because vendors cannot immediately detect every unauthorized activation. But they fail eventually:</p>
<ul>
<li><strong>Periodic validation</strong> — antivirus phones home to verify licenses; pirated keys get revoked</li>
<li><strong>Update blocking</strong> — vendors block updates for unauthorized licenses</li>
<li><strong>Definition updates stop</strong> — without updates, antivirus cannot detect new malware</li>
<li><strong>Blacklisting</strong> — pirated versions get flagged by other security software</li>
</ul>

<h2>The "Cheap" Myth</h2>
<p>A $5 pirated key seems cheap until:</p>
<ul>
<li>It stops working after 3 months (wasted money)</li>
<li>It fails to detect ransomware (costs thousands in recovery)</li>
<li>It contains malware that steals your data (costs far more than a license)</li>
<li>You need to buy a genuine license anyway (double cost)</li>
</ul>
<p>A genuine $30 license is cheaper than any of these outcomes.</p>

<h2>How to Spot Pirated Keys</h2>
<ul>
<li><strong>Too cheap</strong> — genuine licenses are $30+; $5 keys are almost certainly pirated</li>
<li><strong>Marketplace listings</strong> — eBay, Amazon Marketplace, G2A sell many pirated keys</li>
<li><strong>"Lifetime" deals</strong> — genuine antivirus does not offer lifetime licenses at low prices</li>
<li><strong>No seller verification</strong> — legitimate resellers have verifiable business info</li>
<li><strong>Download from unknown sources</strong> — never download antivirus from unofficial sites</li>
</ul>

<h2>Genuine vs Pirated: The Real Cost</h2>
<table>
<thead><tr><th></th><th>Genuine License</th><th>Pirated Key</th></tr></thead>
<tbody>
<tr><td>Price</td><td>$30–80/year</td><td>$5–20 (but fails eventually)</td></tr>
<tr><td>Updates</td><td>Continuous</td><td>Stops when detected</td></tr>
<tr><td>Support</td><td>Available</td><td>None</td></tr>
<tr><td>Ransomware protection</td><td>Yes</td><td>Unreliable</td></tr>
<tr><td>Risk of malware</td><td>None</td><td>High</td></tr>
<tr><td>Legal</td><td>Licensed</td><td>Copyright infringement</td></tr>
<tr><td>Long-term cost</td><td>Predictable</td><td>Unpredictable — likely higher</td></tr>
</tbody>
</table>

<h2>Where to Buy Genuine Licenses</h2>
<p>Authorized resellers offer genuine licenses at 30–60% off retail — the same protection as buying direct from the vendor at a lower price. Look for resellers with verifiable business information and manufacturer partnerships.</p>
<ul>
<li><strong>ESET NOD32</strong> — $29.99/year from authorized resellers</li>
<li><strong>McAfee Antivirus</strong> — $39.99/year</li>
<li><strong>Bitdefender AV Plus</strong> — $47.37/year</li>
<li><strong>AVG Internet Security</strong> — $49.99/year</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Are cheap antivirus keys on eBay safe?</h3>
<p>Often not — many are volume-licensing keys or stolen. Buy from authorized resellers instead.</p>
<h3>What happens if I use a pirated key?</h3>
<p>The license will eventually be revoked, updates will stop, and you may be vulnerable to malware — including malware bundled with the pirated software itself.</p>
<h3>Is it illegal to use pirated antivirus?</h3>
<p>Yes — copyright infringement. While enforcement is rare for individual users, it is still illegal.</p>
<h3>How much should I pay for genuine antivirus?</h3>
<p>$30–50/year for most users — ESET NOD32 at $29.99 is the best value from a premium vendor.</p>`;
P['genuine-vs-pirated-antivirus-keys'] = ['eset-nod32-antivirus-home-1-year-1-device', 'mcafee-antivirus-1-year-1-pc', 'bitdefender-antivirus-plus-multiplatform-1-year-1-device', 'avg-internet-security-1-year-1-pc'];

C['antivirus-vs-firewall-explained'] = `<p>Antivirus and firewall are often confused — they are different tools that protect against different threats. Understanding the difference helps you know if you need one, both, or neither.</p>
<p>This guide explains antivirus vs firewall and whether you need both.</p>

<h2>What Antivirus Does</h2>
<p>Antivirus protects against <strong>malware on your device</strong> — viruses, trojans, ransomware, spyware and other malicious software. It scans files, monitors behavior and blocks threats in real-time.</p>
<ul>
<li>Scans downloaded files and attachments</li>
<li>Blocks malicious websites and phishing</li>
<li>Detects suspicious program behavior</li>
<li>Removes existing infections</li>
</ul>

<h2>What a Firewall Does</h2>
<p>A firewall protects against <strong>network threats</strong> — it monitors incoming and outgoing network traffic and blocks unauthorized connections. It acts as a barrier between your device and the internet.</p>
<ul>
<li>Blocks unsolicited incoming connections</li>
<li>Filters outgoing traffic to suspicious destinations</li>
<li>Prevents unauthorized apps from accessing the internet</li>
<li>Monitors network activity for anomalies</li>
</ul>

<h2>Key Differences</h2>
<table>
<thead><tr><th></th><th>Antivirus</th><th>Firewall</th></tr></thead>
<tbody>
<tr><td><strong>Protects against</strong></td><td>Malware on your device</td><td>Network threats and unauthorized access</td></tr>
<tr><td><strong>How it works</strong></td><td>Scans files, monitors behavior</td><td>Filters network traffic</td></tr>
<tr><td><strong>Threats blocked</strong></td><td>Viruses, trojans, ransomware, spyware</td><td>Port scans, unauthorized access, suspicious connections</td></tr>
<tr><td><strong>Built into Windows?</strong></td><td>Windows Defender</td><td>Windows Firewall — yes, both built-in</td></tr>
<tr><td><strong>Third-party needed?</strong></td><td>Recommended for advanced protection</td><td>Built-in is usually sufficient</td></tr>
</tbody>
</table>

<h2>Do You Need Both?</h2>
<p><strong>Yes — they protect against different threats.</strong> Antivirus stops malware on your device; firewall stops network attacks before they reach your device. You need both for complete protection.</p>
<p>Windows includes both Windows Defender (antivirus) and Windows Firewall (firewall) — for basic users, this built-in combination is adequate. Paid antivirus adds more advanced protection on top.</p>

<h2>When You Need More Than Built-In</h2>
<p>Windows Defender + Windows Firewall is sufficient for light users. You need paid antivirus when:</p>
<ul>
<li>You handle sensitive data (banking, work, client info)</li>
<li>You want ransomware protection</li>
<li>You need web protection against phishing</li>
<li>You want a VPN for privacy</li>
<li>You need multi-device coverage</li>
</ul>

<h2>Firewall Options</h2>
<ul>
<li><strong>Windows Firewall</strong> — built-in, free, adequate for most users</li>
<li><strong>Router firewall</strong> — most routers have built-in firewalls; ensure it is enabled</li>
<li><strong>Third-party firewall</strong> — rarely needed; Windows Firewall is sufficient for most users</li>
</ul>

<h2>Antivirus Options</h2>
<ul>
<li><strong>Windows Defender</strong> — free, adequate for basic users</li>
<li><strong>ESET NOD32</strong> — $29.99, top-tier protection at lowest price</li>
<li><strong>Bitdefender AV Plus</strong> — $47.37, premium features</li>
<li><strong>Norton 360</strong> — $49.99+, complete suite with VPN</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Is antivirus the same as a firewall?</h3>
<p>No — antivirus protects against malware on your device; firewall protects against network threats. You need both.</p>
<h3>Does Windows have a built-in firewall?</h3>
<p>Yes — Windows Firewall is built into Windows and enabled by default.</p>
<h3>Do I need a third-party firewall?</h3>
<p>No — Windows Firewall is sufficient for most users. Paid antivirus includes enhanced firewall features.</p>
<h3>What is the best antivirus?</h3>
<p>ESET NOD32 for value, Bitdefender for protection quality, Norton for complete suite.</p>`;
P['antivirus-vs-firewall-explained'] = ['eset-nod32-antivirus-home-1-year-1-device', 'bitdefender-antivirus-plus-multiplatform-1-year-1-device', 'norton-360-deluxe-2026-1-year-5-device'];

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
