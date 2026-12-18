// Hand-polished content batch 6 (Mar 1-11, 2027 best-of articles).
import fs from 'node:fs';
const fp = 'src/data/guides.json';
const guides = JSON.parse(fs.readFileSync(fp, 'utf8'));
const C = {}; const P = {};

C['best-vpn-for-public-wifi'] = `<p>Public Wi-Fi is inherently unsafe — anyone on the same network can intercept your traffic, inject malware, or impersonate legitimate sites. A VPN encrypts everything, making public networks safe for banking, email and work.</p>
<p>This guide ranks the best VPNs for public Wi-Fi use based on encryption strength, speed, ease of use and price.</p>

<h2>Why Public Wi-Fi Needs a VPN</h2>
<p>When you connect to public Wi-Fi at a coffee shop, airport, hotel or campus, your traffic travels through the network unencrypted (unless the site uses HTTPS). Anyone on the same network can:</p>
<ul>
<li><strong>Intercept your traffic</strong> — see what sites you visit, what you type, what you download</li>
<li><strong>Inject malware</strong> — serve you fake pages or malicious downloads</li>
<li><strong>Impersonate sites</strong> — create fake login pages to steal credentials</li>
<li><strong>Steal session cookies</strong> — hijack your logged-in sessions</li>
</ul>
<p>A VPN creates an encrypted tunnel between your device and the internet — even if someone intercepts the traffic, they see only encrypted data they cannot read.</p>

<h2>What to Look for in a Public Wi-Fi VPN</h2>
<ul>
<li><strong>AES-256 encryption</strong> — military-grade encryption for your traffic</li>
<li><strong>Kill switch</strong> — blocks traffic if the VPN drops, preventing leaks</li>
<li><strong>No-logs policy</strong> — the provider does not record your activity</li>
<li><strong>Fast speeds</strong> — VPN should not slow you down noticeably</li>
<li><strong>Easy apps</strong> — one-click connect on all your devices</li>
</ul>

<h2>Our Top 5 Picks for Public Wi-Fi</h2>

<h3>1. NordVPN Standard — $80.29 (Best Overall)</h3>
<p>NordVPN is the best all-around VPN for public Wi-Fi — fast speeds (NordLynx protocol), strong encryption, kill switch, audited no-logs policy and apps for every device. It covers 6 devices under one license.</p>
<p><strong>Best for:</strong> users who want the best balance of speed, security and reliability.</p>
<p><strong>Price:</strong> $80.29/year for 6 devices.</p>

<h3>2. F-Secure VPN — $64.22 (Best Privacy)</h3>
<p>F-Secure VPN is a privacy-focused VPN from a Finnish security company — it has a strong no-logs policy, uses modern encryption and is headquartered in the EU under GDPR protection. It covers 3 devices.</p>
<p><strong>Best for:</strong> privacy-conscious users who want European data protection.</p>
<p><strong>Price:</strong> $64.22/year for 3 devices.</p>

<h3>3. Heimdal PRO — $36.69 (Best Budget)</h3>
<p>Heimdal PRO is a security suite that includes a VPN — it offers solid encryption and a no-logs policy at a very low price. It is a good budget option for users who want VPN + security tools in one.</p>
<p><strong>Best for:</strong> budget-conscious users who want VPN + security tools.</p>
<p><strong>Price:</strong> $36.69 for 2 years.</p>

<h3>4. Bitdefender Premium VPN — $45.41 (Best Unlimited Devices)</h3>
<p>Bitdefender Premium VPN covers unlimited devices — useful for households or small offices with many devices. It offers solid encryption and a no-logs policy.</p>
<p><strong>Best for:</strong> users who need to cover many devices cheaply.</p>
<p><strong>Price:</strong> $45.41/year for unlimited devices.</p>

<h3>5. NordVPN Plus — $90.45 (Best Threat Protection)</h3>
<p>NordVPN Plus adds Threat Protection — it blocks ads, trackers and malware domains even when the VPN is off. Combined with the VPN, it offers complete protection for public Wi-Fi users.</p>
<p><strong>Best for:</strong> users who want VPN + ad/tracker blocking.</p>
<p><strong>Price:</strong> $90.45/year for 6 devices.</p>

<h2>Comparison Table</h2>
<table>
<thead><tr><th></th><th>NordVPN Standard</th><th>F-Secure VPN</th><th>Heimdal PRO</th><th>Bitdefender Premium VPN</th><th>NordVPN Plus</th></tr></thead>
<tbody>
<tr><td><strong>Price</strong></td><td>$80.29</td><td>$64.22</td><td>$36.69</td><td>$45.41</td><td>$90.45</td></tr>
<tr><td><strong>Devices</strong></td><td>6</td><td>3</td><td>1 PC</td><td>Unlimited</td><td>6</td></tr>
<tr><td><strong>Encryption</strong></td><td>AES-256</td><td>AES-256</td><td>AES-256</td><td>AES-256</td><td>AES-256</td></tr>
<tr><td><strong>Kill switch</strong></td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
<tr><td><strong>No-logs audit</strong></td><td>Yes</td><td>Yes</td><td>Claims</td><td>Claims</td><td>Yes</td></tr>
<tr><td><strong>Speed</strong></td><td>Excellent</td><td>Good</td><td>Moderate</td><td>Good</td><td>Excellent</td></tr>
<tr><td><strong>Best for</strong></td><td>Best overall</td><td>Best privacy</td><td>Best budget</td><td>Best unlimited devices</td><td>Best threat protection</td></tr>
</tbody>
</table>

<h2>Public Wi-Fi Safety Tips</h2>
<ul>
<li><strong>Always use a VPN on public Wi-Fi</strong> — even for "just checking email"</li>
<li><strong>Avoid sensitive transactions</strong> — do not bank or shop on public Wi-Fi without a VPN</li>
<li><strong>Forget the network after use</strong> — prevents auto-connecting to rogue hotspots</li>
<li><strong>Watch for fake login pages</strong> — always verify the URL before entering credentials</li>
<li><strong>Use HTTPS everywhere</strong> — look for the padlock icon; HTTPS encrypts your connection to the site</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Is public Wi-Fi really dangerous?</h3>
<p>Yes — unencrypted public networks expose your traffic to anyone on the same network. A VPN encrypts it.</p>
<h3>Do I need a VPN for home Wi-Fi?</h3>
<p>Not strictly, but it adds privacy from your ISP and protects against router-level attacks.</p>
<h3>What is the best VPN for public Wi-Fi?</h3>
<p>NordVPN — fast, secure, reliable, and works on all devices.</p>
<h3>Can I use a free VPN on public Wi-Fi?</h3>
<p>Free VPNs often log your data, show ads or inject malware — a paid VPN is safer and faster.</p>`;

