// Hand-polished content batch 3 (Jan 18-28, 2027 articles).
import fs from 'node:fs';
const fp = 'src/data/guides.json';
const guides = JSON.parse(fs.readFileSync(fp, 'utf8'));
const C = {}; const P = {};

C['eset-vs-avg'] = `<p>ESET and AVG represent two different approaches to budget antivirus. ESET is the minimalist performance pick — a tiny footprint, top detection scores, and a focus on doing one thing perfectly. AVG is the feature-rich familiar brand — a game mode, web shield, do-not-disturb mode and a friendlier interface, backed by the Avast/Gen Digital family.</p>
<p>The choice is between maximum efficiency and maximum features at a budget price.</p>

<h2>The Short Answer</h2>
<p><strong>ESET is the better buy for most users</strong> — better detection at a lower price with a much lighter footprint. <strong>AVG Internet Security</strong> makes sense if you specifically want its game mode, web shield and multi-device bundle at a familiar brand price.</p>

<h2>Detection Quality: ESET Scores Higher</h2>
<p>ESET consistently achieves top-tier scores in AV-TEST and AV-Comparatives — its heuristic engine is particularly strong against zero-day threats and fileless malware. It is one of the most respected detection engines in the industry.</p>
<p>AVG's detection is very good — it shares technology with Avast — but it has scored slightly lower in recent tests. For most users the difference is small; for high-risk users (frequent downloads, public Wi-Fi, sensitive work), ESET's edge matters.</p>

<h2>System Performance: ESET Is Much Lighter</h2>
<p>ESET uses under 100MB of RAM at idle and barely registers during scans — it is the lightest top-tier antivirus on the market. On an older PC or a system with limited resources, this is a significant advantage.</p>
<p>AVG is reasonably light but noticeably heavier than ESET — it runs more background services and its real-time protection has a larger footprint. For modern PCs this is manageable; for older hardware, ESET is clearly better.</p>

<h2>Features Compared</h2>
<table>
<thead><tr><th></th><th>ESET NOD32 / Home Security</th><th>AVG Internet Security</th></tr></thead>
<tbody>
<tr><td><strong>Entry price</strong></td><td>$29.99 (NOD32 1-device)</td><td>$49.99 (1 PC)</td></tr>
<tr><td><strong>Multi-device</strong></td><td>NOD32 10-Device — $78.17</td><td>10-Device — $79.99</td></tr>
<tr><td><strong>VPN included</strong></td><td>No</td><td>No (Ultimate tier has it)</td></tr>
<tr><td><strong>Game mode</strong></td><td>Yes — basic</td><td>Yes — Do Not Disturb</td></tr>
<tr><td><strong>Web shield</strong></td><td>Yes — anti-phishing</td><td>Yes — blocks malicious sites</td></tr>
<tr><td><strong>Platform coverage</strong></td><td>Windows (Mac/Android separate)</td><td>Windows + Mac + Android</td></tr>
<tr><td><strong>Interface</strong></td><td>Minimal, utilitarian</td><td>Friendly, familiar</td></tr>
</tbody>
</table>

<h2>ESET — The Performance and Value Champion</h2>
<p>ESET NOD32 Antivirus Home at $29.99 is the cheapest license from any top-tier security vendor — remarkable value. It provides complete real-time protection, anti-phishing, banking protection and ransomware defense with virtually no system impact.</p>
<p>The trade-offs: ESET's interface is utilitarian rather than polished, parental controls are basic, and there is no bundled VPN. For pure protection per dollar, it is the best value in the industry.</p>
<p><strong>Best for:</strong> users who want maximum protection for minimum money, older PCs, and anyone who values performance.</p>

<h2>AVG — The Feature-Rich Budget Pick</h2>
<p>AVG Internet Security at $49.99 for 1 PC or $79.99 for 10 devices offers solid protection with a friendly interface, game mode, web shield and do-not-disturb mode. It covers Windows, Mac and Android under one license — convenient for mixed-device households.</p>
<p>The trade-offs: detection is very good but not ESET's level, the system footprint is heavier, and the entry price is $20 higher than ESET NOD32. You are paying more for features and familiarity.</p>
<p><strong>Best for:</strong> users who want a familiar brand with a game mode and multi-device coverage.</p>

<h2>Which Should You Buy?</h2>
<table>
<thead><tr><th>Your situation</th><th>Buy this</th><th>Price</th></tr></thead>
<tbody>
<tr><td>Best value overall</td><td>ESET NOD32</td><td>$29.99</td></tr>
<tr><td>Older or low-spec PC</td><td>ESET — much lighter</td><td>$29.99+</td></tr>
<tr><td>Want game mode + web shield</td><td>AVG Internet Security</td><td>$49.99</td></tr>
<tr><td>Cover Windows + Mac + Android</td><td>AVG (one license, all platforms)</td><td>$79.99</td></tr>
<tr><td>Prefer familiar big-brand UI</td><td>AVG</td><td>$49.99</td></tr>
<tr><td>Best protection per dollar</td><td>ESET NOD32</td><td>$29.99</td></tr>
</tbody>
</table>

<h2>The Bottom Line</h2>
<p><strong>ESET is the better buy for most users</strong> — better detection at a lower price with a much lighter footprint. AVG makes sense if you specifically want its game mode, web shield and multi-device bundle at a familiar brand price. For pure protection per dollar, ESET is hard to beat.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is ESET better than AVG?</h3>
<p>For detection quality and system performance, yes — ESET consistently outscores AVG in tests while using fewer resources and costing less.</p>
<h3>Does AVG include a VPN?</h3>
<p>Some AVG/Avast Ultimate tiers bundle a VPN; standard AVG Internet Security does not.</p>
<h3>Can I use ESET and AVG together?</h3>
<p>No — uninstall AVG completely before installing ESET to avoid engine conflicts.</p>
<h3>Which is cheaper?</h3>
<p>ESET NOD32 at $29.99 vs AVG Internet Security at $49.99 — ESET is significantly cheaper at entry level.</p>`;

