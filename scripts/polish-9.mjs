// Hand-polished content batch 9 (Apr 12-22, 2027 how-to articles).
import fs from 'node:fs';
const fp = 'src/data/guides.json';
const guides = JSON.parse(fs.readFileSync(fp, 'utf8'));
const C = {}; const P = {};

C['how-to-protect-against-ransomware'] = `<p>Ransomware is the most destructive malware category — it encrypts your files and demands payment to restore them. Paying the ransom does not guarantee recovery and funds criminal enterprises. The only reliable defense is prevention through layered protection.</p>
<p>This guide walks through the exact steps to protect yourself against ransomware.</p>

<h2>Step 1: Install Reliable Antivirus with Ransomware Protection</h2>
<p>Not all antivirus includes real ransomware protection — you need behavioral detection that blocks encryption attempts, not just signature scanning. Look for products with explicit ransomware shields:</p>
<ul>
<li><strong>Bitdefender Total Security</strong> — includes ransomware remediation that can roll back encrypted files automatically ($79.99/5 devices)</li>
<li><strong>ESET NOD32</strong> — HIPS behavior monitoring blocks suspicious encryption activity ($29.99)</li>
<li><strong>Norton 360 Deluxe</strong> — includes ransomware protection plus cloud backup ($59.99/5 devices)</li>
<li><strong>Malwarebytes Premium</strong> — strong ransomware detection ($55.54)</li>
</ul>
<p>Avoid free antivirus for ransomware protection — most lack the behavioral engines needed to catch modern strains.</p>

<h2>Step 2: Enable Automatic Backups</h2>
<p>Backups are your insurance — even if ransomware encrypts everything, you restore from backup instead of paying. Follow the 3-2-1 rule:</p>
<ul>
<li><strong>3 copies</strong> of important data</li>
<li><strong>2 different media</strong> (cloud + external drive)</li>
<li><strong>1 offsite copy</strong> (cloud storage)</li>
</ul>
<p>Use Windows File History or OneDrive/Google Drive for automatic backups. Test restores periodically — an untested backup may not work when you need it.</p>

<h2>Step 3: Keep Everything Updated</h2>
<p>Most ransomware enters through unpatched vulnerabilities. Enable automatic Windows updates, update your browser, and keep your antivirus definitions current. Enable automatic updates in your security software settings.</p>

<h2>Step 4: Disable Macros and Be Skeptical of Attachments</h2>
<p>Most ransomware spreads through malicious email attachments — usually Office documents with macros. Disable macros in Word and Excel by default, and never enable macros in unexpected files. Verify sender identity before opening attachments, even from known contacts.</p>

<h2>Step 5: Limit User Privileges</h2>
<p>Ransomware running as a standard user can only encrypt files that user can access. Create a separate administrator account for system changes and use a standard account for daily work. This limits the blast radius of any infection.</p>

<h2>Step 6: Enable Windows Controlled Folder Access</h2>
<p>Windows 10/11 includes Controlled Folder Access — it blocks unauthorized apps from modifying protected folders. Enable it in Windows Security → Virus & threat protection → Ransomware protection. It is free and blocks most ransomware attempts.</p>

<h2>If You Are Infected</h2>
<ol>
<li><strong>Disconnect immediately</strong> — unplug Ethernet, disable Wi-Fi to prevent spread</li>
<li><strong>Do not pay</strong> — payment does not guarantee recovery and funds crime</li>
<li><strong>Identify the strain</strong> — check nomoreransom.org for free decryption tools</li>
<li><strong>Restore from backup</strong> — the cleanest recovery path</li>
<li><strong>Scan with Malwarebytes</strong> — remove residual infection after recovery</li>
</ol>

<h2>Frequently Asked Questions</h2>
<h3>Will Windows Defender protect against ransomware?</h3>
<p>Defender has basic ransomware protection but lacks the dedicated behavioral engines of paid suites like Bitdefender or ESET.</p>
<h3>Is paying the ransom ever worth it?</h3>
<p>No — payment does not guarantee recovery and funds criminal activity. Use backups instead.</p>
<h3>Can ransomware affect Macs?</h3>
<p>Yes — Mac ransomware exists (e.g., ThiefQuest). Bitdefender and Malwarebytes offer Mac versions.</p>
<h3>How do I know if I am infected?</h3>
<p>Files get renamed extensions (.locked, .encrypted), a ransom note appears, and files cannot be opened. Disconnect immediately.</p>`;
P['how-to-protect-against-ransomware'] = ['bitdefender-total-security-1-year-5-device', 'eset-nod32-antivirus-home-1-year-1-device', 'norton-360-deluxe-2026-1-year-5-device', 'malwarebytes-premium-standard-1-year-1-device'];