C['best-budget-vpn-2026'] = `<p>You do not need to spend a fortune on a VPN — the best budget options offer the same encryption and no-logs policies as premium plans at a fraction of the price. The trick is choosing a reputable provider, not the cheapest no-name app.</p>
<p>This guide ranks the best budget VPNs based on price, security, speed and reliability.</p>

<h2>What Makes a VPN "Budget"</h2>
<p>A budget VPN is not necessarily the cheapest — it is the best value. The sweet spot is $3–5/month on a 1–2 year plan from a reputable provider. Below that, you risk free VPNs that monetize your data; above that, you are paying for features most users do not need.</p>

<h2>Our Top 5 Budget VPN Picks</h2>

<h3>1. NordVPN Standard — $80.29 (Best Value)</h3>
<p>NordVPN's 1-year plan at $80.29/year ($6.69/month) for 6 devices is the best value premium VPN — fast speeds, strong encryption, audited no-logs policy and apps for every device. It is not the cheapest, but it is the best value.</p>
<p><strong>Best for:</strong> users who want premium VPN at a reasonable price.</p>
<p><strong>Price:</strong> $80.29/year for 6 devices.</p>

<h3>2. Bitdefender Premium VPN — $45.41 (Best Unlimited Devices)</h3>
<p>Bitdefender Premium VPN at $45.41/year covers unlimited devices — the cheapest way to protect an entire household. It offers solid encryption and a no-logs policy.</p>
<p><strong>Best for:</strong> large households or small offices with many devices.</p>
<p><strong>Price:</strong> $45.41/year for unlimited devices.</p>

<h3>3. HMA Pro VPN — $49.99 (Best Simple Budget)</h3>
<p>HideMyAss Pro VPN at $49.99/year offers unlimited device connections with a simple, beginner-friendly interface. It is a legitimate, safe VPN at a budget price.</p>
<p><strong>Best for:</strong> users who want unlimited devices at a low price.</p>
<p><strong>Price:</strong> $49.99/year for unlimited devices.</p>

<h3>4. F-Secure VPN — $64.22 (Best Privacy Budget)</h3>
<p>F-Secure VPN at $64.22/year for 3 devices offers strong privacy credentials from a Finnish security company — audited no-logs policy, EU data protection and modern encryption.</p>
<p><strong>Best for:</strong> privacy-conscious users on a budget.</p>
<p><strong>Price:</strong> $64.22/year for 3 devices.</p>

<h3>5. Heimdal PRO — $36.69 (Cheapest Option)</h3>
<p>Heimdal PRO at $36.69 for 2 years is the cheapest legitimate VPN+security option — it includes a VPN with solid encryption and a no-logs policy, plus security tools.</p>
<p><strong>Best for:</strong> the absolute tightest budget.</p>
<p><strong>Price:</strong> $36.69 for 2 years.</p>

<h2>Comparison Table</h2>
<table>
<thead><tr><th></th><th>NordVPN Standard</th><th>Bitdefender Premium VPN</th><th>HMA Pro VPN</th><th>F-Secure VPN</th><th>Heimdal PRO</th></tr></thead>
<tbody>
<tr><td><strong>Price</strong></td><td>$80.29</td><td>$45.41</td><td>$49.99</td><td>$64.22</td><td>$36.69</td></tr>
<tr><td><strong>Devices</strong></td><td>6</td><td>Unlimited</td><td>Unlimited</td><td>3</td><td>1 PC</td></tr>
<tr><td><strong>Encryption</strong></td><td>AES-256</td><td>AES-256</td><td>AES-256</td><td>AES-256</td><td>AES-256</td></tr>
<tr><td><strong>No-logs audit</strong></td><td>Yes</td><td>Claims</td><td>Claims</td><td>Yes</td><td>Claims</td></tr>
<tr><td><strong>Speed</strong></td><td>Excellent</td><td>Good</td><td>Moderate</td><td>Good</td><td>Moderate</td></tr>
<tr><td><strong>Best for</strong></td><td>Best value</td><td>Best unlimited devices</td><td>Best simple budget</td><td>Best privacy</td><td>Cheapest</td></tr>
</tbody>
</table>

<h2>Why Free VPNs Are Not Worth It</h2>
<p>Free VPNs monetize your data — they log your activity, inject ads, or sell your information to third parties. Some are outright malware. A $3–5/month paid VPN is safer, faster and more private than any free option.</p>

<h2>Budget VPN Buying Tips</h2>
<ul>
<li><strong>Choose a reputable provider</strong> — established companies with audited no-logs policies</li>
<li><strong>Avoid "lifetime" deals</strong> — they are often scams or unsustainable business models</li>
<li><strong>Check the refund policy</strong> — reputable VPNs offer 30-day money-back guarantees</li>
<li><strong>Look for AES-256 encryption and a kill switch</strong> — minimum security features</li>
<li><strong>Consider device limits</strong> — unlimited devices is better for households</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>What is the cheapest safe VPN?</h3>
<p>NordVPN's long-term plans offer the best value — premium security at budget pricing. Heimdal PRO is the cheapest legitimate option.</p>
<h3>Are free VPNs safe?</h3>
<p>Most free VPNs monetize your data or inject ads. A cheap paid VPN is safer and faster.</p>
<h3>How much should a VPN cost?</h3>
<p>$3–5/month on a 1–2 year plan is the sweet spot for a reputable provider.</p>
<h3>Is a budget VPN as good as premium?</h3>
<p>For basic encryption and privacy, yes — budget VPNs from reputable providers offer the same core security as premium plans.</p>`;

