# BankApp Frontend

React frontend for BankApp, configured for deployment on Vercel with a backend on Render.

## Backend Endpoint

Production backend origin:

- https://bankappapi.onrender.com

The frontend API layer automatically normalizes the base URL to include `/api`.

## Environment Variables

Create a local `.env` file if you want to override the API URL:

```bash
REACT_APP_API_BASE_URL=https://bankappapi.onrender.com
```

Notes:

- You can provide either the origin (`https://bankappapi.onrender.com`) or full API base (`https://bankappapi.onrender.com/api`).
- If unset, the app defaults to:
	- Production: `https://bankappapi.onrender.com/api`
	- Development: `https://localhost:7239/api`

## Scripts

```bash
npm start
npm run build
npm test
```

## Vercel Deployment

This repository includes `vercel.json` with a SPA rewrite so direct route refreshes work for React Router paths like `/customers` and `/accounts`.

In Vercel project settings:

1. Set Framework Preset to Create React App (or leave auto-detected).
2. Build Command: `npm run build`
3. Output Directory: `build`
4. Add Environment Variable:
	 - `REACT_APP_API_BASE_URL=https://bankappapi.onrender.com`

## CORS Reminder (Backend)

Your Render backend must allow your Vercel frontend origin in CORS.
