# Wedding Pass Project (Next.js) - Starter Scaffold

This repository is a starter scaffold for a Wedding Invitation website with Apple Wallet (.pkpass) integration.
It includes frontend pages using Next.js and backend API routes (Node) with a **pkpass generation stub**.

## What is included
- Next.js pages: Home, Templates, Create Invitation form, Invitation page
- API endpoints:
  - POST /api/orders  -> create an order (stores in local JSON DB)
  - GET  /api/invite/[id] -> show invite data
  - GET  /api/invite/[id]/pass -> returns a generated .pkpass (stub)
- Simple admin page at /admin to list invitations (local JSON)
- `lib/pkpass.js` contains guidance and stub code for generating signed .pkpass files.
- README with steps to run and Apple Developer instructions.

## How to run locally (development)
1. Install Node.js (v18+ recommended)
2. Run `npm install`
3. Run `npm run dev`
4. Open http://localhost:3000

## Apple Wallet notes
- To produce a real `.pkpass` you must:
  1. Have an Apple Developer account
  2. Create a Pass Type ID in your developer account
  3. Download the Pass Type ID certificate (.p12) and the Apple Worldwide Developer Relations (WWDR) certificate
  4. Convert the .p12 to a PEM private key and certificate as needed
  5. Provide the certificate and key to the server (or store securely) to sign `.pkpass` files

See `lib/pkpass.js` for code examples (using `passkit-generator` or `node-pkpass`). This scaffold includes a stub that returns a simple generated file (unsigned) for testing.

## What I can do next
- Implement full pass signing flow (you must upload the .p12 or provide Apple cert)
- Add payment gateway integration (Stripe) for paid invitations
- Deploy to Vercel / Render / DigitalOcean (I can provide deployment config)

If you want me to continue and produce the **fully working Node pkpass signing flow**, reply **"continue"** and provide:
- Do you prefer `passkit-generator` or `node-pkpass`? (I will default to `passkit-generator`)
- Optionally upload your `.p12` Apple Pass certificate (or provide steps to create it).