C['best-antivirus-for-iphone'] = `<p>iPhones are inherently more secure than Android — Apple's sandboxing and App Store review make traditional viruses rare. But mobile security apps still add value: anti-phishing, scam detection, Wi-Fi security and theft protection.</p>
<p>This guide ranks the best security options for iPhone users.</p>

<h2>Do iPhones Need Antivirus?</h2>
<p>The short answer: not traditional antivirus. iOS's architecture prevents most malware from executing — apps are sandboxed, the App Store is reviewed, and the system is closed. Traditional viruses that infect Windows PCs essentially do not exist on iPhone.</p>
<p>However, iPhones face different threats:</p>
<ul>
<li><strong>Phishing</strong> — fake texts, emails and websites that steal credentials</li>
<li><strong>Scam calls</strong> — fraudulent calls pretending to be Apple, banks or government</li>
<li><strong>Malicious profiles</strong> — configuration profiles that can intercept traffic</li>
<li><strong>Public Wi-Fi risks</strong> — unencrypted networks expose your traffic</li>
<li><strong>Physical theft</strong> — lost or stolen phones need remote lock/wipe</li>
</ul>
<p>A mobile security app addresses these threats — it is not antivirus, but it is still valuable protection.</p>

<h2>Our Top 5 Picks for iPhone Security</h2>

<h3>1. McAfee Mobile Security — $29.99 (Best Overall)</h3>
<p>McAfee Mobile Security covers iPhone and Android under one license — it includes anti-phishing, scam-call detection, Wi-Fi security scanner, anti-theft (locate/lock/wipe) and privacy protection. It is the most comprehensive iPhone security app.</p>
<p><strong>Best for:</strong> users who want complete mobile security for iPhone + Android.</p>
<p><strong>Price:</strong> $29.99/year for 10 devices.</p>

<h3>2. ESET Mobile Security — $14.01 (Best Lightweight)</h3>
<p>ESET Mobile Security is the most polished and lightweight iPhone security app — it barely impacts battery while providing anti-phishing, anti-theft and app lock. The interface is clean and the premium features are worth the price.</p>
<p><strong>Best for:</strong> users who want top-tier protection without battery drain.</p>
<p><strong>Price:</strong> $14.01/year for 1 device.</p>

<h3>3. Avast Mobile Security — $18.97 (Best Feature Bundle)</h3>
<p>Avast's iPhone app includes antivirus, anti-theft, app lock, photo vault and a VPN — everything in one app. It is slightly heavier than ESET but offers more features for the price.</p>
<p><strong>Best for:</strong> users who want maximum features — VPN, photo vault, app lock.</p>
<p><strong>Price:</strong> $18.97/year for 1 device.</p>

<h3>4. NordVPN — $80.29 (Best Privacy)</h3>
<p>A VPN is the most valuable iPhone security tool — it encrypts your traffic on public Wi-Fi, hides your location and prevents your ISP from seeing what you do. NordVPN has apps for iPhone and covers 6 devices.</p>
<p><strong>Best for:</strong> users who want privacy and public Wi-Fi protection.</p>
<p><strong>Price:</strong> $80.29/year for 6 devices.</p>

<h3>5. Bitdefender Mobile Security — $45.41 (Best VPN + Security)</h3>
<p>Bitdefender Premium VPN covers unlimited devices including iPhone — it offers solid encryption and a no-logs policy. Combined with Bitdefender's security tools, it is a good all-in-one option.</p>
<p><strong>Best for:</strong> users who want VPN + security tools for unlimited devices.</p>
<p><strong>Price:</strong> $45.41/year for unlimited devices.</p>

<h2>Comparison Table</h2>
<table>
<thead><tr><th></th><th>McAfee Mobile Security</th><th>ESET Mobile Security</th><th>Avast Mobile Security</th><th>NordVPN</th><th>Bitdefender Premium VPN</th></tr></thead>
<tbody>
<tr><td><strong>Price</strong></td><td>$29.99</td><td>$14.01</td><td>$18.97</td><td>$80.29</td><td>$45.41</td></tr>
<tr><td><strong>Anti-phishing</strong></td><td>Yes</td><td>Yes</td><td>Yes</td><td>No</td><td>No</td></tr>
<tr><td><strong>Anti-theft</strong></td><td>Yes</td><td>Yes</td><td>Yes</td><td>No</td><td>No</td></tr>
<tr><td><strong>VPN included</strong></td><td>No</td><td>No</td><td>Yes</td><td>Yes — core product</td><td>Yes — core product</td></tr>
<tr><td><strong>App lock</strong></td><td>Yes</td><td>Yes</td><td>Yes</td><td>No</td><td>No</td></tr>
<tr><td><strong>iOS support</strong></td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
<tr><td><strong>Best for</strong></td><td>Best overall</td><td>Best lightweight</td><td>Best features</td><td>Best privacy</td><td>Best unlimited devices</td></tr>
</tbody>
</table>

<h2>iPhone Security Tips Beyond Apps</h2>
<ul>
<li><strong>Keep iOS updated</strong> — Apple releases security patches regularly; delayed updates leave you vulnerable</li>
<li><strong>Use a strong passcode</strong> — a 6-digit passcode is minimum; consider alphanumeric for sensitive data</li>
<li><strong>Enable Find My iPhone</strong> — locate, lock and wipe a lost or stolen device</li>
<li><strong>Review app permissions</strong> — deny location, contacts and microphone access to apps that do not need it</li>
<li><strong>Be careful with links</strong> — phishing texts and emails are the biggest iPhone threat</li>
<li><strong>Use a VPN on public Wi-Fi</strong> — encrypts your traffic on campus, hotel and café networks</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Do iPhones need antivirus?</h3>
<p>Not traditional antivirus — iOS is well-protected. A mobile security app adds anti-phishing and scam protection which is useful.</p>
<h3>What is the best iPhone security app?</h3>
<p>McAfee Mobile Security or Avast Mobile Security — both add anti-phishing, VPN and theft protection.</p>
<h3>Is my iPhone safe without antivirus?</h3>
<p>Mostly yes — the bigger risks are phishing links, scam calls and public Wi-Fi, which a VPN and security app address.</p>
<h3>Should I get a VPN for my iPhone?</h3>
<p>Yes — a VPN encrypts your traffic on public Wi-Fi and adds privacy. NordVPN is the best value.</p>`;

