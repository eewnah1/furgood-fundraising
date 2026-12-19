# FurGood Fundraising Copilot

Low-cost ML-assisted fundraising workflow for animal welfare organizations, built for the PetFinder.my AI Fur Good hackathon.

## What is here

- `demo/` — static working demo of the campaign queue, generated staff-review draft, simulated sponsor-matched donation checkout, ledger, cost estimate, and data-boundary architecture.
- Photos in `demo/assets/pets/` are historical samples from the CC0 PetFinder Pawpularity mirror. Names and care notes are illustrative and are not represented as current PetFinder.my inventory.

## Compliance boundary

The demo performs no scraping, crawling, or automated requests to live PetFinder.my production endpoints. Donations and sponsor matching are simulated; no real payment is processed.

## Local preview

```bash
python -m http.server 8080 --directory demo
```

Then open `http://localhost:8080`.
