# Safire
streetwear clothing brand

## Local Checkout Setup (Single Stripe Payment for Full Cart)

1. Install dependencies:

	npm install

2. Create your env file:

	cp .env.example .env

3. Add your Stripe keys in `.env`:

	STRIPE_SECRET_KEY=sk_live_or_sk_test_key_here
	STRIPE_PUBLISHABLE_KEY=pk_live_or_pk_test_key_here

4. Start the app:

	npm start

5. Open:

	http://localhost:4242

Checkout now creates one Stripe Checkout Session for the full cart total and the frontend redirects with Stripe.js `redirectToCheckout({ sessionId })`.

## Marking a sample sold out

Sample inventory is not tracked automatically. After a sample sells, add `soldOut: true` to that sample's entry in `js/sample-sale.js`. For example, add it to the `mesh-black` entry to mark the black medium mesh sample sold out. Increase the `js/sample-sale.js?v=...` version in `index.html`, `product.html`, and `cart.html` so browsers load the update, then deploy both the storefront and the Netlify checkout function.

The site shows a sold-out badge and blocks new checkouts after the updated frontend and checkout backend are deployed. Samples are limited to one per variant in each checkout. This does not reserve stock across customers or cancel existing Stripe sessions, so simultaneous shoppers can still buy the same sample until inventory is managed by a shared service.
