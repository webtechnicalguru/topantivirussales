// Hand-polished content batch 4 (Feb 1-11, 2027 articles).
import fs from 'node:fs';
const fp = 'src/data/guides.json';
const guides = JSON.parse(fs.readFileSync(fp, 'utf8'));
const C = {}; const P = {};

C['f-secure-vs-eset'] = `<p>F-Secure and ESET are both Finnish security companies known for lightweight, privacy-respecting products. Both score well in independent tests; both avoid the bloat and data-mining controversies that plague some competitors. The differences come down to product tiers, pricing and platform coverage.</p>
<p>If you are choosing between them, value and feature breadth matter most — both engines are excellent.</p>

<h2>The Short Answer</h2>
<p><strong>ESET offers better value and more options</strong> — a wider range of tiers, lower entry pricing and multi-device licenses. <strong>F-Secure</strong> is a strong pick if privacy and European data protection are your top priorities, but its consumer lineup is narrower and typically priced higher.</p>

<h2>Company Background: Both Finnish, Both Privacy-Focused</h2>
<p>ESET was founded in Bratislava (Slovakia) in 1992 and has grown into one of the most respected antivirus vendors — known for its lightweight engine and strong heuristic detection. It is privately held and has a clean record on user data.</p>
<p>F-Secure was founded in Helsinki, Finland in 1988 — one of the oldest security companies in the world. It is known for its strong privacy stance, European data protection compliance, and antivirus products that have scored well in tests for decades.</p>
<p>Both companies are privacy-respecting — neither sells user data. The choice is about product breadth and price, not trust.</p>

<h2>Detection Quality: Both Excellent</h2>
<p>In AV-TEST and AV-Comparatives evaluations, both ESET and F-Secure achieve top-tier detection scores with minimal false positives. ESET has a slight edge in recent tests — its heuristic engine is particularly strong against zero-day threats — but F-Secure is consistently in the top tier.</p>
<p>For practical purposes, their protection quality is equivalent. You will not go wrong with either engine.</p>

<h2>System Performance: Both Lightweight</h2>
<p>Both ESET and F-Secure are lightweight — they use minimal system resources compared to heavier suites like Norton or McAfee. ESET has a slight edge in raw footprint (under 100MB RAM idle), but F-Secure is also very light.</p>
<p>For older PCs or systems with limited resources, both are excellent choices — this is not a meaningful differentiator between them.</p>

<h2>Features and Pricing Compared</h2>
<table>
<thead><tr><th></th><th>ESET</th><th>F-Secure</th></tr></thead>
<tbody>
<tr><td><strong>Entry price</strong></td><td>$29.99 (NOD32 1-device)</td><td>Typically $40–60+ (Total tier)</td></tr>
<tr><td><strong>Tier options</strong></td><td>NOD32 → Home Security Essential → Premium</td><td>Total → Premium → Ultimate</td></tr>
<tr><td><strong>Multi-device</strong></td><td>Yes — up to 10 devices</td><td>Yes — family plans</td></tr>
<tr><td><strong>VPN included</strong></td><td>No</td><td>Yes — F-Secure VPN on some tiers</td></tr>
<tr><td><strong>Password manager</strong></td><td>Yes — on Premium</td><td>Yes — on Premium+</td></tr>
<tr><td><strong>Banking protection</strong></td><td>Yes — dedicated module</td><td>Yes</td></tr>
<tr><td><strong>Interface</strong></td><td>Minimal, utilitarian</td><td>Modern, polished</td></tr>
</tbody>
</table>

<h2>ESET — The Value and Breadth Leader</h2>
<p>ESET offers the widest range of consumer tiers — from NOD32 Antivirus Home at $29.99 for a single device to Home Security Premium for up to 10 devices with password manager and anti-theft. This lets you pay only for what you need.</p>
<p>The trade-offs: ESET's interface is utilitarian rather than polished, and there is no bundled VPN at any tier. For pure protection per dollar, it is the best value in the industry.</p>
<p><strong>Best for:</strong> users who want maximum flexibility, the lowest entry price, and multi-device coverage options.</p>

<h2>F-Secure — The Privacy and Polish Pick</h2>
<p>F-Secure TOTAL and PREMIUM offer strong protection with a more polished interface and some bundled extras like VPN and password manager on higher tiers. Its Finnish/EU privacy pedigree is strong — data stays in Europe under GDPR protection.</p>
<p>The trade-offs: F-Secure's consumer lineup is narrower, entry pricing is higher than ESET's, and it is less commonly available at discount. You are paying a premium for polish and privacy credentials.</p>
<p><strong>Best for:</strong> privacy-conscious users who want a polished interface and European data protection, and those who specifically want F-Secure's bundled VPN.</p>

<h2>Which Should You Buy?</h2>
<table>
<thead><tr><th>Your situation</th><th>Buy this</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Best value + widest options</td><td>ESET NOD32 / Home Security</td><td>Lower entry price, more tiers</td></tr>
<tr><td>Privacy-first European company</td><td>F-Secure</td><td>Finnish, GDPR-protected data</td></tr>
<tr><td>Cheapest entry license</td><td>ESET NOD32 ($29.99)</td><td>Lowest price from top-tier vendor</td></tr>
<tr><td>Want bundled VPN</td><td>F-Secure Premium+</td><td>Includes F-Secure VPN</td></tr>
<tr><td>Whole-household coverage</td><td>ESET Home Security Premium</td><td>Up to 10 devices</td></tr>
<tr><td>Prefer polished modern interface</td><td>F-Secure</td><td>More refined dashboard</td></tr>
</tbody>
</table>

<h2>The Bottom Line</h2>
<p><strong>Both are excellent choices</strong> — this is one of the closest comparisons in consumer security. ESET offers better value, more tiers and lower pricing; F-Secure offers a more polished interface and stronger European privacy credentials. If you want the best protection per dollar, ESET; if you want polish and EU privacy, F-Secure.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is F-Secure better than ESET?</h3>
<p>Both are top-tier. ESET offers more tiers and better value; F-Secure has a strong privacy pedigree and more polished interface.</p>
<h3>Are F-Secure and ESET the same company?</h3>
<p>No — they are separate companies (F-Secure is Finnish, ESET is Slovak) that compete in the same space.</p>
<h3>Which is lighter on my PC?</h3>
<p>Both are lightweight; ESET has a slight edge in minimal resource usage.</p>
<h3>Does F-Secure include a VPN?</h3>
<p>Yes — F-Secure VPN is included on Premium and higher tiers. ESET does not include a VPN.</p>`;

