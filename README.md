# Bahan Tracker

A React and TypeScript fleet-management interface for viewing vehicle activity and managing fleet operations.

## Features

- Fleet dashboard with fleet status metrics, weekly distance chart, vehicle activity, and alert shortcuts
- Responsive top navigation with the Bahan Tracker logo and company branding
- VMS menu for alarms, geofences, vehicles, users, and fleet administration
- Top-bar notifications shortcut beside the Profile menu
- Profile menu with access to the profile and settings views
- Responsive live-map vehicle list docked on the left side of the map
- Compact selected-vehicle details displayed beside the map's vehicle list, only after selecting a vehicle
- History playback uses the same responsive map layout and compact toolbar; its playback panel appears after a device or map point is selected
- Fleet reports include vehicle/date filters, summary metrics, trip details, and stop logs
- Trip history and playback
- Reports and alarm history/settings
- Geofence management
- Vehicle and sub-user lists
- Vehicle documents, maintenance, expenses, and fuel management

## Recent UI updates

- Reshaped the dashboard into a responsive fleet overview with status summaries, weekly distance, fleet connectivity, alerts, and recent vehicle activity.
- Added dashboard shortcuts to Live Track, Reports, and Alarms, with clickable vehicle status summaries.
- Replaced the left-side application navigation with a responsive top navigation bar.
- Moved Alarms and Geofences under the VMS menu.
- Added a right-aligned Profile menu and moved Settings under its dropdown.
- Removed the profile and notification controls from the dashboard header and placed Notifications immediately left of Profile in the top bar.
- Positioned the responsive live-map vehicle list on the left side of the map.
- Narrowed the map's vehicle list and added a compact, dismissible vehicle details bar to its right.
- Made the vehicle details bar appear only after selection and added collapse and close controls.
- Reduced the map toolbar button, icon, and spacing sizes to keep it compact.
- Matched the History map's responsive left panel and compact toolbar to Live Track while retaining history playback.
- Hid the History playback panel until a device or map point is selected, and positioned the compact controls beside the filter panel.
- Removed the Reports hero section and compacted the report builder while keeping Excel/PDF exports there; the five summary metrics remain in one row.
- Applied the Bahan Tracker logo and company name across the app and updated the browser title and project metadata.

The interface currently uses sample data. Backend/API integration is not configured, so changes made in the UI are not persisted to a server.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. The application loads Tailwind CSS from its CDN, and map tiles require an internet connection.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
src/
  app/                    Application shell, entry point, and global styles
  features/
    alarms/               Alarm history and settings
    dashboard/            Fleet dashboard
    documents/            Vehicle documents
    expenses/             Expense management
    fuel/                  Fuel management
    geofences/             Geofence management
    history/               Trip playback
    live-map/              Live vehicle map
    maintenance/           Vehicle maintenance
    reports/               Fleet reports
    users/                 Sub-user management
    vehicles/              Vehicle management
  shared/
    layout/                App navigation and shared layout
```
