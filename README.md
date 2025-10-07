# Hacker News App Documentation

## 🏗 Architecture Overview

The project is a **Next.js 14** application structured under the
`/src/app` directory, leveraging the App Router and modern React
features such as Suspense and Server/Client Components.

### Key Directories

    src/
    ├─ app/
    │  ├─ details/[id]/        # Dynamic route for story details
    │  ├─ layout.tsx           # Root layout (includes global styles and font setup)
    │  └─ HackerNewsClient.tsx # Client component for the articles
    |  └─ page.tsx             # Server component for articles (contents fetch)
    │
    ├─ Components/
    │  └─ common/              # Reusable UI components (e.g., BackButton)
    │
    ├─ lib/
    │  └─ config.ts            # Centralized API endpoints
    │
    ├─ styles/
    │  ├─ globals.scss         # Global styles
    │  ├─ variables.scss       # Design tokens (spacing, color, typography)
    │
    ├─ utils/
    │  └─ format-date.ts       # Helper to format UNIX timestamps
    │
    ├─ types/
    │  └─ stories.ts           # TypeScript interfaces
    │

### Technologies Used

- **Next.js 14 (App Router)**
- **React 18** (with Suspense and Client Components)
- **TypeScript**
- **SASS/SCSS modules**
- **Jest + React Testing Library** for testing
- **ESLint + Prettier** for linting and formatting

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/hacker-news-app.git
cd hacker-news-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create environment variables

Create a `.env` file (refer to `.env.example`):

```env
NEXT_PUBLIC_HN_API_ITEM=https://hacker-news.firebaseio.com/v0/item
NEXT_PUBLIC_HN_API_USER=https://hacker-news.firebaseio.com/v0/user
NEXT_PUBLIC_HN_API_STATIC_IMAGE=https://api.example.com/static-image
```

### 4. Run the development server

```bash
npm run dev
```

### 5. Run tests

```bash
npm run test
```

---

## 💡 Development Approach

### Architecture Approach

The app follows a **modular, component-based design**: - **Server
Components** handle data fetching (e.g., story details). - **Client
Components** handle interactivity (e.g., sorting stories). - **SCSS
modules** provide scoped styling per component. - **Global variables**
define consistent spacing, colors, and typography.

### Data Flow

- Data is fetched directly from the Hacker News API
  (`https://hacker-news.firebaseio.com/v0/`).
- Each story's data and author info are fetched separately for better
  modularity.
- The details page is dynamically generated via the `[id]` route.

### Performance

- **Suspense** is used for lazy loading story lists.
- **Next.js Image component** optimizes image delivery.
- **Static rendering** is leveraged for faster initial loads.

---

## 🚀 Future Improvements

### 1. Caching & Performance

- Implement caching (e.g., **React Query** ) to reduce API calls.
- Add **Incremental Static Regeneration (ISR)** for popular stories.

### 2. Features

- Add **search and filtering** options for stories.
- Include **infinite scroll or pagination**.
- Show **comments** and replies in the story details view.

### 3. UI/UX Enhancements

- Add **dark mode toggle** (using CSS variables or `next-themes`).
- More article Details.

### 4. Testing & CI/CD

- Expand **integration tests** with Playwright or Cypress.
- Add **GitHub Actions** for automated testing and deployment.

---

## 🧑‍💻 Author

**Alfred Carro**\
Front-End Engineer \| React \| TypeScript \| Next.js