C['lifelock-vs-norton-360'] = `<p>LifeLock and Norton 360 with LifeLock are closely related — Norton owns LifeLock, and the technology is essentially the same. The real question is not "which is better" but "which packaging makes more sense for your needs": standalone LifeLock for identity protection only, or Norton 360 with LifeLock bundled with antivirus and VPN.</p>
<p>This guide breaks down what each option actually includes and who should buy which.</p>

<h2>The Short Answer</h2>
<p><strong>If you need antivirus too, Norton 360 Deluxe with LifeLock Select is the best value</strong> — you get antivirus + VPN + identity protection for less than buying them separately. <strong>Standalone LifeLock</strong> only makes sense if you want identity protection without antivirus, or need higher-tier coverage than the Norton bundle offers.</p>

<h2>What LifeLock Actually Does</h2>
<p>LifeLock is an identity theft protection service — it monitors your personal information (SSN, credit reports, bank accounts, addresses) for signs of fraud, alerts you to suspicious activity, and helps restore your identity if theft occurs. It does not protect your devices from malware — that is what antivirus does.</p>
<p>LifeLock comes in three tiers:</p>
<ul>
<li><strong>Standard</strong> — basic credit monitoring and alerts</li>
<li><strong>Advantage</strong> — adds credit score tracking, bank account monitoring and up to $1M theft insurance</li>
<li><strong>Ultimate Plus</strong> — adds credit report 3-bureau monitoring, investment account alerts, social media monitoring and up to $1M+ insurance</li>
</ul>

<h2>Norton 360 with LifeLock — The Bundle</h2>
<p>Norton 360 Deluxe with LifeLock Select at $99.99/year for 5 devices bundles antivirus, VPN, password manager, cloud backup AND LifeLock Select identity protection into one subscription. This is significantly cheaper than buying LifeLock separately ($113.80+/year for Standard alone).</p>
<p>The trade-offs: LifeLock Select is the entry-level identity protection — it does not include the full 3-bureau credit monitoring of LifeLock Ultimate Plus. If you need maximum identity coverage, standalone LifeLock may be necessary.</p>

<h2>Pricing Compared</h2>
<table>
<thead><tr><th>Product</th><th>Price</th><th>Includes</th></tr></thead>
<tbody>
<tr><td>Norton 360 Deluxe + LifeLock Select (5 devices)</td><td>$99.99/yr</td><td>AV + VPN + backup + LifeLock Select</td></tr>
<tr><td>Norton 360 Standard (1 device)</td><td>$49.99/yr</td><td>AV + VPN + password manager</td></tr>
<tr><td>LifeLock Standard (1 adult)</td><td>$113.80/yr</td><td>Identity protection only</td></tr>
<tr><td>LifeLock Advantage (1 adult)</td><td>$219.40/yr</td><td>Enhanced identity monitoring</td></tr>
<tr><td>LifeLock Ultimate Plus (1 adult)</td><td>$309.85/yr</td><td>Maximum identity protection</td></tr>
</tbody>
</table>

<h2>Which Should You Buy?</h2>
<table>
<thead><tr><th>Your situation</th><th>Buy this</th><th>Price</th></tr></thead>
<tbody>
<tr><td>Need AV + VPN + basic identity protection</td><td>Norton 360 Deluxe + LifeLock Select</td><td>$99.99</td></tr>
<tr><td>Only want identity monitoring</td><td>LifeLock Standard</td><td>$113.80</td></tr>
<tr><td>Want maximum identity coverage</td><td>LifeLock Ultimate Plus</td><td>$309.85</td></tr>
<tr><td>Best bundle value</td><td>Norton 360 Deluxe + LifeLock Select</td><td>$99.99</td></tr>
<tr><td>Already have antivirus</td><td>LifeLock Standard or Advantage</td><td>$113.80–219.40</td></tr>
<tr><td>Family needing identity protection</td><td>Norton 360 Deluxe + LifeLock (5 devices)</td><td>$99.99</td></tr>
</tbody>
</table>

<h2>Do You Actually Need LifeLock?</h2>
<p>LifeLock is worth it if you:</p>
<ul>
<li>Have a high credit score or significant assets to protect</li>
<li>Have been a victim of identity theft before</li>
<li>Handle sensitive financial data regularly</li>
<li>Want proactive monitoring rather than reactive alerts</li>
</ul>
<p>It is probably overkill if you have minimal online accounts, no significant assets, and practice good security hygiene (strong passwords, 2FA, credit freezes).</p>

<h2>The Bottom Line</h2>
<p><strong>Norton 360 Deluxe with LifeLock Select is the best value</strong> for most users who want both antivirus and identity protection — $99.99/year for 5 devices with AV + VPN + backup + basic identity monitoring. Standalone LifeLock only makes sense if you need higher-tier identity coverage or already have antivirus.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is LifeLock the same as Norton?</h3>
<p>LifeLock is owned by Norton's parent company (Gen Digital). Norton 360 Premium includes LifeLock Select protection.</p>
<h3>Do I need LifeLock if I have antivirus?</h3>
<p>They protect different things — antivirus stops malware, LifeLock monitors identity theft. Many users benefit from both via a bundle.</p>
<h3>Which is cheaper?</h3>
<p>Norton 360 Deluxe with LifeLock Select ($99.99) is cheaper than buying LifeLock Standard alone ($113.80) and includes antivirus + VPN.</p>
<h3>Is LifeLock worth it?</h3>
<p>For users with significant assets or identity theft history, yes. For minimal-risk users, good security habits may be sufficient.</p>`;

