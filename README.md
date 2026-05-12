# Car Center Campo 9 website

Static dealership website with JSON-driven inventory.

## Edit vehicles

Open `inventory.json` and add, remove, or change vehicle objects. Keep the same field names:

- `make`, `model`, `year`
- `price`, `currency`
- `mileageKm`, `fuel`, `transmission`, `body`
- `condition`, `status`, `featured`
- `image`
- `highlights`

## Update business details

Replace these in `index.html` and `script.js` when the final details are available:

- Facebook URL
- Email
- Address and Google Maps embed query
- Hours
- WhatsApp or phone link
- Domain URL for production SEO

## Run locally

Because the inventory is loaded from JSON, use a small local server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to Cloudflare

1. Authenticate Wrangler:

```powershell
npx wrangler login
```

2. Deploy the site:

```powershell
npx wrangler deploy
```

Cloudflare serves the static files in this folder through `worker.js`.
