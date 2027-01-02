# Search Console Legacy Spam Cleanup Checklist

Use this after deploying the 410 handling.

## Immediate checks

- Confirm these URLs return 410, not 404, 200, or a redirect:
  - `/coronavirus-disease-2019/`
  - `/content-review-712-291074-034456bebd16/`
  - `/आपका-शुरुआती-गाइड-ipl-क्रिके/`
- Test both `https://topantivirussales.com` and `https://www.topantivirussales.com` versions.
- Confirm the canonical host redirects cleanly before or after the 410 response without turning the final response into a 200.

## Google Search Console

- Open Security Issues and confirm there is no active hacked-content warning.
- Open Manual Actions and confirm there is no manual action.
- Use URL Inspection on representative spam URLs.
- After the deployment is live, use Validate/Request Indexing where Google offers it for fixed security or crawl issues.
- Monitor Pages → Not indexed for spikes in 404/410 URLs. That is expected while Google removes the legacy URLs.
- Do not use the Removals tool as a long-term substitute for fixing status codes; use it only for urgent temporary hiding where appropriate.

## Find additional legacy spam

Run these searches periodically:

- `site:topantivirussales.com cricket`
- `site:topantivirussales.com betting`
- `site:topantivirussales.com casino`
- `site:topantivirussales.com coronavirus`
- `site:topantivirussales.com content-review`
- `site:topantivirussales.com hindi`

For every additional confirmed spam URL:

1. Verify that it is not a legitimate current page.
2. Add an exact 410 rule if it does not match an existing pattern.
3. Check whether it has backlinks or traffic before deciding whether any legitimate equivalent should receive a redirect instead.
4. Record the URL, date found, status before, status after, and date Google removed it.

## Weekly monitoring for eight weeks

- Export Search Console indexing and performance data.
- Track the number of indexed spam-like URLs.
- Watch for new unknown URLs being created; new URLs appearing would suggest an active compromise rather than old index residue.
- Review server/deploy logs for unexpected content changes.
- Confirm no suspicious admin users, API keys, deployment hooks, or connected integrations exist in the hosting platform.
