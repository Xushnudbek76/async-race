# Async Race

Deploy: **https://xushnudbek76.github.io/async-race/**

Score: **400/400**

## Local run

1. Clone and start the official backend: `https://github.com/mikhama/async-race-api`
2. Ensure the API is available at `http://127.0.0.1:3000`
3. Install frontend dependencies: `npm install`
4. Start the SPA: `npm run dev`

Optional API override: create `.env` with `VITE_API_URL=http://127.0.0.1:3000`.

## Checklist 400/400 pts

## UI Deployment

- [x] Deployment Platform: deploy the UI on GitHub Pages.

## Requirements to Commits and Repository

- [x] Commit guidelines compliance.
- [x] Checklist included in README.md.
- [x] Score calculation is included at the top of README.md.
- [x] UI Deployment link in README.md.

## Basic Structure (80 points)

- [x] Two Views (10 points): Garage and Winners.
- [x] Garage View Content (30 points): view name, car panel, race panel, garage section.
- [x] Winners View Content (10 points): view name, winners table, pagination.
- [x] Persistent State (30 points): page numbers, form values, selection, and sort state stay in Redux while switching views.

## Garage View (90 points)

- [x] Car Creation And Editing Panel. CRUD Operations (20 points).
- [x] Color Selection (10 points).
- [x] Random Car Creation (20 points).
- [x] Car Management Buttons (10 points).
- [x] Pagination (10 points).
- [x] Empty Garage (10 points).
- [x] Empty Garage Page (10 points).

## Winners View (50 points)

- [x] Display Winners (15 points).
- [x] Pagination for Winners (10 points).
- [x] Winners Table (15 points).
- [x] Sorting Functionality (10 points).

## Race (170 points)

- [x] Start Engine Animation (20 points).
- [x] Stop Engine Animation (20 points).
- [x] Responsive Animation (30 points).
- [x] Start Race Button (10 points).
- [x] Reset Race Button (15 points).
- [x] Winner Announcement (5 points).
- [x] Button States (20 points).
- [x] Actions during the race (50 points).

## Prettier and ESLint Configuration (10 points)

- [x] Prettier Setup (5 points).
- [x] ESLint Configuration (5 points).

## Overall Code Quality (self-check)

- [x] Modular Design.
- [x] Function Modularization.
- [x] Code Duplication and Magic Numbers.
- [x] Readability.
- [x] Extra features: Redux Toolkit, React Router, typed API layer, reusable UI components.