C['norton-vs-avast'] = `<p>Norton and Avast are both owned by Gen Digital — the same parent company — yet they are positioned very differently. Norton is the premium all-in-one suite: antivirus, VPN, password manager, cloud backup and identity protection stacked into one subscription. Avast is the lighter, more affordable option that still includes a genuinely useful VPN.</p>
<p>The choice is whether Norton's extra features are worth the higher price — or whether Avast gives you everything you actually need for less.</p>

<h2>The Short Answer</h2>
<p><strong>Avast Premium Security offers better value for most users</strong> — comparable protection plus a full unlimited-data VPN at a lower price than Norton 360 Deluxe. <strong>Norton 360</strong> is worth the premium only if you specifically need cloud backup or LifeLock identity protection.</p>

<h2>Same Engine, Different Packaging</h2>
<p>Because Norton and Avast share the same parent company, their core detection engines are closely related — protection quality is comparable. The differences are in what surrounds that engine:</p>
<ul>
<li><strong>Norton adds:</strong> cloud backup (10–75GB), LifeLock identity monitoring, a more polished (but upsell-heavy) interface</li>
<li><strong>Avast adds:</strong> SecureLine VPN with unlimited data, cleanup tools, a lighter system footprint</li>
</ul>
<p>You are not choosing between "good" and "bad" protection — you are choosing which bundle of extras fits your needs and budget.</p>

<h2>Feature Comparison</h2>
<table>
<thead><tr><th></th><th>Avast Premium Security</th><th>Norton 360 Deluxe</th></tr></thead>
<tbody>
<tr><td><strong>Price (1-year)</strong></td><td>$55.99 (1 PC)</td><td>$59.99 (3 devices)</td></tr>
<tr><td><strong>VPN included</strong></td><td>Yes — unlimited data</td><td>Yes — unlimited on Deluxe+</td></tr>
<tr><td><strong>Cloud backup</strong></td><td>No</td><td>50GB</td></tr>
<tr><td><strong>Password manager</strong></td><td>Yes</td><td>Yes</td></tr>
<tr><td><strong>Identity protection</strong></td><td>Basic</td><td>LifeLock Select</td></tr>
<tr><td><strong>System impact</strong></td><td>Lighter</td><td>Heavier</td></tr>
<tr><td><strong>Upsell prompts</strong></td><td>Some</td><td>More aggressive</td></tr>
</tbody>
</table>

<h2>Avast Premium Security — The Value Pick</h2>
<p>Avast Premium Security at $55.99 includes antivirus, firewall, SecureLine VPN (unlimited data), password manager, ransomware shield and cleanup tools. The VPN alone would cost $40–60/year separately — bundling it makes Avast genuinely good value.</p>
<p>The weaknesses: Avast shows more upsell prompts than Norton, the interface pushes "Avast Ultimate" upgrades, and it lacks cloud backup entirely. For users who already have cloud storage (Google Drive, iCloud, OneDrive), the missing backup is a non-issue.</p>

<h2>Norton 360 — The Everything Bundle</h2>
<p>Norton 360 Deluxe at $59.99 covers 3 devices and adds 50GB cloud backup plus LifeLock Select identity protection. If you want your files backed up automatically and your identity monitored, Norton is the only one of the two that offers it.</p>
<p>The weaknesses: Norton is heavier on system resources, the interface is more aggressive with upsells, and its VPN — while functional — is not as fast or feature-rich as Avast's SecureLine or a dedicated VPN like NordVPN.</p>

<h2>Which Should You Buy?</h2>
<table>
<thead><tr><th>Your situation</th><th>Buy this</th><th>Price</th></tr></thead>
<tbody>
<tr><td>Want best value with VPN</td><td>Avast Premium Security</td><td>$55.99</td></tr>
<tr><td>Need cloud backup included</td><td>Norton 360 Deluxe</td><td>$59.99</td></tr>
<tr><td>Identity theft protection matters</td><td>Norton 360 Premium + LifeLock</td><td>$99.99+</td></tr>
<tr><td>Older PC, want lighter software</td><td>Avast Premium Security</td><td>$55.99</td></tr>
<tr><td>Already pay for cloud storage</td><td>Avast Premium Security</td><td>$55.99 — backup is redundant</td></tr>
<tr><td>Want the most polished experience</td><td>Norton 360 Deluxe</td><td>$59.99</td></tr>
</tbody>
</table>

<h2>A Note on the VPN</h2>
<p>Both bundled VPNs are "good enough" for casual use — browsing, streaming, basic privacy. If you are a heavy VPN user (streaming, torrenting, frequent public Wi-Fi), neither bundled option compares to a dedicated service like NordVPN ($80.29/year for 6 devices). In that case, Avast Premium + NordVPN still costs less than Norton Premium and gives you a better VPN.</p>

<h2>The Bottom Line</h2>
<p><strong>Avast Premium Security wins on value</strong> — you get comparable protection plus a better VPN for less money. Norton 360 Deluxe is the right choice only if cloud backup or LifeLock identity protection genuinely matters to you. For most households, Avast Premium Security is the smarter buy.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is Norton better than Avast?</h3>
<p>They share an engine, so protection is similar. Norton adds backup and identity protection; Avast adds a VPN at lower cost.</p>
<h3>Are Norton and Avast the same company?</h3>
<p>Yes — both are owned by Gen Digital (formerly NortonLifeLock).</p>
<h3>Which is cheaper?</h3>
<p>Avast Premium Security is typically the cheaper option for comparable device coverage.</p>
<h3>Can I switch from Norton to Avast?</h3>
<p>Yes — uninstall Norton completely first, reboot, then install Avast. Never run two real-time engines at once.</p>`;