C['signs-antivirus-license-expired'] = `<p>An expired antivirus license leaves your computer completely unprotected — most software stops working entirely when the subscription ends. Knowing the signs lets you renew before a gap leaves you vulnerable.</p>
<p>This guide covers how to tell if your antivirus license expired and what to do about it.</p>

<h2>Signs Your Antivirus License Has Expired</h2>
<ul>
<li><strong>"License expired" warnings</strong> — the antivirus shows alerts in the system tray or notification area</li>
<li><strong>Protection disabled</strong> — real-time scanning stops; the shield icon turns red or disappears</li>
<li><strong>Updates stopped</strong> — virus definitions no longer update, leaving you vulnerable to new threats</li>
<li><strong>Pop-up ads</strong> — some antivirus nag you to renew with aggressive pop-ups</li>
<li><strong>Grace period ended</strong> — most licenses have a 30-day grace period, then protection stops entirely</li>
</ul>

<h2>What Happens When Your License Expires</h2>
<table>
<thead><tr><th>Time Since Expiry</th><th>What Happens</th></tr></thead>
<tbody>
<tr><td>0–30 days</td><td>Grace period — protection may still work but warnings appear</td></tr>
<tr><td>30–60 days</td><td>Real-time protection stops; manual scans may still work</td></tr>
<tr><td>60+ days</td><td>Software may revert to free tier or stop functioning entirely</td></tr>
</tbody>
</table>
<p>During any gap without protection, your computer is vulnerable to malware, phishing and ransomware — every day unprotected increases risk.</p>

<h2>How to Check Your License Status</h2>
<p>Most antivirus shows license status in its main window — look for "License" or "Subscription" in settings. Alternatively, run a manual scan — if the scan fails or shows "trial expired," your license has lapsed.</p>

<h2>What to Do When It Expires</h2>
<ol>
<li><strong>Renew immediately</strong> — every day unprotected is a risk</li>
<li><strong>Buy from authorized resellers</strong> — get genuine keys at 30–60% off retail</li>
<li><strong>Consider switching</strong> — an expired license is a chance to switch to a better or cheaper product</li>
<li><strong>Set a renewal reminder</strong> — add the expiry date to your calendar</li>
</ol>

<h2>Best Renewal Options</h2>
<p>If your current license expired, consider these proven alternatives:</p>
<ul>
<li><strong>ESET NOD32 ($29.99)</strong> — cheapest top-tier option if switching</li>
<li><strong>McAfee Antivirus ($39.99)</strong> — budget-friendly renewal</li>
<li><strong>Bitdefender Antivirus Plus ($47.37)</strong> — premium protection at fair price</li>
<li><strong>AVG Internet Security ($49.99)</strong> — multi-device coverage</li>
</ul>

<h2>Prevention Tips</h2>
<ul>
<li><strong>Enable auto-renewal</strong> — most vendors offer automatic renewal</li>
<li><strong>Set calendar reminders</strong> — 30 days before expiry</li>
<li><strong>Buy multi-year licenses</strong> — 2–3 year terms cost less per year and reduce renewal hassle</li>
<li><strong>Keep receipts</strong> — you need your license key to reactivate</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Can I still use my PC if antivirus expired?</h3>
<p>Yes, but you are completely unprotected — every download, email and website visit is a risk.</p>
<h3>Does Windows Defender protect me if my antivirus expires?</h3>
<p>Defender provides basic protection — it is better than nothing but lacks dedicated ransomware protection and advanced features.</p>
<h3>How long is the grace period?</h3>
<p>Most vendors offer 30 days of grace period after expiry before protection stops.</p>
<h3>Should I renew or switch?</h3>
<p>If satisfied, renew — if not, expiry is a chance to switch to a better product at a discount.</p>`;
P['signs-antivirus-license-expired'] = ['eset-nod32-antivirus-home-1-year-1-device', 'mcafee-antivirus-1-year-1-pc', 'bitdefender-antivirus-plus-multiplatform-1-year-1-device', 'avg-internet-security-1-year-1-pc'];