C['best-antivirus-for-freelancers'] = `<p>Freelancers handle client data, contracts, invoices and payment info — a breach can damage your reputation and income. The best freelancer security combines solid antivirus with a VPN and backup discipline at a price that makes sense for a solo business.</p>
<p>This guide ranks the best security options for freelancers and independent workers.</p>

<h2>What Freelancers Need</h2>
<ul>
<li><strong>Strong antivirus</strong> — client data and work files are high-value targets</li>
<li><strong>VPN for public Wi-Fi</strong> — client communications on coffee shop networks need encryption</li>
<li><strong>Ransomware protection</strong> — one attack can destroy client work and reputation</li>
<li><strong>Backup discipline</strong> — regular backups of client work and business documents</li>
<li><strong>Affordable pricing</strong> — solo business budgets are tight</li>
</ul>

<h2>Our Top 5 Picks for Freelancers</h2>

<h3>1. ESET NOD32 Antivirus Home — $29.99 (Best Value)</h3>
<p>ESET NOD32 provides pro-grade protection at freelancer-friendly pricing — top detection scores, lightweight footprint and banking protection. At $29.99/year, it is the cheapest license from a top-tier vendor.</p>
<p><strong>Best for:</strong> freelancers who want maximum protection for minimum cost.</p>
<p><strong>Price:</strong> $29.99/year for 1 device.</p>

<h3>2. NordVPN Standard — $80.29 (Best Privacy)</h3>
<p>A VPN is essential for freelancers who work from cafés, co-working spaces and client sites — it encrypts client communications on public Wi-Fi and hides your activity from your ISP. NordVPN covers 6 devices.</p>
<p><strong>Best for:</strong> freelancers who work remotely and handle sensitive client data.</p>
<p><strong>Price:</strong> $80.29/year for 6 devices.</p>

<h3>3. Malwarebytes Premium — $55.54 (Best Second Scanner)</h3>
<p>Malwarebytes adds a second-opinion scanner that catches adware and PUPs other tools miss — useful for freelancers who download client files, templates and software regularly. It pairs well with Defender or another antivirus.</p>
<p><strong>Best for:</strong> freelancers who download a lot of files and want extra protection.</p>
<p><strong>Price:</strong> $55.54/year for 1 device.</p>

<h3>4. Bitdefender Antivirus Plus — $47.37 (Best All-Rounder)</h3>
<p>Bitdefender Antivirus Plus offers strong protection with a modern interface and Photon AI gaming mode — it will not slow down your work PC during video calls or rendering. It is a good balance of protection and performance.</p>
<p><strong>Best for:</strong> freelancers who need strong protection without performance impact.</p>
<p><strong>Price:</strong> $47.37–49.99/year for 1 device.</p>

<h3>5. ESET NOD32 3-Device — $39.99 (Best Multi-Device)</h3>
<p>ESET NOD32 3-Device covers your work PC, laptop and phone under one license — ideal for freelancers who work across multiple devices. It provides the same excellent protection at a lower per-device cost.</p>
<p><strong>Best for:</strong> freelancers with multiple work devices.</p>
<p><strong>Price:</strong> $39.99/year for 3 devices.</p>

<h2>Comparison Table</h2>
<table>
<thead><tr><th></th><th>ESET NOD32</th><th>NordVPN</th><th>Malwarebytes Premium</th><th>Bitdefender AV Plus</th><th>ESET NOD32 3-Device</th></tr></thead>
<tbody>
<tr><td><strong>Price</strong></td><td>$29.99</td><td>$80.29</td><td>$55.54</td><td>$47.37</td><td>$39.99</td></tr>
<tr><td><strong>Type</strong></td><td>Antivirus</td><td>VPN</td><td>Anti-malware</td><td>Antivirus</td><td>Antivirus</td></tr>
<tr><td><strong>Devices</strong></td><td>1</td><td>6</td><td>1</td><td>1</td><td>3</td></tr>
<tr><td><strong>VPN included</strong></td><td>No</td><td>Yes — core product</td><td>No</td><td>No</td><td>No</td></tr>
<tr><td><strong>Best for</strong></td><td>Best value</td><td>Best privacy</td><td>Best second scanner</td><td>Best all-rounder</td><td>Best multi-device</td></tr>
</tbody>
</table>

<h2>The Freelancer Security Stack</h2>
<p>For complete freelancer protection, combine:</p>
<ul>
<li><strong>ESET NOD32 ($29.99)</strong> — antivirus for your work PC</li>
<li><strong>NordVPN ($80.29)</strong> — VPN for public Wi-Fi and client communications</li>
<li><strong>Malwarebytes Free</strong> — monthly second-opinion scans</li>
<li><strong>Cloud backup</strong> — Google Drive, Dropbox or OneDrive for client work</li>
</ul>
<p>Total cost: ~$110/year for complete protection — less than most single-suite subscriptions.</p>

<h2>Freelancer-Specific Tips</h2>
<ul>
<li><strong>Use a VPN on client sites</strong> — client Wi-Fi is often unsecured</li>
<li><strong>Back up client work regularly</strong> — one ransomware attack can destroy your reputation</li>
<li><strong>Use a password manager</strong> — client credentials and business accounts need unique passwords</li>
<li><strong>Enable 2FA on everything</strong> — email, banking, client portals</li>
<li><strong>Separate business and personal devices</strong> — if possible, use a dedicated work machine</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>What security do freelancers need?</h3>
<p>Antivirus for malware, VPN for public Wi-Fi, and regular backups — the same stack as any small business.</p>
<h3>Is cheap antivirus enough for client work?</h3>
<p>Yes — ESET or Bitdefender provide professional-grade detection at consumer prices.</p>
<h3>Do freelancers need a VPN?</h3>
<p>Yes — client data sent over public Wi-Fi or coffee shops needs encryption. NordVPN is the best value.</p>
<h3>How much should freelancers spend on security?</h3>
<p>$30–110/year depending on needs — ESET NOD32 for antivirus, NordVPN for privacy, Malwarebytes for cleanup.</p>`;

