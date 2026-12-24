# Counter App

A small React app that shows a count, starting at 0. The **Increment** button adds 1 and the **Decrement** button subtracts 1. The count can go below zero.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xcounter.git
cd xcounter
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

All the logic is in `src/App.js`. The count is kept in React state with `useState`, and each button updates it from its previous value.