C['how-to-uninstall-antivirus-completely'] = `<p>Simply uninstalling antivirus often leaves behind drivers, registry entries and leftover files that can conflict with new security software. A clean removal is essential before installing a different antivirus.</p>
<p>This guide walks through the complete removal process for Windows.</p>

<h2>Why Clean Removal Matters</h2>
<p>Antivirus installs low-level drivers and system hooks that standard uninstallation may miss. Leftover components can cause conflicts with new antivirus, reduce performance, or leave security gaps. A clean removal ensures your new antivirus installs without issues.</p>

<h2>Step 1: Uninstall from Windows Settings</h2>
<ol>
<li>Open <strong>Settings → Apps → Installed apps</strong></li>
<li>Find your antivirus and click <strong>Uninstall</strong></li>
<li>Follow the uninstaller prompts — some require a restart</li>
</ol>

<h2>Step 2: Run the Vendor's Removal Tool</h2>
<p>Most antivirus vendors provide dedicated removal tools that clean leftovers:</p>
<ul>
<li><strong>ESET</strong> — ESET Uninstaller in Safe Mode</li>
<li><strong>Norton</strong> — Norton Remove and Reinstall tool</li>
<li><strong>McAfee</strong> — McAfee Consumer Product Removal (MCPR) tool</li>
<li><strong>Avast/AVG</strong> — Avast Clear removal tool</li>
<li><strong>Bitdefender</strong> — Bitdefender Uninstall Tool</li>
</ul>
<p>Download the tool from the vendor's official site, run it in Safe Mode, and restart when prompted.</p>

<h2>Step 3: Clean Leftover Files</h2>
<p>After the removal tool, check for leftovers:</p>
<ul>
<li><strong>Program Files</strong> — delete the antivirus folder if it remains</li>
<li><strong>ProgramData</strong> — remove leftover data folders</li>
<li><strong>AppData</strong> — delete user-specific folders in Local and Roaming</li>
<li><strong>Registry</strong> — use a registry cleaner or manually remove HKLM and HKCU entries (advanced users only)</li>
</ul>
<p>Alternatively, use a dedicated cleaner like CCleaner or Iolo System Mechanic to remove leftovers automatically.</p>

<h2>Step 4: Restart and Verify</h2>
<p>Restart your PC and verify the antivirus is completely gone — check Task Manager for running processes, Startup tab for auto-start entries, and Services for background services. Remove any remnants.</p>

<h2>Step 5: Install New Antivirus</h2>
<p>Once removal is complete, install your new antivirus — it will install cleanly without conflicts. Run a full system scan immediately to check for any issues the old antivirus missed.</p>

<h2>Common Mistakes to Avoid</h2>
<ul>
<li><strong>Skipping Safe Mode</strong> — removal tools work best in Safe Mode</li>
<li><strong>Ignoring restarts</strong> — some removals require multiple restarts</li>
<li><strong>Deleting registry manually</strong> — only do this if you know what you are doing</li>
<li><strong>Installing two antivirus</strong> — never run two antivirus simultaneously; they conflict</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Can I have two antivirus installed?</h3>
<p>No — running two antivirus causes conflicts, false positives and performance issues. Always remove the old one first.</p>
<h3>Do I need a removal tool?</h3>
<p>Yes — standard uninstall leaves drivers and registry entries. Vendor removal tools clean these up.</p>
<h3>What if removal fails?</h3>
<p>Boot into Safe Mode and run the removal tool again. If it still fails, use a dedicated cleanup tool like Iolo System Mechanic.</p>
<h3>How long does clean removal take?</h3>
<p>15–30 minutes including restarts — do not rush it.</p>`;
P['how-to-uninstall-antivirus-completely'] = ['eset-nod32-antivirus-home-1-year-1-device', 'malwarebytes-premium-standard-1-year-1-device', 'iolo-system-mechanic-professional-3-year-1-device'];

