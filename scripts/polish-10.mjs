// Hand-polished content batch 10 (Apr 26-May 6, 2027 articles).
import fs from 'node:fs';
const fp = 'src/data/guides.json';
const guides = JSON.parse(fs.readFileSync(fp, 'utf8'));
const C = {}; const P = {};

C['antivirus-subscription-vs-perpetual'] = `<p>Antivirus comes in two licensing models: subscription (annual renewal) and perpetual (one-time purchase, lifetime updates). Understanding the difference helps you choose the right model for your needs and budget.</p>
<p>This guide compares subscription vs perpetual antivirus licensing.</p>

<h2>How Each Model Works</h2>
<table>
<thead><tr><th></th><th>Subscription</th><th>Perpetual</th></tr></thead>
<tbody>
<tr><td><strong>Payment</strong></td><td>Annual or multi-year fee</td><td>One-time payment</td></tr>
<tr><td><strong>Updates</strong></td><td>Included while subscribed</td><td>Usually 1 year of updates, then paid upgrades</td></tr>
<tr><td><strong>New features</strong></td><td>Included</td><td>Not included — new versions cost extra</td></tr>
<tr><td><strong>Long-term cost</strong></td><td>Higher over 5+ years</td><td>Lower if you keep the same version</td></tr>
<tr><td><strong>Best for</strong></td><td>Users who want latest features</td><td>Users who want set-and-forget protection</td></tr>
</tbody>
</table>

<h2>The Hidden Problem with Perpetual Licenses</h2>
<p>"Lifetime" or perpetual licenses sound appealing but have a catch — most only include 1 year of virus definition updates. After that, your antivirus cannot detect new threats unless you pay for an update subscription anyway. A perpetual license from 2020 with no updates is less useful than a current subscription.</p>
<p>True lifetime licenses (rare) usually come with limitations — older engines, fewer features, or vendor lock-in. Most reputable vendors have moved to subscription models because security requires ongoing updates.</p>

<h2>When Subscription Makes Sense</h2>
<ul>
<li>You want the latest features and threat intelligence</li>
<li>You prefer predictable annual costs</li>
<li>You want bundled extras (VPN, password manager, backup)</li>
<li>You are okay with recurring payments for ongoing protection</li>
</ul>

<h2>When Perpetual Makes Sense</h2>
<ul>
<li>You want to avoid subscription fatigue</li>
<li>You are okay with a slightly older but still effective engine</li>
<li>You are willing to pay for updates separately when needed</li>
<li>You prefer a one-time purchase for budget predictability</li>
</ul>

<h2>Best Subscription Options</h2>
<ul>
<li><strong>ESET NOD32 ($29.99/year)</strong> — cheapest subscription from a top-tier vendor</li>
<li><strong>McAfee Antivirus ($39.99/year)</strong> — budget-friendly subscription</li>
<li><strong>Bitdefender Antivirus Plus ($47.37/year)</strong> — premium protection, reasonable price</li>
<li><strong>AVG Internet Security ($49.99/year)</strong> — multi-device coverage</li>
</ul>
<p>Multi-year subscriptions (2–3 years) reduce the annual cost significantly — ESET 3-year plans cost less per year than annual renewals.</p>

<h2>Perpetual License Reality Check</h2>
<p>Most "perpetual" antivirus licenses today are actually subscription licenses with a different marketing name. Check the fine print — if updates stop after 1 year, it is effectively a subscription. Genuine perpetual licenses are rare and usually from smaller vendors.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is subscription or perpetual better?</h3>
<p>Subscription for most users — you get continuous updates and latest features. Perpetual only makes sense if you accept paying for updates separately.</p>
<h3>Are perpetual licenses a scam?</h3>
<p>Not a scam, but often misleading — most include only 1 year of updates, after which you pay anyway.</p>
<h3>What is the cheapest subscription antivirus?</h3>
<p>ESET NOD32 at $29.99/year — the lowest price from a top-tier vendor.</p>
<h3>Can I switch from subscription to perpetual?</h3>
<p>Yes — uninstall the subscription version and install the perpetual license. Your data is not affected.</p>`;
P['antivirus-subscription-vs-perpetual'] = ['eset-nod32-antivirus-home-1-year-1-device', 'mcafee-antivirus-1-year-1-pc', 'bitdefender-antivirus-plus-multiplatform-1-year-1-device', 'avg-internet-security-1-year-1-pc'];