C['malwarebytes-vs-bitdefender'] = `<p>Malwarebytes and Bitdefender are complementary rather than competitors. Bitdefender is a complete antivirus suite — real-time protection, firewall, parental controls and a polished dashboard. Malwarebytes is an anti-malware specialist — a focused tool that catches what suites miss: adware, PUPs, trojans and advanced threats.</p>
<p>Understanding this difference is the key: you either want a complete suite, or you want a specialist that pairs with your existing protection.</p>

<h2>The Short Answer</h2>
<p><strong>Bitdefender is the better primary antivirus</strong> — a complete suite with real-time protection, firewall and parental controls. <strong>Malwarebytes Premium</strong> is the better specialist — the strongest anti-malware scanner for catching infections that Bitdefender or Defender miss.</p>

<h2>What Each Product Does</h2>
<h3>Bitdefender — The Complete Suite</h3>
<p>Bitdefender Total Security is a full security suite: real-time antivirus, firewall, parental controls, secure browser and webcam protection. It is designed to be your only security purchase — replace everything else and Bitdefender handles it all.</p>
<p>The trade-offs: no bundled VPN, no password manager, no backup — and a higher price than standalone antivirus. It is a pure security product.</p>
<h3>Malwarebytes — The Anti-Malware Specialist</h3>
<p>Malwarebytes focuses on one thing: finding and removing malware. Its detection database is the largest of any consumer security product, and it excels at catching adware, PUPs, trojans and advanced threats that traditional antivirus misses.</p>
<p>Malwarebytes Premium adds real-time protection and scheduled scans. It does not include a firewall, parental controls or backup — it is purely an anti-malware tool.</p>

<h2>Head-to-Head Comparison</h2>
<table>
<thead><tr><th></th><th>Bitdefender Total Security</th><th>Malwarebytes Premium</th></tr></thead>
<tbody>
<tr><td><strong>Type</strong></td><td>Full security suite</td><td>Anti-malware specialist</td></tr>
<tr><td><strong>Price (1-year)</strong></td><td>$79.99 (5 devices)</td><td>$55.41–55.54 (1–3 devices)</td></tr>
<tr><td><strong>Real-time protection</strong></td><td>Yes — full suite</td><td>Yes — Premium</td></tr>
<tr><td><strong>Firewall</strong></td><td>Yes</td><td>No</td></tr>
<tr><td><strong>Parental controls</strong></td><td>Yes — best-in-class</td><td>No</td></tr>
<tr><td><strong>Malware detection depth</strong></td><td>Excellent</td><td>Best-in-class</td></tr>
<tr><td><strong>System impact</strong></td><td>Light (Photon AI)</td><td>Very light</td></tr>
<tr><td><strong>Best paired with</strong></td><td>Nothing — it is complete</td><td>Windows Defender or another AV</td></tr>
</tbody>
</table>

<h2>When Bitdefender Makes Sense</h2>
<p>Bitdefender is the right choice if you want a single subscription that covers everything — antivirus, firewall, parental controls and webcam protection. It is especially good for families who need granular controls and for users who want a polished, modern interface.</p>
<p>The Total Security tier at $79.99 for 5 devices is the sweet spot for most families — strong protection plus the best parental controls on the market.</p>

<h2>When Malwarebytes Makes Sense</h2>
<p>Malwarebytes is the right choice in two scenarios:</p>
<ol>
<li><strong>You already have antivirus</strong> (Windows Defender or another suite) and want a second-opinion scanner that catches what the first one misses. Malwarebytes Premium runs alongside Defender without conflict.</li>
<li><strong>You got infected</strong> and need the best tool to clean up — Malwarebytes is the industry standard for malware removal.</li>
</ol>
<p>The free version is also excellent as a periodic second-opinion scanner — run it monthly alongside your primary antivirus for an extra layer of confidence.</p>

<h2>The Best Setup for Most Users</h2>
<p>For most people, the strongest setup is:</p>
<ul>
<li><strong>Bitdefender Total Security</strong> as your primary suite for complete protection</li>
<li><strong>Malwarebytes Free</strong> as a monthly second-opinion scanner</li>
</ul>
<p>This gives you two-engine protection — Bitdefender for real-time defense and Malwarebytes for deep periodic scans — for less than most premium suites alone.</p>

<h2>Which Should You Buy?</h2>
<table>
<thead><tr><th>Your situation</th><th>Buy this</th><th>Price</th></tr></thead>
<tbody>
<tr><td>Want a complete suite</td><td>Bitdefender Total Security 5-Device</td><td>$79.99</td></tr>
<tr><td>Family needing parental controls</td><td>Bitdefender Total Security</td><td>$79.99</td></tr>
<tr><td>Already have Defender, want second scanner</td><td>Malwarebytes Premium</td><td>$55.54</td></tr>
<tr><td>Frequent infections from downloads</td><td>Malwarebytes Premium</td><td>$55.54</td></tr>
<tr><td>Best value two-engine setup</td><td>Bitdefender + Malwarebytes Free</td><td>$79.99/yr</td></tr>
<tr><td>Tightest budget</td><td>Malwarebytes Free + Defender</td><td>Free</td></tr>
</tbody>
</table>

<h2>The Bottom Line</h2>
<p>These are not really competitors — they serve different purposes. <strong>Bitdefender is the better primary antivirus</strong> for complete suite protection. <strong>Malwarebytes is the better specialist</strong> for catching infections that other scanners miss. Most users benefit from Bitdefender as primary + Malwarebytes as a monthly second-opinion scan.</p>

<h2>Frequently Asked Questions</h2>
<h3>Can Malwarebytes replace Bitdefender?</h3>
<p>No — Malwarebytes is anti-malware focused; it lacks suite features like a firewall and parental controls. Bitdefender covers more ground as a primary suite.</p>
<h3>Do I need both Malwarebytes and Bitdefender?</h3>
<p>Not necessarily — Bitdefender alone is sufficient for most users. Malwarebytes is a useful second scanner for periodic deep checks.</p>
<h3>Which is cheaper?</h3>
<p>Malwarebytes Premium Standard starts around $55; Bitdefender entry is around $47 for a full suite.</p>
<h3>Is Malwarebytes good as a second opinion?</h3>
<p>Yes — it is the gold standard for second-opinion scans, catching adware and PUPs that other scanners miss.</p>`;

