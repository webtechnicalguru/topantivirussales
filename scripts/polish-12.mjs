// Hand-polished content batch 12 (May 24-Jun 3, 2027 buying guides).
import fs from 'node:fs';
const fp = 'src/data/guides.json';
const guides = JSON.parse(fs.readFileSync(fp, 'utf8'));
const C = {}; const P = {};

C['eset-license-types-explained'] = `<p>ESET offers confusingly similar license names — NOD32 Antivirus, ESET Internet Security, ESET Smart Security Premium, and various device-count tiers. This guide decodes every ESET license type so you buy the right one.</p>
<p>This guide explains all ESET license types and which to choose.</p>

<h2>ESET Product Line Overview</h2>
<p>ESET's consumer products form a tiered lineup — each tier adds features on top of the previous one:</p>
<table>
<thead><tr><th>Product</th><th>Antivirus</th><th>Web Protection</th><th>Password Manager</th><th>VPN</th><th>Parental Controls</th></tr></thead>
<tbody>
<tr><td>ESET NOD32 Antivirus</td><td>Yes</td><td>Basic</td><td>No</td><td>No</td><td>No</td></tr>
<tr><td>ESET Internet Security</td><td>Yes</td><td>Yes</td><td>No</td><td>No</td><td>No</td></tr>
<tr><td>ESET Smart Security Premium</td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td><td>No</td></tr>
<tr><td>ESET HOME Security Essential</td><td>Yes</td><td>Yes</td><td>No</td><td>No</td><td>No</td></tr>
<tr><td>ESET Mobile Security</td><td>Mobile only</td><td>Yes</td><td>No</td><td>No</td><td>No</td></tr>
</tbody>
</table>

<h2>ESET NOD32 Antivirus — The Budget King</h2>
<p>NOD32 is ESET's entry-level product — pure antivirus without extras. At $29.99/year it is the cheapest license from a top-tier vendor. Despite the low price, it has excellent detection rates and a lightweight footprint.</p>
<p><strong>Best for:</strong> users who only need antivirus and want maximum value.</p>
<p><strong>Device options:</strong> 1, 3, 5, or 10 devices — multi-device licenses cost less per device.</p>

<h2>ESET Internet Security — The Middle Tier</h2>
<p>Internet Security adds web protection, anti-phishing and a firewall on top of antivirus. It is the standard choice for most home users who want more than bare antivirus.</p>
<p><strong>Best for:</strong> users who want web protection and anti-phishing.</p>
<p><strong>Price:</strong> ~$45–50/year depending on device count.</p>

<h2>ESET Smart Security Premium — The Complete Suite</h2>
<p>Smart Security Premium is ESET's flagship consumer product — it includes everything: antivirus, web protection, password manager, VPN and file encryption. It is the most expensive ESET tier but the most complete.</p>
<p><strong>Best for:</strong> users who want antivirus + VPN + password manager in one subscription.</p>
<p><strong>Price:</strong> ~$70–80/year depending on device count.</p>

<h2>ESET HOME Security Essential — The Business-Grade Option</h2>
<p>HOME Security Essential is a newer product aimed at home users who want business-grade protection — it includes endpoint protection features similar to ESET's business products. It is positioned between NOD32 and Smart Security.</p>
<p><strong>Best for:</strong> users who want advanced protection without the full premium suite.</p>
<p><strong>Price:</strong> ~$49.99/year for 1 device.</p>

<h2>ESET Mobile Security — For Phones and Tablets</h2>
<p>ESET Mobile Security is a separate product for Android and iOS — it includes anti-phishing, anti-theft and app lock. It is not covered by desktop licenses.</p>
<p><strong>Best for:</strong> users who want dedicated mobile protection.</p>
<p><strong>Price:</strong> ~$14.01/year for 1 device.</p>

<h2>License Type Decoder</h2>
<table>
<thead><tr><th>What You See</th><th>What It Means</th></tr></thead>
<tbody>
<tr><td>"1 Device" / "1 PC"</td><td>Covers one Windows/Mac computer</td></tr>
<tr><td>"3 Device" / "3 Devices"</td><td>Covers three computers or mixed devices</td></tr>
<tr><td>"5 Device" / "10 Device"</td><td>Covers multiple devices — check if phones included</td></tr>
<tr><td>"1 Year" / "2 Year" / "3 Year"</td><td>Subscription term — longer terms cost less per year</td></tr>
<tr><td>"Digital License" / "License Key"</td><td>Delivered by email — no physical box</td></tr>
<tr><td>"USA/Canada" / "Global"</td><td>Region where the license is valid</td></tr>
</tbody>
</table>

<h2>Which ESET License Should You Buy?</h2>
<table>
<thead><tr><th>Your Situation</th><th>Recommended License</th></tr></thead>
<tbody>
<tr><td>Tight budget, 1 PC</td><td>ESET NOD32 Antivirus Home 1-Year 1-Device — $29.99</td></tr>
<tr><td>Family with 3 PCs</td><td>ESET NOD32 Antivirus Home 1-Year 3-Device — $39.99</td></tr>
<tr><td>Want web protection</td><td>ESET Internet Security</td></tr>
<tr><td>Want VPN + password manager</td><td>ESET Smart Security Premium</td></tr>
<tr><td>Need mobile protection too</td><td>ESET NOD32 + ESET Mobile Security bundle</td></tr>
</tbody>
</table>

<h2>Frequently Asked Questions</h2>
<h3>What is the difference between NOD32 and ESET?</h3>
<p>NOD32 is the product name; ESET is the company. NOD32 Antivirus is the entry-level product, Smart Security Premium is the flagship.</p>
<h3>Does ESET NOD32 include a VPN?</h3>
<p>No — NOD32 is antivirus only. For VPN, choose Smart Security Premium or buy NordVPN separately.</p>
<h3>How many devices does ESET cover?</h3>
<p>Depends on the license — options range from 1 to 10 devices. Check the product listing.</p>
<h3>Is ESET good for beginners?</h3>
<p>Yes — ESET has a clean interface and excellent detection rates. NOD32 is the simplest option.</p>`;
P['eset-license-types-explained'] = ['eset-nod32-antivirus-home-1-year-1-device', 'eset-nod32-antivirus-home-1-year-3-device', 'eset-nod32-antivirus-home-1-year-10-device', 'eset-home-security-essential-1-year-1-device', 'eset-mobile-security-1-year-1-device'];

