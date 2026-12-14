// Adds a unique FAQ block (visible content + FAQPage schema source) to every
// category in categories.json. Answers use real store facts only.
import fs from 'node:fs';

const file = 'src/data/categories.json';
const cats = JSON.parse(fs.readFileSync(file, 'utf8'));

function faqsFor(c) {
  const name = c.name;
  const isBrand = !['home-users', 'business'].includes(c.slug);
  const brandQ = isBrand ? name : 'antivirus and security software';

  const list = [
    {
      q: `Is ${brandQ} software genuine and safe to buy online?`,
      a: `Yes. Every license sold on Top Antivirus Sales is a genuine digital license sourced through legitimate distribution channels. Keys activate through the official ${isBrand ? name : 'software'} portal or account system — never through keygens or cracked installers. We're an independent reseller with a published business address, refund policy and reseller certificate.`,
    },
    {
      q: `How do I activate my ${isBrand ? name : ''} license after purchase?`,
      a: `Your license key arrives by email within ~15 minutes of payment, along with step-by-step activation instructions. Install the official software from the brand's website, choose "I have a license key" during setup, and paste your key. Most activations complete in under a minute.`,
    },
    {
      q: `Does this work in the USA and Canada?`,
      a: `Yes — all licenses on this site are valid for customers in the United States and Canada. Some product lines are region-specific; the exact region is stated on each product page and in your delivery email. If you're unsure which version applies to you, contact us before ordering.`,
    },
    {
      q: `What is your refund policy?`,
      a: `We offer a 30-day refund window for licenses that are unused, unactivated and unredeemed. If a key doesn't work or you ordered the wrong plan, contact us with your order number and we'll make it right — typically by replacement or refund to your original payment method.`,
    },
    {
      q: `How long does delivery take?`,
      a: `Digital delivery is instant — license keys are emailed within approximately 15 minutes of payment confirmation, 24/7. Check your spam/junk folder if it doesn't arrive, and add contact@topantivirussales.com to your contacts for future orders.`,
    },
  ];

  if (isBrand) {
    list.splice(3, 0, {
      q: `How many devices does a ${name} license cover?`,
      a: `It depends on the specific plan — ${name} licenses on this site range from single-device options to multi-device and unlimited-device plans. Check the "Coverage" line on each product page, or filter by device count when comparing options. Multi-device plans are usually the best value for households.`,
    });
  } else {
    list.splice(3, 0, {
      q: `How do I choose the right plan for my devices?`,
      a: `Count every internet-connected device first — PCs, Macs, phones and tablets. Single-device licenses suit one computer; 3–5 device plans fit couples and small families; 10-device or unlimited plans cover large households and home offices. Our <a href="/guides/antivirus-for-multiple-devices/">device-count guide</a> walks through the math.`,
    });
  }
  return list;
}

for (const c of cats) {
  c.faqs = faqsFor(c);
}
fs.writeFileSync(file, JSON.stringify(cats, null, 2) + '\n');
console.log(`Added FAQs to ${cats.length} categories`);