C['how-to-secure-home-wifi'] = `<p>Your home Wi-Fi router is the gateway to every device in your household — if it is compromised, everything connected to it is at risk. Securing your home network is one of the most impactful security steps you can take.</p>
<p>This guide walks through securing your home Wi-Fi step by step.</p>

<h2>Step 1: Change Default Router Credentials</h2>
<p>Most routers ship with default admin passwords that are publicly known — hackers scan for these. Log into your router (usually 192.168.1.1 or 192.168.0.1) and change both the admin username and password to something unique and strong.</p>

<h2>Step 2: Enable WPA3 Encryption</h2>
<p>WPA3 is the latest Wi-Fi encryption standard — it is significantly more secure than WPA2. Check your router settings and enable WPA3 if available. If your router only supports WPA2, ensure it uses AES encryption (not TKIP).</p>

<h2>Step 3: Update Router Firmware</h2>
<p>Router firmware updates fix security vulnerabilities — many routers have unpatched exploits that allow remote access. Check your router manufacturer's site for updates and enable automatic updates if available.</p>

<h2>Step 4: Disable WPS and Remote Management</h2>
<p>WPS (Wi-Fi Protected Setup) has known vulnerabilities that allow brute-force attacks — disable it. Remote management allows anyone on the internet to access your router's admin panel — disable it unless you specifically need it.</p>

<h2>Step 5: Create a Guest Network</h2>
<p>Set up a separate guest network for visitors and IoT devices — it isolates them from your main network. Smart devices (cameras, thermostats, TVs) are frequent attack targets; putting them on a guest network limits the damage if they are compromised.</p>

<h2>Step 6: Use a VPN on Your Router or Devices</h2>
<p>A VPN on your router encrypts all traffic from every device — or install VPN apps on individual devices. For most users, device-level VPN is simpler and more flexible.</p>
<ul>
<li><strong>NordVPN ($80.29)</strong> — best overall, covers 6 devices</li>
<li><strong>Bitdefender Premium VPN ($45.41)</strong> — unlimited devices, cheapest option</li>
</ul>

<h2>Step 7: Enable Network Firewall</h2>
<p>Most routers have a built-in firewall — ensure it is enabled. It blocks unsolicited incoming connections and filters malicious traffic. Check your router settings for "Firewall" or "SPI Firewall" and enable it.</p>

<h2>Step 8: Monitor Connected Devices</h2>
<p>Regularly check which devices are connected to your network — look for unknown devices that should not be there. Most routers show a list of connected devices in the admin panel. Remove anything you do not recognize.</p>

<h2>Home Wi-Fi Security Checklist</h2>
<ol>
<li>Change default router credentials</li>
<li>Enable WPA3 or WPA2-AES encryption</li>
<li>Update router firmware</li>
<li>Disable WPS and remote management</li>
<li>Create a guest network for IoT devices</li>
<li>Install a VPN on devices</li>
<li>Enable router firewall</li>
<li>Monitor connected devices regularly</li>
</ol>

<h2>Frequently Asked Questions</h2>
<h3>Is home Wi-Fi really at risk?</h3>
<p>Yes — compromised routers are a common attack vector. Securing your router protects every device on the network.</p>
<h3>Do I need a VPN if I secure my Wi-Fi?</h3>
<p>A VPN adds encryption and privacy from your ISP — it is valuable even on a secured home network.</p>
<h3>How often should I update router firmware?</h3>
<p>Check monthly or enable automatic updates if your router supports them.</p>
<h3>What is the best VPN for home Wi-Fi?</h3>
<p>NordVPN for most users; Bitdefender Premium VPN for unlimited devices.</p>`;
P['how-to-secure-home-wifi'] = ['nordvpn-standard-1-year-6-devices', 'bitdefender-premium-vpn-1-year-unlimited-devices', 'f-secure-vpn-1-year-3-devices'];