C['norton-360-plans-explained'] = `<p>Norton 360 has multiple plans — Standard, Deluxe, Premium, Platinum and various device counts. Each tier adds features and coverage. This guide decodes every Norton 360 plan.</p>
<p>This guide explains all Norton 360 plans and which to choose.</p>

<h2>Norton 360 Plan Hierarchy</h2>
<table>
<thead><tr><th>Plan</th><th>Devices</th><th>VPN</th><th>Cloud Backup</th><th>Password Manager</th><th>Identity Protection</th><th>Price</th></tr></thead>
<tbody>
<tr><td>Norton 360 Standard</td><td>1</td><td>Yes — limited</td><td>10GB</td><td>Yes</td><td>Basic</td><td>$49.99</td></tr>
<tr><td>Norton 360 Deluxe</td><td>5</td><td>Yes</td><td>50GB</td><td>Yes</td><td>Basic</td><td>$59.99</td></tr>
<tr><td>Norton 360 Premium</td><td>10</td><td>Yes</td><td>75GB</td><td>Yes</td><td>Advanced</td><td>$99.99</td></tr>
<tr><td>Norton 360 Platinum</td><td>Unlimited</td><td>Yes</td><td>Unlimited</td><td>Yes</td><td>Full</td><td>$299.99</td></tr>
</tbody>
</table>

<h2>Norton 360 Standard — Entry Level</h2>
<p>Standard covers 1 device with antivirus, secure VPN (with data limits), 10GB cloud backup and password manager. It is the cheapest Norton 360 option but limited to a single device.</p>
<p><strong>Best for:</strong> single-device users who want basic Norton features.</p>
<p><strong>Price:</strong> $49.99/year.</p>

<h2>Norton 360 Deluxe — The Sweet Spot</h2>
<p>Deluxe covers 5 devices with everything in Standard plus more VPN data and 50GB cloud backup. It is the most popular Norton plan — enough devices for a family, complete feature set.</p>
<p><strong>Best for:</strong> families and multi-device households.</p>
<p><strong>Price:</strong> $59.99–79.99/year depending on term.</p>

<h2>Norton 360 Premium — Maximum Coverage</h2>
<p>Premium covers 10 devices with 75GB cloud backup and advanced identity protection. It is the best choice for large households or small businesses needing broad coverage.</p>
<p><strong>Best for:</strong> large families, shared households or small offices.</p>
<p><strong>Price:</strong> ~$99.99/year.</p>

<h2>Norton 360 Platinum — Ultimate Protection</h2>
<p>Platinum is Norton's top tier — unlimited devices, unlimited cloud backup and full identity protection with credit monitoring. It is expensive but comprehensive.</p>
<p><strong>Best for:</strong> users who want maximum protection and identity monitoring.</p>
<p><strong>Price:</strong> ~$299.99/year.</p>

<h2>Norton 360 vs LifeLock</h2>
<p>Norton 360 and LifeLock are separate products — Norton 360 includes basic identity protection, while LifeLock (also by Norton) offers dedicated identity monitoring with credit reports and dark web surveillance. LifeLock Ultimate Plus costs $309.85/year and is a premium add-on for high-risk users.</p>

<h2>Plan Comparison Table</h2>
<table>
<thead><tr><th></th><th>Standard</th><th>Deluxe</th><th>Premium</th><th>Platinum</th></tr></thead>
<tbody>
<tr><td><strong>Price</strong></td><td>$49.99</td><td>$59.99</td><td>$99.99</td><td>$299.99</td></tr>
<tr><td><strong>Devices</strong></td><td>1</td><td>5</td><td>10</td><td>Unlimited</td></tr>
<tr><td><strong>VPN data</strong></td><td>Limited</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
<tr><td><strong>Cloud backup</strong></td><td>10GB</td><td>50GB</td><td>75GB</td><td>Unlimited</td></tr>
<tr><td><strong>Identity protection</strong></td><td>Basic</td><td>Basic</td><td>Advanced</td><td>Full</td></tr>
<tr><td><strong>Best for</strong></td><td>Single device</td><td>Families</td><td>Large households</td><td>Maximum protection</td></tr>
</tbody>
</table>

<h2>Which Norton 360 Plan Should You Buy?</h2>
<table>
<thead><tr><th>Your Situation</th><th>Recommended Plan</th></tr></thead>
<tbody>
<tr><td>1 PC, tight budget</td><td>Norton 360 Standard — $49.99</td></tr>
<tr><td>Family with 3–5 devices</td><td>Norton 360 Deluxe — $59.99</td></tr>
<tr><td>Large household, 6+ devices</td><td>Norton 360 Premium — $99.99</td></tr>
<tr><td>High-value identity protection</td><td>Norton 360 Platinum or LifeLock</td></tr>
</tbody>
</table>

<h2>Frequently Asked Questions</h2>
<h3>What is the difference between Norton 360 Standard and Deluxe?</h3>
<p>Standard covers 1 device; Deluxe covers 5 devices with more VPN data and cloud backup.</p>
<h3>Is Norton 360 Deluxe worth it?</h3>
<p>Yes for families — 5 devices with VPN and backup for $59.99 is good value.</p>
<h3>Does Norton 360 include a VPN?</h3>
<p>Yes — all plans include a VPN, but data limits vary by tier.</p>
<h3>Norton 360 vs LifeLock — which do I need?</h3>
<p>Norton 360 for antivirus + security suite; LifeLock for dedicated identity monitoring.</p>`;
P['norton-360-plans-explained'] = ['norton-360-standard-1-year-1-device', 'norton-360-deluxe-2026-1-year-5-device', 'lifelock-ultimate-plus-by-norton-1-year-1-adult'];