C['nordvpn-vs-hide-my-ass'] = `<p>NordVPN and HideMyAss (HMA) are both established consumer VPNs, but they have diverged significantly. NordVPN has become the benchmark for consumer VPNs — consistently topping speed tests, unblocking streaming services and maintaining a strong privacy reputation. HMA remains a decent budget option with a simpler interface, but it has not kept pace with the leaders.</p>
<p>If you are choosing between them, speed, streaming reliability and privacy matter more than the small upfront price difference.</p>

<h2>The Short Answer</h2>
<p><strong>NordVPN is the better VPN for almost everyone</strong> — faster speeds, better streaming unblocking, stronger privacy credentials and more features. <strong>HideMyAss</strong> is acceptable only if you find it significantly cheaper and only need basic VPN functionality.</p>

<h2>Speed: NordVPN Is Consistently Faster</h2>
<p>In independent speed tests (Ookla, AV-TEST, BroadbandNow), NordVPN consistently ranks among the fastest consumer VPNs — it uses the NordLynx protocol (WireGuard-based) that delivers near-native speeds on most connections.</p>
<p>HMA is noticeably slower — it uses older protocols and has not invested in speed optimization. For streaming, gaming or large downloads, NordVPN's speed advantage is significant.</p>

<h2>Streaming: NordVPN Unblocks More</h2>
<p>NordVPN reliably unblocks Netflix, Hulu, Disney+, BBC iPlayer and most other streaming services — it actively maintains specialized servers for this purpose and quickly adapts when services block IPs.</p>
<p>HMA can unblock some services but is less consistent — Netflix and other platforms frequently detect and block HMA servers. If streaming is a priority, NordVPN is the clear choice.</p>

<h2>Privacy: NordVPN Has Stronger Credentials</h2>
<p>NordVPN has undergone multiple independent audits of its no-logs policy — auditors verified that no user activity data is stored. It uses RAM-only servers (data wiped on reboot) and is headquartered in Panama (outside surveillance alliances).</p>
<p>HMA is owned by Avast/Gen Digital — a company with a history of data collection controversies. While HMA claims a no-logs policy, its privacy credentials are less proven than NordVPN's. For privacy-conscious users, this matters.</p>

<h2>Features Compared</h2>
<table>
<thead><tr><th></th><th>NordVPN Standard</th><th>HMA Pro VPN</th></tr></thead>
<tbody>
<tr><td><strong>Price (1-year)</strong></td><td>$80.29 (6 devices)</td><td>$49.99 (unlimited devices)</td></tr>
<tr><td><strong>Speed</strong></td><td>Excellent — NordLynx</td><td>Moderate</td></tr>
<tr><td><strong>Streaming unblocking</strong></td><td>Excellent — all major services</td><td>Limited — inconsistent</td></tr>
<tr><td><strong>No-logs audit</strong></td><td>Yes — multiple independent audits</td><td>Claims no-logs, less proven</td></tr>
<tr><td><strong>Kill switch</strong></td><td>Yes</td><td>Yes</td></tr>
<tr><td><strong>Devices</strong></td><td>6</td><td>Unlimited</td></tr>
<tr><td><strong>Specialty servers</strong></td><td>Yes — P2P, double VPN, Onion</td><td>Basic</td></tr>
<tr><td><strong>Parent company</strong></td><td>Independent (Panama)</td><td>Avast/Gen Digital</td></tr>
</tbody>
</table>

<h2>NordVPN — The Performance and Privacy Leader</h2>
<p>NordVPN Standard at $80.29/year for 6 devices offers the best combination of speed, security and features. It includes threat protection, double VPN, Onion over VPN, dedicated IP options and the fastest protocols in the industry.</p>
<p>The trade-offs: it costs more than HMA, and the interface — while polished — has more features than some users need. For most users, the extra $30/year is worth the speed and reliability.</p>
<p><strong>Best for:</strong> everyone who wants a fast, reliable, private VPN — especially streaming users and privacy-conscious users.</p>

<h2>HideMyAss — The Budget Unlimited Option</h2>
<p>HMA Pro VPN at $49.99/year offers unlimited device connections — useful for large households or small businesses. It is a legitimate, safe VPN with a simple interface.</p>
<p>The trade-offs: slower speeds, inconsistent streaming unblocking, weaker privacy credentials (owned by Avast), and fewer features. You are trading performance and privacy for a lower price and unlimited devices.</p>
<p><strong>Best for:</strong> users who need to cover many devices cheaply and only need basic VPN functionality.</p>

<h2>Which Should You Buy?</h2>
<table>
<thead><tr><th>Your situation</th><th>Buy this</th><th>Price</th></tr></thead>
<tbody>
<tr><td>Best overall VPN</td><td>NordVPN Standard</td><td>$80.29</td></tr>
<tr><td>Streaming Netflix/Hulu/Disney+</td><td>NordVPN</td><td>$80.29</td></tr>
<tr><td>Fastest speeds</td><td>NordVPN</td><td>$80.29</td></tr>
<tr><td>Privacy-conscious user</td><td>NordVPN (audited no-logs)</td><td>$80.29</td></tr>
<tr><td>Unlimited devices needed</td><td>HMA Pro VPN</td><td>$49.99</td></tr>
<tr><td>Tightest budget</td><td>HMA Pro VPN</td><td>$49.99</td></tr>
</tbody>
</table>

<h2>The Bottom Line</h2>
<p><strong>NordVPN is the better VPN for almost everyone</strong> — faster, better for streaming, stronger privacy, more features. HMA is acceptable only if you need unlimited devices at the lowest price and do not care about speed or streaming. For most users, the extra $30/year for NordVPN is easily worth it.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is NordVPN better than HideMyAss?</h3>
<p>Yes — NordVPN is faster, unblocks more streaming services and has stronger privacy credentials.</p>
<h3>Is HideMyAss safe?</h3>
<p>HMA is legitimate and safe, though its privacy record is less proven than NordVPN's.</p>
<h3>Which VPN is cheaper?</h3>
<p>HMA is often cheaper on entry plans; NordVPN's long-term plans offer the best value long-term.</p>
<h3>Can I use both NordVPN and HMA?</h3>
<p>You can install both, but only one VPN should run at a time — they conflict if both are active.</p>`;

// product overrides
P['eset-vs-avg'] = ['eset-nod32-antivirus-home-1-year-1-device', 'eset-nod32-antivirus-home-1-year-10-device', 'avg-internet-security-1-year-1-pc', 'avg-internet-security-1-year-10-devices'];
P['norton-vs-avast'] = ['avast-premium-security-1-year-1-pc', 'norton-360-standard-1-year-1-device', 'avast-ultimate-1-year-1-pc', 'norton-360-deluxe-2026-1-year-5-device'];
P['malwarebytes-vs-bitdefender'] = ['bitdefender-total-security-1-year-5-device', 'bitdefender-antivirus-plus-multiplatform-1-year-1-device', 'malwarebytes-premium-standard-1-year-1-device', 'malwarebytes-premium-standard-1-year-3-device'];
P['nordvpn-vs-hide-my-ass'] = ['nordvpn-standard-1-year-6-devices', 'nordvpn-standard-2-year-6-devices', 'hma-pro-vpn-1-year-unlimited-devices', 'nordvpn-plus-1-year-6-devices'];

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
