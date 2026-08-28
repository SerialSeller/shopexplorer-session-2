# ShopExplorer

ShopExplorer is Mohammed's Session 2 frontend assignment: a responsive product explorer built with semantic HTML, CSS, and TypeScript. It fetches real product data from the Fake Store API and lets visitors search, filter, and inspect products in the browser.

## Features

- Responsive header with Products, Categories, About, and search
- Dynamic product cards from a public REST API
- Loading and friendly request-error states
- Name search with `filter()` and dynamic category filtering
- Accessible product details dialog using event delegation
- Last search restored with `localStorage`
- Responsive CSS Grid with `minmax()` and `auto-fit`, Flexbox, transitions, and content-driven media queries
- Typed API interface and typed TypeScript functions
- Bonus: helpful empty-search state

## Preview

### Desktop

![ShopExplorer desktop preview](outputs/playwright/shop-explorer-desktop-fixed.png)

### Mobile

![ShopExplorer mobile preview](outputs/playwright/shop-explorer-mobile-fixed.png)

## Assignment evidence

- [HTML structure](index.html)
- [TypeScript source](src/main.ts)
- [CSS source](src/style.css)
- [Static requirement checks](tests/app.test.mjs)
- [Desktop screenshot](outputs/playwright/shop-explorer-desktop-fixed.png)
- [Mobile screenshot](outputs/playwright/shop-explorer-mobile-fixed.png)

## Run locally

From the project folder:

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). If that port is already in use, Vite shows the alternate localhost URL.

## Verify the project

```bash
npm run build
npm test
```

`npm run build` checks TypeScript and creates the production build. `npm test` runs lightweight static checks for required concepts and features.

## Live demo

[Open ShopExplorer on GitHub Pages](https://serialseller.github.io/shopexplorer-session-2/)

## AI prompts used

AI helped substantially with building the HTML, CSS, and TypeScript, API work, debugging, review, and design decisions. Mohammed used it mainly to understand the teacher's slides, requirements, concepts, and why the code works.

1. **API and data understanding:** “I pasted the Fake Store API response. Can you explain what TypeScript data structure I need and why each field matters? Please do not write the code yet.”
2. **Debugging:** “My API request runs, but the page shows ‘Unable to load products.’ I expected product cards. Here is the relevant code, actual error, and expected behavior. Can you explain the likely root cause before suggesting a small fix? Please do not rewrite the whole app.”
3. **Code review:** “Please review my ShopExplorer code for DOM manipulation, TypeScript, API and error handling, responsive behavior, organization, and accessibility. Explain problems and why they matter before suggesting changes.”

## Reflection draft

### What did AI help me with?

AI helped substantially with building the HTML, CSS, and TypeScript, connecting the API, debugging, reviewing the implementation, and thinking through the page design. It also helped me understand the teacher's slides and turn the requirements into small implementation steps.

### What did I have to understand and verify myself?

I personally inspected the PDF requirements and had to understand why the code works. I inspected the responsive behavior, layout and design, buttons, links, API interactions, search, category filter, product details, and localStorage restoration. I also tested the real page in the browser and verified the API-loaded products and interactions.

### Which AI suggestion did I reject or modify, and why?

I modified the suggested details interaction to use the browser's native `<dialog>` element instead of adding a modal library. This real implementation decision meets the requirement with less code, keeps the project beginner-friendly, and is easier to explain and verify.