C['avast-free-vs-premium'] = `<p>Avast offers a genuinely useful free antivirus — but Premium adds VPN, password manager and advanced features. This guide helps you decide if the upgrade is worth it.</p>
<p>This guide compares Avast Free vs Premium Security.</p>

<h2>What Avast Free Includes</h2>
<p>Avast Free Antivirus is one of the best free antivirus options — it includes:</p>
<ul>
<li><strong>Real-time antivirus</strong> — on-access scanning and protection</li>
<li><strong>Behavior Shield</strong> — detects suspicious program behavior</li>
<li><strong>Wi-Fi Inspector</strong> — checks your network for vulnerabilities</li>
<li><strong>Software Updater</strong> — keeps apps updated</li>
<li><strong>Game Mode</strong> — suppresses notifications during gaming</li>
</ul>
<p>Avast Free is genuinely useful — it provides real-time protection, not just on-demand scanning.</p>

<h2>What Avast Premium Security Adds</h2>
<p>Avast Premium Security upgrades the free version with:</p>
<ul>
<li><strong>SecureLine VPN</strong> — unlimited data VPN for privacy and public Wi-Fi protection</li>
<li><strong>Password Manager</strong> — generates and stores strong passwords</li>
<li><strong>Ransomware Shield</strong> — dedicated ransomware protection</li>
<li><strong>Webcam Shield</strong> — blocks unauthorized camera access</li>
<li><strong>AntiTrack</strong> — blocks browser fingerprinting and tracking</li>
<li><strong>Cleanup Premium</strong> — deeper system cleaning tools</li>
</ul>

<h2>Feature Comparison</h2>
<table>
<thead><tr><th></th><th>Avast Free</th><th>Avast Premium Security</th></tr></thead>
<tbody>
<tr><td><strong>Price</strong></td><td>Free</td><td>$55.99/year</td></tr>
<tr><td><strong>Real-time antivirus</strong></td><td>Yes</td><td>Yes</td></tr>
<tr><td><strong>VPN</strong></td><td>No</td><td>Yes — unlimited data</td></tr>
<tr><td><strong>Password manager</strong></td><td>No</td><td>Yes</td></tr>
<tr><td><strong>Ransomware shield</strong></td><td>Basic</td><td>Dedicated</td></tr>
<tr><td><strong>Webcam shield</strong></td><td>No</td><td>Yes</td></tr>
<tr><td><strong>AntiTrack</strong></td><td>No</td><td>Yes</td></tr>
<tr><td><strong>Best for</strong></td><td>Budget users</td><td>Complete protection</td></tr>
</tbody>
</table>

<h2>When Avast Free Is Enough</h2>
<p>Avast Free is sufficient if:</p>
<ul>
<li>You are on a tight budget</li>
<li>You only need basic antivirus protection</li>
<li>You do not need a VPN or password manager</li>
<li>You are willing to tolerate ads and upsells</li>
</ul>

<h2>When Premium Is Worth It</h2>
<p>Avast Premium Security makes sense if:</p>
<ul>
<li>You want a VPN included — SecureLine VPN alone costs $50+/year separately</li>
<li>You need a password manager</li>
<li>You want dedicated ransomware protection</li>
<li>You prefer an ad-free experience</li>
</ul>

<h2>The VPN Value Proposition</h2>
<p>The biggest Premium upgrade is the VPN — SecureLine VPN with unlimited data would cost $50+ standalone. At $55.99/year for the complete suite, you get antivirus + VPN + password manager + extras for less than buying each separately.</p>

<h2>Our Recommendation</h2>
<ul>
<li><strong>Tight budget:</strong> Avast Free + NordVPN separately ($80.29) = ~$80/year for antivirus + VPN</li>
<li><strong>Want everything:</strong> Avast Premium Security $55.99 — antivirus + VPN + password manager in one bill</li>
<li><strong>Best value alternative:</strong> ESET NOD32 $29.99 + Bitdefender Premium VPN $45.41 = ~$75/year</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Is Avast Free safe?</h3>
<p>Yes — Avast Free is a legitimate antivirus with real-time protection. It shows ads but does not compromise security.</p>
<h3>Is Avast Premium worth the upgrade?</h3>
<p>If you want a VPN and password manager, yes — $55.99 is cheaper than buying them separately.</p>
<h3>Does Avast Free include a VPN?</h3>
<p>No — VPN is a Premium feature. Avast Free is antivirus only.</p>
<h3>Can I use Avast Free with Windows Defender?</h3>
<p>Not recommended — choose one real-time antivirus. Avast Free alone is sufficient.</p>`;
P['avast-free-vs-premium'] = ['avast-premium-security-1-year-1-pc', 'nordvpn-standard-1-year-6-devices', 'eset-nod32-antivirus-home-1-year-1-device', 'bitdefender-premium-vpn-1-year-unlimited-devices'];

