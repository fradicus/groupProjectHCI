# FindIT — Food & Restaurant Discovery App Prototype

An interactive iPhone app prototype for **FindIT**, a food and restaurant discovery mobile application. Built with React + Vite + Tailwind CSS, rendered inside a realistic iPhone frame for presentation purposes.

## Live Demo

> After deployment, paste your Vercel URL here.

## Features

- **3 interactive pages**: Home (Landing), Search Results, Order Tracking
- **Working dropdowns** for Location, Cuisine, and Price filters
- **Clickable buttons** with toast notifications for feedback
- **Saveable favorites** (heart icon on restaurant cards)
- **Interactive order status** — tap "Confirm Pickup" to advance the order
- **Copy-to-clipboard** referral link
- **Smooth animations** on dropdowns, toasts, and map route
- **Realistic iPhone frame** with Dynamic Island

## Pages

| Page | Description |
|------|-------------|
| **Home** | Landing page with search bar, filter dropdowns (Location, Cuisine, Price), recent searches, invite friends card, and referral link |
| **Search Results** | Restaurant search results with map view, filter chips, restaurant cards with ratings/reviews/distance, and Order Now / Deliver buttons |
| **Order Tracking** | Order navigation with animated route map, arrival time, order status progress bar, and call restaurant button |

## App Architecture

```mermaid
graph TD
    A[App.jsx] --> B[Toast Context]
    A --> C[Phone Frame]
    C --> D[HashRouter]
    D --> E["/ — HomePage"]
    D --> F["/search — SearchResultsPage"]
    D --> G["/order — OrderPage"]
    E --> H[BottomNav]
    F --> H
    G --> H
    E --> I[Filter Dropdowns]
    F --> J[Filter Chips]
    F --> K[Restaurant Cards]
    F --> L[Map Placeholder]
    G --> M[Route Map]
    G --> N[Info Cards]
    G --> O[Status Progress]
```

## User Flow

```mermaid
flowchart LR
    HOME["🏠 Home Page"] -->|"Search / Recent Search"| SEARCH["🔍 Search Results"]
    SEARCH -->|"Order Now / Order"| ORDER["📦 Order Tracking"]
    SEARCH -->|"Back arrow"| HOME
    ORDER -->|"Back arrow"| SEARCH
    HOME -->|"Bottom Nav → Search"| SEARCH
    SEARCH -->|"Bottom Nav → Orders"| ORDER
    ORDER -->|"Bottom Nav → Home"| HOME
```

## Component Hierarchy

```mermaid
graph LR
    subgraph Shared
        BN[BottomNav]
        TC[ToastContext]
    end

    subgraph Pages
        HP[HomePage]
        SRP[SearchResultsPage]
        OP[OrderPage]
    end

    subgraph HomePage Features
        FB[FilterButton]
        DD[Dropdown]
    end

    HP --> FB
    HP --> DD
    HP --> BN
    SRP --> BN
    OP --> BN
    HP --> TC
    SRP --> TC
    OP --> TC
```

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 18** | UI framework |
| **Vite 5** | Build tool & dev server |
| **Tailwind CSS 3** | Utility-first styling |
| **React Router 6** | Client-side routing (HashRouter) |
| **Lucide React** | Icon library |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ installed
- npm (comes with Node.js)

### Local Development

```bash
# Clone or download the project
cd findit-prototype

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

## Deployment to Vercel

### Option A: GitHub + Vercel (Recommended)

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"Add New Project"** → Import your repo
4. Vercel auto-detects Vite — just click **Deploy**
5. Share the generated URL with your professor

### Option B: Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from the project folder
cd findit-prototype
vercel

# Follow the prompts — it will give you a live URL
```

## Project Structure

```
findit-prototype/
├── index.html              # Entry HTML
├── package.json            # Dependencies & scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind theme & colors
├── postcss.config.js       # PostCSS plugins
├── .gitignore
├── README.md
├── public/                 # Static assets
└── src/
    ├── main.jsx            # React entry point
    ├── index.css           # Tailwind imports & animations
    ├── App.jsx             # Root component, routing, phone frame, toast
    ├── context/
    │   └── ToastContext.js  # Toast notification context
    ├── components/
    │   └── BottomNav.jsx    # Shared bottom tab navigation
    └── pages/
        ├── HomePage.jsx           # Landing / home screen
        ├── SearchResultsPage.jsx  # Search results with map & cards
        └── OrderPage.jsx          # Order tracking & navigation
```

## Interactive Elements

| Element | Behavior |
|---------|----------|
| Search bar | Type and press Enter or tap SEARCH to navigate to results |
| Filter dropdowns (Home) | Click to open, select an option, dropdown closes |
| Recent search tags | Click to search for that term |
| Copy Link button | Copies referral URL to clipboard |
| Invite Now button | Shows confirmation toast |
| Filter chips (Search) | Toggle active/inactive state |
| Rating dropdown | Opens rating filter options |
| Heart icons | Toggle save/unsave with toast feedback |
| Order Now / Order buttons | Navigate to order tracking page |
| Confirm Pickup | Advances order status progress |
| Call Restaurant | Shows "calling" toast notification |
| Bottom navigation | Navigate between pages |

---

*Built for CS class project — FindIT Food & Restaurant Discovery App Prototype*
