# BRUT.MONOLITH

Static catalogue site. No server, no database, no build step.

Open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8765
```

Then visit `http://localhost:8765`.

## Where to host

Host this on **Cloudflare Pages**.

The site is four static files (`index.html`, `catalogue.html`, `site.css`, `data.js`). Cloudflare Pages serves those files as-is, gives you HTTPS, and can attach a custom domain.

### First deploy

1. Put this folder in a GitHub repository.
2. In the Cloudflare dashboard, go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repository.
4. Use these build settings:
   - Framework preset: **None**
   - Build command: leave empty
   - Build output directory: `/`
5. Deploy.

Cloudflare will give you a `*.pages.dev` URL. Add your own domain later under the Pages project’s **Custom domains**.

Direct upload also works: **Workers & Pages** → **Create** → **Pages** → **Upload assets**, then drop this folder in. Git is better once you start editing products regularly, because each push republishes the site.

## Where notes live

Keep two kinds of notes in two places.

| What | Where | Why |
| --- | --- | --- |
| Product copy that visitors see | `data.js` | The catalogue, product page, and search all read this file. |
| Inquiry inbox | `data.js` → `BM.contact` | The bag form opens a prefilled email to this address. |
| How to run, host, and update the site | `README.md` | This file. Hosting steps, catalogue rules, and field meanings stay here. |

Do not put product descriptions only in this README. If it is not in `data.js`, it will not appear on the site.

## Inquiries

The bag no longer copies text. A visitor enters name and email, then **Send inquiry** opens their mail app with a prefilled message to `BM.contact` in `data.js`. The message includes their name, email, and the selected catalogue numbers.

Inquiries currently go to:

```js
contact: "vorayotekaewchit@outlook.com",
```

## How to add a product

1. Open `data.js`.
2. Copy an existing object in `BM.items` and paste it at the end of the list.
3. Give it a new `id`, for example `"BM-07"`.
4. Set `cat` to a nav group: `"GARMENT"`, `"FLASH"`, or `"PRINT"`.
5. Fill in the fields below.
6. Set `art` to a drawing name in `BM.arts`. Reuse an existing name, or add a new SVG in `BM.arts` and point `art` at that name.
7. Save, commit, and push. Cloudflare Pages republishes from Git. If you uploaded assets by hand, upload the folder again.

The nav bar is generated from `cat`. A product with `"GARMENT"` appears under **All** and **Garment**. A new `cat` such as `"OBJECT"` adds an **Object** button automatically.

### Product fields

| Field | Example | Used for |
| --- | --- | --- |
| `id` | `"BM-07"` | Catalogue number, URL (`#/bm-07`), bag |
| `cat` | `"GARMENT"` | Nav filter |
| `title` | `"Wool overshirt"` | Catalogue card and product page |
| `price` | `160` | Shown as euros |
| `note` | `"Boxy cut · horn buttons"` | Search |
| `art` | `"shell"` | Cover drawing |
| `year` | `2026` | Product specs |
| `edition` | `"01/10"` | Product specs |
| `material` | `"Wool"` | Product specs and search |
| `construction` | `"Boxy cut, horn buttons"` | Product specs |
| `placement` | `"Outer layer"` | Product specs |
| `process` | `"Cut in Paris"` | Product specs |
| `version` | `1` | Product specs |
| `updated` | `"26-12-23"` | Product specs |
| `related` | `["BM-01"]` | Related links on the product page |
| `body` | `"A short wool overshirt..."` | Product description and search |

### Example

```js
{
  id: "BM-07",
  cat: "GARMENT",
  title: "Wool overshirt",
  price: 160,
  note: "Boxy cut · horn buttons",
  art: "shell",
  year: 2026,
  edition: "01/10",
  material: "Wool",
  construction: "Boxy cut, horn buttons",
  placement: "Outer layer",
  process: "Cut in Paris",
  version: 1,
  updated: "26-12-23",
  related: ["BM-01"],
  body: "A short wool overshirt for the catalogue."
}
```

## Files

- `index.html` — catalogue, product page, bag
- `catalogue.html` — redirects old catalogue links to `index.html`
- `site.css` — layout and type
- `data.js` — products, drawings, bag storage, inquiry email
- `fonts/` — JetBrains Mono webfonts and SIL OFL license
- `README.md` — hosting and catalogue notes