C['do-you-need-antivirus-on-chromebook'] = `<p>Chromebooks run ChromeOS — a locked-down operating system that is inherently more secure than Windows or Mac. But "more secure" does not mean "unhackable" — and whether you need antivirus depends on how you use it.</p>
<p>This guide explains what protection Chromebooks actually need.</p>

<h2>Why Chromebooks Are Different</h2>
<p>ChromeOS uses a verified boot process, sandboxed apps and automatic updates — traditional viruses that infect Windows essentially cannot run on ChromeOS. The operating system design prevents most malware from executing.</p>
<p>However, Chromebooks are not immune to all threats:</p>
<ul>
<li><strong>Phishing</strong> — fake login pages and scam emails still work on Chromebooks</li>
<li><strong>Malicious extensions</strong> — compromised Chrome extensions can steal data</li>
<li><strong>Public Wi-Fi risks</strong> — unencrypted networks expose your traffic</li>
<li><strong>Account compromise</strong> — stolen Google credentials give access to everything</li>
<li><strong>Physical theft</strong> — a stolen Chromebook needs remote lock/wipe</li>
</ul>

<h2>Do You Need Antivirus on a Chromebook?</h2>
<p>The honest answer: <strong>traditional antivirus is unnecessary on ChromeOS</strong> — the architecture prevents most malware from running. Instead, you need:</p>
<ul>
<li><strong>Google account security</strong> — 2FA and strong password are essential</li>
<li><strong>A VPN for public Wi-Fi</strong> — encrypts your traffic on campus, café and hotel networks</li>
<li><strong>Careful browsing</strong> — phishing is the biggest Chromebook threat</li>
<li><strong>Extension management</strong> — only install extensions from trusted developers</li>
</ul>

<h2>What Actually Protects a Chromebook</h2>
<table>
<thead><tr><th>Threat</th><th>Protection</th><th>Cost</th></tr></thead>
<tbody>
<tr><td>Malware/viruses</td><td>ChromeOS sandboxing — built-in</td><td>Free</td></tr>
<tr><td>Phishing</td><td>Careful browsing + Google Safe Browsing</td><td>Free</td></tr>
<tr><td>Public Wi-Fi</td><td>VPN</td><td>$45–80/year</td></tr>
<tr><td>Account theft</td><td>2FA + strong password</td><td>Free</td></tr>
<tr><td>Malicious extensions</td><td>Only install trusted extensions</td><td>Free</td></tr>
<tr><td>Theft</td><td>Find My Device + remote lock</td><td>Free</td></tr>
</tbody>
</table>

<h2>The One Thing You Should Get: A VPN</h2>
<p>The most valuable security tool for a Chromebook is a VPN — it encrypts your traffic on public Wi-Fi (where Chromebooks are most vulnerable), hides your activity from your ISP and protects your Google account credentials.</p>
<p><strong>Best options:</strong></p>
<ul>
<li><strong>NordVPN ($80.29)</strong> — best overall, covers 6 devices including your Chromebook and phone</li>
<li><strong>Bitdefender Premium VPN ($45.41)</strong> — unlimited devices, cheapest option</li>
<li><strong>F-Secure VPN ($64.22)</strong> — privacy-focused, EU company</li>
</ul>
<p>A VPN covers your Chromebook, phone and other devices — one subscription protects everything.</p>

<h2>Chromebook Security Checklist</h2>
<ol>
<li><strong>Enable 2FA on your Google account</strong> — the most important security step</li>
<li><strong>Use a strong, unique password</strong> — never reuse passwords</li>
<li><strong>Install a VPN</strong> — for public Wi-Fi protection</li>
<li><strong>Only install trusted extensions</strong> — review permissions carefully</li>
<li><strong>Keep ChromeOS updated</strong> — automatic updates are enabled by default</li>
<li><strong>Enable Find My Device</strong> — locate and wipe a stolen Chromebook</li>
<li><strong>Be careful with links</strong> — phishing is the biggest Chromebook threat</li>
</ol>

<h2>Frequently Asked Questions</h2>
<h3>Can Chromebooks get viruses?</h3>
<p>Traditional viruses essentially cannot run on ChromeOS — the sandboxed architecture prevents it. Phishing and malicious extensions are the real risks.</p>
<h3>Should I install antivirus on my Chromebook?</h3>
<p>No — ChromeOS is inherently protected. A VPN is more valuable for public Wi-Fi protection.</p>
<h3>What is the best security for a Chromebook?</h3>
<p>2FA on your Google account, a VPN for public Wi-Fi, and careful browsing — antivirus is unnecessary.</p>
<h3>Do Chromebooks need a VPN?</h3>
<p>Yes — a VPN encrypts your traffic on public Wi-Fi and protects your Google account. NordVPN is the best value.</p>`;
P['do-you-need-antivirus-on-chromebook'] = ['nordvpn-standard-1-year-6-devices', 'bitdefender-premium-vpn-1-year-unlimited-devices', 'f-secure-vpn-1-year-3-devices'];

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
