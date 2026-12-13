# Sewing Lab Ltd.

Sewing Lab Ltd. is a responsive website for a Bangladesh-based apparel sourcing and buying-house business. Buyers can explore garment divisions and sample styles, review sourcing and supplier information, and prepare an inquiry from a shortlist of catalog items.

## Features

- Company, services, sustainability, supplier, and gallery pages
- Apparel browsing by division, including womenswear, menswear, kids, activewear, home textiles, denim, knitwear, and outerwear
- Catalog style details and a shortlist that can be attached to an inquiry
- Buyer inquiry form with client-side validation and a confirmation view
- Responsive navigation, including a mobile quick dock
- Light and dark themes

> **Inquiry form:** The current form validates and displays a confirmation in the browser. It does not send or persist submissions to a backend.

## Tech stack

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4
- Radix UI primitives and Lucide icons

## Getting started

Prerequisite: Node.js and npm versions supported by Vite 8.

```bash
npm install
npm run dev
```

Vite prints the local development URL when the server starts (the project config uses port `3000`).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production bundle in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run the TypeScript compiler without emitting files |

## Routes

Navigation uses hash-based routes. The main pages are:

| Page | Hash route |
| --- | --- |
| Home | `#/` |
| About | `#/about` |
| Sustainability | `#/sustainability` |
| Services | `#/services` |
| Catalog | `#/catalog` |
| Suppliers | `#/suppliers` |
| Gallery | `#/gallery` |
| Contact / inquiry | `#/contact` |
| Terms and conditions | `#/terms-and-conditions` |

Product divisions use hashes such as `#/womenswear`, `#/knitwear`, and `#/denim`.

## Project structure

```text
src/
  components/   Shared UI, page sections, and layout components
  context/      Theme context and provider
  data/         Navigation, product, apparel, and sustainability data
  pages/        Main site pages
  assets/       Images used by the app
  types/        Shared TypeScript types
public/         Static public assets
```

## Environment and deployment

The app is a client-side Vite application and does not require environment variables to run locally. `.env.example` contains placeholders for optional AI Studio hosting integration; do not put real secrets in files committed to source control.

Build the static site with `npm run build`; the output is written to `dist/`. Deploy that directory to a static host configured to serve `index.html` for the site entry point. Use `npm run preview` to test the built site locally.