C['nordvpn-plans-explained'] = `<p>NordVPN has four plan tiers — Basic, Standard, Plus and Complete — each adding features on top of the previous one. This guide decodes every NordVPN plan so you choose the right one.</p>
<p>This guide explains all NordVPN plans and which to choose.</p>

<h2>NordVPN Plan Hierarchy</h2>
<table>
<thead><tr><th>Plan</th><th>VPN</th><th>Threat Protection</th><th>Password Manager</th><th>Cloud Storage</th><th>Price (1-year)</th></tr></thead>
<tbody>
<tr><td>NordVPN Basic</td><td>Yes</td><td>No</td><td>No</td><td>No</td><td>$130.49</td></tr>
<tr><td>NordVPN Standard</td><td>Yes</td><td>Yes</td><td>No</td><td>No</td><td>$80.29</td></tr>
<tr><td>NordVPN Plus</td><td>Yes</td><td>Yes</td><td>Yes</td><td>No</td><td>$90.45</td></tr>
<tr><td>NordVPN Complete</td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes — 2TB</td><td>$108.90</td></tr>
</tbody>
</table>

<h2>NordVPN Basic — VPN Only</h2>
<p>Basic is NordVPN's entry-level plan — VPN only, no extras. At $130.49/year it is oddly more expensive than Standard, which is why most users skip it.</p>
<p><strong>Best for:</strong> users who only want VPN and nothing else — but Standard is cheaper and includes Threat Protection.</p>

<h2>NordVPN Standard — The Sweet Spot</h2>
<p>Standard adds Threat Protection — it blocks ads, trackers and malware domains even when the VPN is off. At $80.29/year for 6 devices, it is the best value NordVPN plan.</p>
<p><strong>Best for:</strong> most users — VPN + ad/tracker blocking at the best price.</p>
<p><strong>Price:</strong> $80.29/year (1-year) or $117.59 (2-year).</p>

<h2>NordVPN Plus — Adds Password Manager</h2>
<p>Plus adds NordPass — NordVPN's password manager. At $90.45/year it is $10 more than Standard for a password manager that would cost $20–40 standalone.</p>
<p><strong>Best for:</strong> users who want VPN + password manager in one subscription.</p>
<p><strong>Price:</strong> $90.45/year.</p>

<h2>NordVPN Complete — Everything Included</h2>
<p>Complete adds 2TB of encrypted cloud storage on top of Plus — everything in one subscription. At $108.90/year it is the most expensive but most comprehensive.</p>
<p><strong>Best for:</strong> users who want VPN + password manager + cloud backup.</p>
<p><strong>Price:</strong> $108.90/year.</p>

<h2>Device Coverage</h2>
<p>All NordVPN plans cover up to 6 devices simultaneously — Windows, Mac, Android, iOS, Linux and routers. One subscription protects your entire household.</p>

<h2>Term Options</h2>
<table>
<thead><tr><th>Term</th><th>Standard Price</th><th>Per Month</th></tr></thead>
<tbody>
<tr><td>1 month</td><td>$12.99</td><td>$12.99</td></tr>
<tr><td>1 year</td><td>$80.29</td><td>$6.69</td></tr>
<tr><td>2 years</td><td>$117.59</td><td>$4.90</td></tr>
</tbody>
</table>
<p>Longer terms cost less per month — the 2-year plan is the best value at $4.90/month.</p>

<h2>Which NordVPN Plan Should You Buy?</h2>
<table>
<thead><tr><th>Your Situation</th><th>Recommended Plan</th></tr></thead>
<tbody>
<tr><td>Just want VPN</td><td>Standard — $80.29 (cheaper than Basic)</td></tr>
<tr><td>Want VPN + ad blocking</td><td>Standard — $80.29</td></tr>
<tr><td>Want VPN + password manager</td><td>Plus — $90.45</td></tr>
<tr><td>Want everything + cloud storage</td><td>Complete — $108.90</td></tr>
<tr><td>Best long-term value</td><td>Standard 2-year — $117.59</td></tr>
</tbody>
</table>

<h2>Frequently Asked Questions</h2>
<h3>What is the difference between NordVPN Standard and Plus?</h3>
<p>Plus adds NordPass password manager. Standard includes VPN + Threat Protection.</p>
<h3>Is NordVPN Basic worth it?</h3>
<p>No — Standard is cheaper and includes Threat Protection, making Basic obsolete.</p>
<h3>How many devices does NordVPN cover?</h3>
<p>All plans cover up to 6 devices simultaneously.</p>
<h3>Is the 2-year plan worth it?</h3>
<p>Yes — $117.59 for 2 years ($4.90/month) is the best value if you are committed to NordVPN.</p>`;
P['nordvpn-plans-explained'] = ['nordvpn-standard-1-year-6-devices', 'nordvpn-plus-1-year-6-devices', 'nordvpn-complete-1-year-6-devices', 'nordvpn-basic-1-year-6-devices'];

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