C['how-to-spot-fake-antivirus-websites'] = `<p>Fake antivirus websites are one of the most common malware distribution methods — they look identical to real sites, use typosquatting domains, and trick users into downloading malware or entering payment info. Knowing how to spot them is essential.</p>
<p>This guide covers the red flags and verification steps to identify fake antivirus sites.</p>

<h2>Common Fake Antivirus Tactics</h2>
<ul>
<li><strong>Typosquatting</strong> — domains like "eset-secure.com", "norton-verify.net", "avg-protection.com" that mimic real brands</li>
<li><strong>Search engine ads</strong> — paid ads for fake antivirus appear above legitimate results</li>
<li><strong>Pop-up warnings</strong> — fake "virus detected" alerts that redirect to scam sites</li>
<li><strong>Email links</strong> — phishing emails with links to fake download pages</li>
<li><strong>Social media ads</strong> — promoted posts offering "free" antivirus from fake vendors</li>
</ul>

<h2>Red Flags to Watch For</h2>
<table>
<thead><tr><th>Red Flag</th><th>What It Means</th></tr></thead>
<tbody>
<tr><td>Domain doesn't match official site</td><td>Typosquatting — verify the exact domain</td></tr>
<tr><td>"Free" antivirus download</td><td>Almost certainly malware or adware</td></tr>
<tr><td>Urgent warnings about viruses</td><td>Scare tactic to make you download malware</td></tr>
<tr><td>No HTTPS or invalid certificate</td><td>Unsecured site — never enter payment info</td></tr>
<tr><td>Unusually low prices</td><td>Fake licenses or stolen keys</td></tr>
<tr><td>Generic branding</td><td>No real company name, contact info or support</td></tr>
<tr><td>Requires unusual permissions</td><td>May be stealing data or installing backdoors</td></tr>
</tbody>
</table>

<h2>How to Verify a Site Is Legitimate</h2>
<ol>
<li><strong>Check the domain</strong> — real sites use official domains (eset.com, norton.com, avg.com). Look for typosquatting variants.</li>
<li><strong>Verify HTTPS</strong> — look for the padlock icon and valid certificate</li>
<li><strong>Check for contact info</strong> — legitimate sites have real company info, support pages and phone numbers</li>
<li><strong>Search for reviews</strong> — check Trustpilot, Reddit and forums for scam reports</li>
<li><strong>Buy from authorized resellers</strong> — legitimate retailers have manufacturer partnerships</li>
</ol>

<h2>Real Official Domains</h2>
<p>Bookmark these official sites — they are the only places to buy directly from the vendor:</p>
<ul>
<li>ESET: eset.com</li>
<li>Norton: norton.com</li>
<li>Bitdefender: bitdefender.com</li>
<li>McAfee: mcafee.com</li>
<li>Avast/AVG: avast.com / avg.com</li>
<li>Malwarebytes: malwarebytes.com</li>
<li>NordVPN: nordvpn.com</li>
</ul>
<p>Authorized resellers like Top Antivirus Sales sell genuine licenses at discounts — but always verify the seller is legitimate before purchasing.</p>

<h2>If You Already Downloaded from a Fake Site</h2>
<ol>
<li><strong>Disconnect from the internet</strong> — prevent further data theft</li>
<li><strong>Run a full system scan</strong> — use Malwarebytes or another trusted scanner</li>
<li><strong>Change all passwords</strong> — assume credentials were compromised</li>
<li><strong>Check bank statements</strong> — look for unauthorized charges</li>
<li><strong>Enable 2FA everywhere</strong> — prevent account takeover</li>
</ol>

<h2>Frequently Asked Questions</h2>
<h3>How do I know if an antivirus site is fake?</h3>
<p>Check the domain — fake sites use typosquatting variants. Verify HTTPS, contact info and reviews before downloading.</p>
<h3>Are discounted antivirus sites safe?</h3>
<p>Only from authorized resellers — random discount sites often sell fake licenses or malware.</p>
<h3>What should I do if I downloaded fake antivirus?</h3>
<p>Disconnect, run a full scan, change passwords and monitor accounts for unauthorized activity.</p>
<h3>Can fake antivirus steal my data?</h3>
<p>Yes — many fake antivirus install malware that steals passwords, banking info and personal data.</p>`;
P['how-to-spot-fake-antivirus-websites'] = ['malwarebytes-premium-standard-1-year-1-device', 'eset-nod32-antivirus-home-1-year-1-device', 'nordvpn-standard-1-year-6-devices'];

