# 🚀 Intergalactic Fleet Dashboard

A premium, award-worthy React 19 + Vite SaaS-style command center dashboard built to monitor and analyze fleet operations across the galaxy. This application demonstrates production-quality engineering, robust data normalization for messy API payloads, micro-interactions, responsive sidebars, dark/light theme options, and Recharts-based statistics.

---

## 🛰️ Technical Stack

* **Core**: React 19, Vite (Scaffolded unlinked from prior workspaces)
* **Styling**: Tailwind CSS v4.0 (integrated via `@tailwindcss/vite` plugin), custom glassmorphic properties, grid scanning, and custom keyframes for alert pulses.
* **State & Fetching**: Axios, custom hooks (`useShips.js`), and callback states.
* **Animation**: Framer Motion, micro-interactions on hover, and smooth mounting fade-ins.
* **Charts**: Recharts (v3.x) with custom vector tooltips and color maps.
* **Icons**: Lucide React.

---

## 🛠️ Data Normalization Architecture

The central challenge of the task is parsing an intentionally messy API payload that contains varying cases (`camelCase`, `snake_case`, `PascalCase`), missing fields, and non-numeric abbreviations. 

The normalization engine in `src/utils/normalizeShip.js` solves this with:

### 1. Key Unification
All variations are unified using fallback checks and nullish coalescing operators (`??`):
* **Name**: Maps `shipName` || `ship_name` || `ShipName` -> `name`
* **Class**: Maps `shipClass` || `ship_class` || `ShipClass` -> `shipClass`
* **Price**: Maps `price` || `Price` || `cost` -> `price`
* **Capacity**: Maps `capacity` || `Capacity` || `max_passengers` -> `capacity`
* **Status**: Maps `status` || `ship_status` || `Condition` -> `status`
* **Manufacture Era**: Maps `manufactureDate` || `manufactured_at` || `DateOfBuild` -> `manufactureDate`
* **Engine Core Type**: Safely traverses `technical_specs.engine_data.core_type` using optional chaining (`?.`).

### 2. Regular Expression Price Cleaning (`cleanPrice`)
The price parser handles currency symbols, spaces, commas, and metric suffix expansions:
* Text values like `"Priceless"`, `"Infinite"`, `"N/A"`, or `"Unknown"` resolve safely to `0`.
* Shorthand expressions like `"100M"` or `"50k"` are extracted via regex: `^([\d.]+)\s*([mkgb])` and scaled mathematically (e.g., `* 1,000,000` or `* 1,000`).
* Symbols are stripped using standard replaces: `/[$,\s]/g`.

### 3. Regular Expression Capacity Cleaning (`cleanCapacity`)
The capacity extractor cleans units and text categories:
* Text values like `"Variable"` or `"Unknown"` default to `0`.
* Extraction regex `^([\d.]+)` isolates leading integers (e.g., `"5000 tons"` -> `5000`, `"150 souls"` -> `150`).

### 4. Critical Red Alert Mode (`isCriticalShip`)
A ship is computed as critical when:
$$\text{capacity} > 100 \quad \text{AND} \quad \text{core\_type} \equiv \text{"plasma"}$$
Critical vessels trigger active glowing red borders, pulsing red animations, and warning tags, while normal vessels retain the blue glass interface.

---

## 📂 Directory Structure

```
src/
 ├── components/
 │    ├── ShipCard.jsx         # Card renderer with glow alert pulses and badges
 │    ├── StatsBar.jsx         # Calculated stats panel with mounting count-up animations
 │    ├── SearchBar.jsx        # Unified name search input, filter categories, and sorting selectors
 │    ├── Loader.jsx           # Grid of cards showing shimmer/pulse loading states
 │    ├── ErrorState.jsx       # diagnostic warning page with comms retry buttons
 │    └── FleetAnalytics.jsx   # Visual statistics (bar/pie charts) using Recharts
 ├── hooks/
 │    └── useShips.js          # Custom state hook fetching API data with Axios
 ├── pages/
 │    └── Dashboard.jsx        # Main page holding sidebars, headers, panels, and layouts
 ├── services/
 │    └── shipService.js       # API communicator resolving wrapping variations
 ├── utils/
 │    ├── normalizeShip.js     # Pricing and Capacity cleaning regex algorithms
 │    └── shipHelpers.js       # isCritical checking and badge color calculators
 ├── App.jsx                   # Global App entry, theme sync, and page triggers
 ├── index.css                 # Tailwind v4 configuration, scanlines, and custom keyframes
 └── main.jsx                  # React DOM mount anchor
```

---

## 🚀 Commands & Startup Guide

### Prerequisites
* [Node.js](https://nodejs.org/) (v18+ recommended)
* npm (v9+)

### Installation
Navigate to the project root folder:
```bash
cd D:/intergalactic-fleet-dashboard
```

Install the dependencies:
```bash
npm install
```

### Run Project Locally (Development Mode)
Start the Vite local development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the console.

### Build and Package (Production Mode)
Compile and minify the assets:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```