C['watchdog-vs-malwarebytes'] = `<p>WatchDog and Malwarebytes are both anti-malware specialists rather than full antivirus suites. Both focus on detecting and removing infections — the difference is in detection depth, remediation tools and reputation.</p>
<p>Malwarebytes is the industry standard; WatchDog is a legitimate but less proven alternative. Here is an honest comparison.</p>

<h2>The Short Answer</h2>
<p><strong>Malwarebytes is the safer, more proven choice for most users</strong> — larger threat database, more independent testing, and a stronger reputation. <strong>WatchDog</strong> can be effective and is significantly cheaper, but it has a smaller reputation and less independent validation.</p>

<h2>What Each Product Does</h2>
<h3>Malwarebytes — The Industry Standard</h3>
<p>Malwarebytes has the largest threat intelligence database of any consumer anti-malware tool — it detects and removes malware, adware, PUPs, trojans, ransomware and spyware. Its free version is the gold standard for second-opinion scans; Premium adds real-time protection and scheduled scans.</p>
<p>The trade-offs: it is more expensive than WatchDog, and it is an anti-malware tool rather than a full antivirus suite — no firewall, parental controls or backup.</p>
<h3>WatchDog — The Budget Alternative</h3>
<p>WatchDog Anti-Malware uses a multi-engine approach — it scans with several detection engines to catch threats that single-engine tools miss. It is significantly cheaper than Malwarebytes and offers both on-demand and real-time protection.</p>
<p>The trade-offs: smaller threat database, less independent testing, and a less established reputation. It is legitimate but not as proven as Malwarebytes.</p>

<h2>Head-to-Head Comparison</h2>
<table>
<thead><tr><th></th><th>Malwarebytes Premium</th><th>WatchDog Anti-Malware</th></tr></thead>
<tbody>
<tr><td><strong>Price (1-year)</strong></td><td>$55.41–55.54 (1–3 devices)</td><td>$29.99 (1 PC) / $27.18 (2-year)</td></tr>
<tr><td><strong>Detection approach</strong></td><td>Single large database + heuristics</td><td>Multi-engine scanning</td></tr>
<tr><td><strong>Threat database</strong></td><td>Largest in industry</td><td>Smaller, less proven</td></tr>
<tr><td><strong>Real-time protection</strong></td><td>Yes — Premium</td><td>Yes</td></tr>
<tr><td><strong>Independent testing</strong></td><td>Extensive — AV-TEST, AV-Comparatives</td><td>Limited</td></tr>
<tr><td><strong>Reputation</strong></td><td>Industry standard</td><td>Legitimate but less known</td></tr>
<tr><td><strong>Best for</strong></td><td>Proven reliability</td><td>Budget multi-engine scanning</td></tr>
</tbody>
</table>

<h2>Malwarebytes — The Proven Choice</h2>
<p>Malwarebytes Premium Standard at $55.54/year for 1 device or $55.41 for 3 devices offers the strongest anti-malware protection available — the largest threat database, real-time protection, scheduled scans and ransomware defense.</p>
<p>The trade-offs: it costs roughly double WatchDog, and it is an anti-malware tool rather than a full suite — no firewall or parental controls. For most users, the premium is worth the proven reliability.</p>
<p><strong>Best for:</strong> users who want the most trusted anti-malware tool, and anyone who has been infected and needs reliable cleanup.</p>

<h2>WatchDog — The Budget Multi-Engine Option</h2>
<p>WatchDog Anti-Malware at $29.99/year for 1 PC or $27.18 for 2 years offers multi-engine scanning at roughly half the price of Malwarebytes. It is a legitimate product with real-time protection.</p>
<p>The trade-offs: smaller threat database, less independent testing, and a less established reputation. It may catch threats Malwarebytes misses (multi-engine approach) but also may miss threats Malwarebytes catches (smaller database).</p>
<p><strong>Best for:</strong> budget-conscious users who want multi-engine scanning and accept a less proven product.</p>

<h2>Which Should You Buy?</h2>
<table>
<thead><tr><th>Your situation</th><th>Buy this</th><th>Price</th></tr></thead>
<tbody>
<tr><td>Best-proven anti-malware tool</td><td>Malwarebytes Premium</td><td>$55.54</td></tr>
<tr><td>Budget multi-engine scanning</td><td>WatchDog Anti-Malware</td><td>$29.99</td></tr>
<tr><td>Second-opinion scanner</td><td>Malwarebytes (more trusted)</td><td>$55.54</td></tr>
<tr><td>Real-time protection needed</td><td>Malwarebytes Premium</td><td>$55.54</td></tr>
<tr><td>Tightest budget</td><td>WatchDog Anti-Malware</td><td>$27.18–29.99</td></tr>
<tr><td>Already infected PC</td><td>Malwarebytes (best cleanup)</td><td>$55.54</td></tr>
</tbody>
</table>

<h2>The Bottom Line</h2>
<p><strong>Malwarebytes is the better choice for most users</strong> — proven reliability, largest threat database, industry-standard reputation. WatchDog is a legitimate budget alternative with a multi-engine approach, but it is less proven and has a smaller threat database. If you can afford Malwarebytes, it is the safer choice.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is WatchDog as good as Malwarebytes?</h3>
<p>Malwarebytes has a larger threat database and more independent testing. WatchDog is legitimate but less proven.</p>
<h3>Can I use WatchDog with Malwarebytes?</h3>
<p>It is not recommended to run two anti-malware real-time tools together — pick one.</p>
<h3>Which removes infections better?</h3>
<p>Malwarebytes is the industry standard for malware removal and second-opinion scans.</p>
<h3>Is WatchDog safe to use?</h3>
<p>Yes — WatchDog is legitimate software, though it is less established than Malwarebytes.</p>`;

