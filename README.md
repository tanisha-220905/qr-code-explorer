# QR Code Explorer

A responsive React mini-lesson about how QR codes work. Explore a generated QR diagram, follow four scanning stages, and answer questions with immediate feedback.

## Run locally

Install Node.js 20.19+ or 22.12+, then run:

```sh
npm install
npm run dev
```

Open the local address printed by Vite. To create and preview a production build:

```sh
npm run build
npm run preview
```

## How progress works

Progress counts the four walkthrough stages you have viewed and the first answered question. The first stage is already open. The score shows correct answers out of all answered questions and resets when the page reloads. Questions cycle through a small question bank.

The QR illustration encodes `https://example.com/menu`. Highlight colours distinguish the corner markers and the remaining pattern. The interface uses system fonts if the optional Google Fonts stylesheet is unavailable.