// product overrides
P['best-vpn-for-public-wifi'] = ['nordvpn-standard-1-year-6-devices', 'f-secure-vpn-1-year-3-devices', 'heimdal-pro-2-year-1-pc', 'bitdefender-premium-vpn-1-year-unlimited-devices', 'nordvpn-plus-1-year-6-devices'];
P['best-budget-vpn-2026'] = ['bitdefender-premium-vpn-1-year-unlimited-devices', 'hma-pro-vpn-1-year-unlimited-devices', 'heimdal-pro-2-year-1-pc', 'f-secure-vpn-1-year-3-devices', 'nordvpn-standard-1-year-6-devices'];
P['best-antivirus-for-iphone'] = ['mcafee-mobile-security-1-year-10-android-ios', 'eset-mobile-security-1-year-1-device', 'avast-mobile-security-premium-for-android-1-year-1-device', 'nordvpn-standard-1-year-6-devices', 'bitdefender-premium-vpn-1-year-unlimited-devices'];
P['best-antivirus-for-freelancers'] = ['eset-nod32-antivirus-home-1-year-1-device', 'nordvpn-standard-1-year-6-devices', 'malwarebytes-premium-standard-1-year-1-device', 'bitdefender-antivirus-plus-multiplatform-1-year-1-device', 'eset-nod32-antivirus-home-1-year-3-device'];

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