C['iolo-vs-ccleaner'] = `<p>System cleanup tools promise faster PCs, but most of what they do Windows already does — clear temp files, manage startup programs, remove browser cache. Iolo System Mechanic and CCleaner are the two best-known names, but they take very different approaches: CCleaner is a lightweight cleaner, while Iolo is a full PC utility suite.</p>
<p>The honest truth: neither will transform a slow PC, but both can help with basic maintenance — if used correctly.</p>

<h2>The Short Answer</h2>
<p><strong>CCleaner is the lighter, safer choice for basic cleanup</strong> — it does one thing (clean temp files and browser junk) and does it well. <strong>Iolo System Mechanic</strong> makes sense only if you want an all-in-one utility suite with registry repair and security tools — but accept the upsell-heavy interface and minimal real benefit from registry cleaning.</p>

<h2>What These Tools Actually Do</h2>
<p>Most "PC optimizer" tools do three things:</p>
<ol>
<li><strong>Delete temp files and caches</strong> — browser cache, Windows temp files, log files. This frees some disk space but rarely improves speed noticeably.</li>
<li><strong>Manage startup programs</strong> — disable programs that launch at boot. This is the most impactful feature — fewer startup items means faster boot times.</li>
<li><strong>"Registry cleaning"</strong> — remove orphaned registry entries. This is mostly marketing — Windows manages the registry well, and aggressive cleaning can actually cause problems.</li>
</ol>
<p>Neither tool performs magic — the real speed gains come from removing startup programs and freeing disk space, which both tools handle adequately.</p>

<h2>CCleaner — The Lightweight Cleaner</h2>
<p>CCleaner Professional at $27.37/year for 1 PC or $46.61 for 3 PCs is a lightweight tool that cleans browser cache, temp files, startup items and download history. It is simple, fast and does not bog down your system.</p>
<p>The trade-offs: it only does cleanup — no registry repair, no security tools, no optimization suite. For users who just want basic cleaning, it is the better choice.</p>
<p><strong>Best for:</strong> users who want simple, safe temp-file and browser cleanup without extras.</p>

<h2>Iolo System Mechanic — The All-in-One Suite</h2>
<p>Iolo System Mechanic at $59.99/year for 10 PCs bundles cleanup, registry repair, driver updates, password management and security tools into one suite. It is more comprehensive than CCleaner but also more aggressive with upsells.</p>
<p>The trade-offs: the interface pushes upgrades constantly, registry cleaning offers minimal real benefit, and the "optimization" features are mostly cosmetic. For users who want everything in one place, it is convenient; for users who want simple cleaning, it is overkill.</p>
<p><strong>Best for:</strong> users who want an all-in-one utility suite and accept the upsell-heavy interface.</p>

<h2>Feature Comparison</h2>
<table>
<thead><tr><th></th><th>CCleaner Professional</th><th>Iolo System Mechanic</th></tr></thead>
<tbody>
<tr><td><strong>Price (1-year)</strong></td><td>$27.37 (1 PC) / $46.61 (3 PC)</td><td>$59.99 (10 PC)</td></tr>
<tr><td><strong>Temp file cleanup</strong></td><td>Yes — browser + system</td><td>Yes</td></tr>
<tr><td><strong>Startup manager</strong></td><td>Yes</td><td>Yes</td></tr>
<tr><td><strong>Registry cleaning</strong></td><td>Basic</td><td>Yes — more aggressive</td></tr>
<tr><td><strong>Driver updater</strong></td><td>No</td><td>Yes</td></tr>
<tr><td><strong>Password manager</strong></td><td>No</td><td>Yes</td></tr>
<tr><td><strong>Security tools</strong></td><td>No</td><td>Yes — anti-spyware, firewall</td></tr>
<tr><td><strong>Upsell prompts</strong></td><td>Minimal</td><td>Heavy</td></tr>
<tr><td><strong>System impact</strong></td><td>Very light</td><td>Moderate</td></tr>
</tbody>
</table>

<h2>Do You Even Need a Cleaner?</h2>
<p>For most users, Windows' built-in Disk Cleanup and Storage Sense handle temp files adequately. The main benefit of a third-party cleaner is convenience — automatic scheduling, browser-specific cleaning and a simpler interface.</p>
<p>If your PC is slow, the real culprits are usually startup programs, malware, or insufficient RAM — not temp files. A cleaner helps with the first two; antivirus handles the second.</p>

<h2>Which Should You Buy?</h2>
<table>
<thead><tr><th>Your situation</th><th>Buy this</th><th>Price</th></tr></thead>
<tbody>
<tr><td>Lightweight temp-file cleanup</td><td>CCleaner Professional</td><td>$27.37</td></tr>
<tr><td>Just want safe basic cleaning</td><td>CCleaner Professional</td><td>$27.37</td></tr>
<tr><td>Want all-in-one utility suite</td><td>Iolo System Mechanic</td><td>$59.99</td></tr>
<tr><td>Need registry + security bundled</td><td>Iolo System Mechanic</td><td>$59.99</td></tr>
<tr><td>Cover multiple PCs cheaply</td><td>Iolo System Mechanic 10-PC</td><td>$59.99</td></tr>
<tr><td>Hate upsell prompts</td><td>CCleaner</td><td>$27.37</td></tr>
</tbody>
</table>

<h2>The Bottom Line</h2>
<p><strong>CCleaner is the better choice for most users</strong> — lighter, safer, cheaper, and does the one thing people actually need (cleanup) without upsell pressure. Iolo System Mechanic is only worth it if you specifically want an all-in-one suite with registry repair and security tools — but the registry cleaning offers minimal real benefit and the interface is upsell-heavy.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is CCleaner safe to use?</h3>
<p>Yes — CCleaner is legitimate and safe when downloaded from ccleaner.com. Avoid third-party download sites.</p>
<h3>Does registry cleaning actually speed up a PC?</h3>
<p>Minimal — Windows manages the registry well. The real speed gains come from removing startup programs and temp files.</p>
<h3>Which is cheaper?</h3>
<p>CCleaner Professional is typically cheaper than Iolo System Mechanic for comparable features.</p>
<h3>Do I need a PC cleaner at all?</h3>
<p>Not strictly — Windows' built-in tools handle most cleanup. A third-party cleaner adds convenience and automation.</p>`;

// product overrides
P['f-secure-vs-eset'] = ['eset-nod32-antivirus-home-1-year-1-device', 'eset-home-security-essential-1-year-1-device', 'eset-home-security-premium-1-year-10-device', 'f-secure-vpn-1-year-3-devices'];
P['lifelock-vs-norton-360'] = ['norton-360-deluxe-with-lifelock-select-1-year-5-device', 'lifelock-standard-by-norton-1-year-1-adult', 'lifelock-advantage-by-norton-1-year-1-adult', 'norton-360-standard-1-year-1-device'];
P['watchdog-vs-malwarebytes'] = ['malwarebytes-premium-standard-1-year-1-device', 'malwarebytes-premium-standard-1-year-3-device', 'watchdog-anti-malware-1-year-1-pc', 'watchdog-anti-malware-2-year-1-pc'];
P['iolo-vs-ccleaner'] = ['ccleaner-professional-1-year-1-pc', 'ccleaner-professional-plus-1-year-3-pc', 'iolo-system-mechanic-1-year-10-pc', 'iolo-system-shield-antivirus-antispyware-1-year-10-pc'];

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
