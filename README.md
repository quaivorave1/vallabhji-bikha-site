# Vallabhji Bikha Business Catalogue Website

Static product-catalogue website scaffold for a medical and hospital supplies business.

## Problem It Solves

Small product businesses need a clear web presence that explains what they sell, helps buyers scan categories quickly, and gives procurement teams a reliable way to make inquiries. This repo presents the site as a catalogue and inquiry surface rather than a placeholder.

## Why I Built It

I wanted a business-facing project in my portfolio that connects software, product presentation, and medical-device/business exposure.

## Features

- Static responsive catalogue page.
- Product category sections for hospital consumables, surgical instruments, orthopedic supports, and equipment.
- Inquiry-focused calls to action.
- Deployment notes for GitHub Pages, Netlify, or any static host.
- Screenshot placeholders for portfolio polish.

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- JSON sample catalogue data

## Architecture Overview

```text
index.html
  -> styles.css
  -> data/products.json
  -> browser-rendered catalogue cards
```

## Current Status

Design scaffold. The site is public-portfolio ready as a static prototype, but final business copy, approved product photos, and real contact details should be reviewed before deployment.

## How To Run Locally

Open `index.html` in a browser, or serve the folder with any static server.

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Example Input/Output

Input: `data/products.json` category and product records.

Output: catalogue cards grouped by category on the homepage.

## Screenshots

Add screenshots after final visual review:

- `docs/screenshots/homepage-desktop.png`
- `docs/screenshots/homepage-mobile.png`
- `docs/screenshots/category-section.png`

## Roadmap

- Replace sample-safe catalogue text with approved business copy.
- Add real product photographs or approved generated images.
- Add inquiry form wired to a safe backend or form provider.
- Add SEO metadata and local business schema.
- Deploy as the single public business website repo.

## What I Learned

- A business site should prioritize trust, clarity, and scanability over flashy effects.
- Product categories and inquiry paths matter more than generic landing-page copy.
- Static sites can be strong portfolio artifacts when the purpose is well framed.

## Admissions/CV Relevance

This project demonstrates business/product communication, frontend fundamentals, and technical entrepreneurship exposure.

## Honesty Note

This is a static catalogue scaffold. It is not a live Shopify storefront and does not process payments.
