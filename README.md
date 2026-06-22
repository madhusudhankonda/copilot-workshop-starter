# copilot-workshop-starter

Starter repository for **Coding Assistants for Developers: GitHub Copilot** — a 2-hour live workshop by [Madhusudhan Konda](https://chocolateminds.com/ai).

Small Node.js order API with intentional gaps for hands-on Copilot labs.

## Prerequisites

- Node.js 18+
- GitHub Copilot + Copilot Chat (VS Code or JetBrains)
- Clone this repo and run `npm install`

## Quick start

```bash
git clone https://github.com/madhusudhankonda/copilot-workshop-starter.git
cd copilot-workshop-starter
npm install
npm test
npm start
```

API runs at `http://localhost:3000`. Try:

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"sku":"WIDGET-01","quantity":2,"code":"SAVE10"}'
```

## Workshop structure

| Lab | Focus | Files |
|-----|-------|-------|
| Warm-up | Explain a function, fix a bug with `/fix` or chat | `src/orderService.js` |
| Lab 1 | Add discount codes test-first (SAVE10, FLAT5) | `orderService.js`, `tests/` |
| Lab 2 | Refactor `calculateDiscount`, PR description, docstrings | `orderService.js` |

## Known starter gaps (by design)

- `calculateDiscount` has edge cases to discover (invalid codes, negative totals)
- Tests are incomplete — Lab 1 fills them in with Copilot
- `POST /orders` discount behaviour needs API tests

## Copilot prompt starters

**Lab 1 — test-first**

```text
Add discount code support:
- Codes: SAVE10 (10%), FLAT5 (£5 off)
- Invalid code → appropriate error behaviour
- Unit tests for valid, invalid, and edge case (empty code)
Work in orderService.js and orderService.test.js only.
Write tests first, then implement.
```

**Lab 2 — refactor**

```text
Refactor calculateDiscount in orderService.js:
- Extract validation into named functions
- Keep behaviour identical
- Do not change public API
- Run existing tests after
```

## Course

[GitHub Copilot workshop landing page](https://madhusudhankonda.github.io/ai/courses/github-copilot/index.html)

Questions: [ai@chocolateminds.com](mailto:ai@chocolateminds.com)

## License

MIT
