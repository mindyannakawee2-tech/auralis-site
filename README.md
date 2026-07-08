# Auralis OS Website

A static GitHub Pages website for Auralis OS.

## Features

- Auralis desktop-style landing page
- Downloads loaded from Google Sheets CSV
- Blog loaded from Google Sheets CSV
- Admin blog poster unlocked only for `mindyannakawee.2@gmail.com`
- GitHub Pages ready

## Setup

1. Upload these files to a GitHub repository.
2. Go to Settings > Pages.
3. Set source to `Deploy from a branch`.
4. Choose `main` and `/root`.
5. Open your GitHub Pages URL.

## Google Sheets

Read `docs/sheets-schema.md`.
Publish your Downloads and Blog sheets as CSV.
Paste those URLs into `script.js`:

```js
const DOWNLOADS_CSV_URL = "YOUR_DOWNLOADS_CSV_URL";
const BLOG_CSV_URL = "YOUR_BLOG_CSV_URL";
```

## Admin login

Default owner email:

```js
const ADMIN_EMAIL = "mindyannakawee.2@gmail.com";
```

Change the admin code before publishing:

```js
const ADMIN_CODE = "auralis-owner-152";
```

This is a static frontend gate. It is good for a simple personal site, but it is not secure for serious publishing. For real posting into Google Sheets, use `docs/google-apps-script.js`.