C['windows-defender-vs-paid-antivirus-2026'] = `<p>Windows Defender has improved dramatically — for basic protection it is genuinely good. But paid antivirus still offers advantages for users who need more than baseline security. This guide compares them honestly.</p>
<p>This guide helps you decide if Windows Defender is enough or if you need paid antivirus.</p>

<h2>Where Windows Defender Excels</h2>
<ul>
<li><strong>Free</strong> — built into Windows, no cost</li>
<li><strong>Good detection rates</strong> — consistently scores well in independent tests</li>
<li><strong>Automatic updates</strong> — Microsoft pushes updates automatically</li>
<li><strong>Low system impact</strong> — lighter than most paid antivirus</li>
<li><strong>Integrated with Windows</strong> — no separate installation needed</li>
</ul>

<h2>Where Paid Antivirus Wins</h2>
<ul>
<li><strong>Ransomware protection</strong> — dedicated behavioral engines block encryption attempts</li>
<li><strong>Web protection</strong> — better phishing and malicious site blocking</li>
<li><strong>Firewall</strong> — more granular network monitoring</li>
<li><strong>Password manager</strong> — many suites include one</li>
<li><strong>VPN</strong> — bundled privacy protection</li>
<li><strong>Parental controls</strong> — content filtering and screen time</li>
<li><strong>Multi-device coverage</strong> — covers Mac, Android, iOS under one license</li>
</ul>

<h2>Detection Rate Comparison</h2>
<table>
<thead><tr><th>Product</th><th>Detection Rate</th><th>System Impact</th><th>Price</th></tr></thead>
<tbody>
<tr><td>Windows Defender</td><td>Good (~97%)</td><td>Lightest</td><td>Free</td></tr>
<tr><td>ESET NOD32</td><td>Excellent (~99%)</td><td>Very light</td><td>$29.99</td></tr>
<tr><td>Bitdefender AV Plus</td><td>Excellent (~99%)</td><td>Light (Photon AI)</td><td>$47.37</td></tr>
<tr><td>Norton 360</td><td>Excellent (~99%)</td><td>Moderate</td><td>$49.99</td></tr>
<tr><td>Malwarebytes</td><td>Excellent (~99%)</td><td>Very light</td><td>$55.54</td></tr>
</tbody>
</table>

<h2>When Defender Is Enough</h2>
<p>For light users who browse carefully, keep Windows updated and avoid risky downloads — Defender provides adequate protection. It is the best free option and better than no antivirus.</p>

<h2>When You Need Paid Antivirus</h2>
<ul>
<li><strong>Handle sensitive data</strong> — banking, work documents, client information</li>
<li><strong>Have children</strong> — parental controls and content filtering</li>
<li><strong>Use public Wi-Fi</strong> — need VPN for encryption</li>
<li><strong>Want ransomware protection</strong> — dedicated behavioral engines</li>
<li><strong>Need multi-device coverage</strong> — protect Mac, Android, iOS too</li>
<li><strong>Want extras</strong> — password manager, VPN, cloud backup</li>
</ul>

<h2>Best Paid Options</h2>
<ul>
<li><strong>ESET NOD32 ($29.99)</strong> — cheapest top-tier option, excellent detection</li>
<li><strong>Bitdefender AV Plus ($47.37)</strong> — premium protection with webcam protection</li>
<li><strong>Norton 360 Deluxe ($59.99)</strong> — complete suite with VPN and backup</li>
<li><strong>Malwarebytes Premium ($55.54)</strong> — best for users who already have Defender</li>
</ul>

<h2>The Smart Hybrid Approach</h2>
<p>Many experts recommend keeping Windows Defender enabled alongside a paid antivirus — Defender provides baseline protection while the paid antivirus adds advanced features. Malwarebytes is designed to work alongside Defender without conflicts.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is Windows Defender good enough?</h3>
<p>For basic users, yes — it is free and provides adequate protection. For sensitive data or advanced features, paid antivirus is better.</p>
<h3>Can I use paid antivirus with Defender?</h3>
<p>Yes — most paid antivirus disables Defender automatically. Malwarebytes is designed to work alongside Defender.</p>
<h3>What is the best paid antivirus?</h3>
<p>ESET NOD32 for value, Bitdefender for protection quality, Norton for complete suite.</p>
<h3>Is free antivirus as good as paid?</h3>
<p>Defender is the best free option — paid antivirus adds ransomware protection, VPN and extras that Defender lacks.</p>`;
P['windows-defender-vs-paid-antivirus-2026'] = ['eset-nod32-antivirus-home-1-year-1-device', 'bitdefender-antivirus-plus-multiplatform-1-year-1-device', 'norton-360-deluxe-2026-1-year-5-device', 'malwarebytes-premium-standard-1-year-1-device'];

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
