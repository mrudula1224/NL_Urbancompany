# Return Lab

A Next.js discovery workspace and customer-side home-care reflection prototype based on the Urban Company consumer-growth brief.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and add your OpenAI API key.
3. Run `npm run dev` and open http://localhost:3000.

`OPENAI_MODEL` is optional and defaults to `gpt-4o-mini`. The key is only read by the server route at `/api/analyze`; it is never sent to the browser. No database is used. Workspace entries are stored in this browser's `localStorage` and can be exported as JSON.

When an analysis is submitted, the text and its context are sent through the server to the OpenAI API. The saved copy remains in localStorage. Add an API key only in `.env.local`; never put it in client code.

## Workflows

- **Discovery engine:** paste permitted public excerpts and analyze behavioral signals, counterevidence, caveats, and next questions. The app does not fetch or scrape sources. Sample excerpts are illustrative workflow examples, not findings.
- **Interview synthesis:** analyze anonymized research notes while retaining repeat/non-repeat and category context in the participant label.
- **Home reflection:** a customer-facing agent reasons only from the customer's stated situation. It is instructed not to create urgency, invent service needs, book, or contact anyone.
- **Evidence log:** export locally saved source and interview records for human labeling and correction.

## Evidence and research limitations

Model output is a hypothesis generator, not validated research. Public conversations over-represent negative experiences and provide little evidence from customers who never return. The prototype does not claim representativeness or model accuracy. Label a golden set by hand, compare outcomes, document failures and corrections, and validate opportunity areas in interviews with both repeaters and non-repeaters before using findings in a product decision.

All browser workspace data is device-local. Clearing browser storage removes it. Do not paste personal identifiers, booking documents, addresses, or contact details. No booking or account actions are available in the MVP.
