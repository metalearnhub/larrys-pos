# Larry's POS

Mobile point of sale for **Larry's Specialty Sandwich House** (Dasmariñas, Cavite).

- Single-page app (`index.html`), no build step. Deploys as a static site on Vercel.
- Data lives in Supabase (`lp_rows`, `lp_config`, `lp_secrets`), reachable only through RPC functions that check the shop passcode (and the admin PIN for admin actions). The key in the page is the public publishable key.
- Sales save on the phone first and sync every few seconds, so a weak signal never loses an order.
