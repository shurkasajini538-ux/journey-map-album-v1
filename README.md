# Journey Album - Map Album v1

This project is the first version of the map album layer for a personal journey website.

Hierarchy:

1. Personal website
2. Album module
3. Map album v1

## Features

- Dark glassmorphism album interface
- Standard China province map
- Visited provinces highlighted from centralized data
- Province-level drilldown maps
- City hover preview with photo placeholders
- City gallery with grid and stacked modes
- Mouse-centered zoom and drag interactions

## Development

```powershell
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

## Data

Visited provinces, cities, coordinates, and photo paths are configured in:

```text
src/data/albumData.js
```

Photos belong under:

```text
public/images/albums/
```

Province map data belongs under:

```text
public/maps/provinces/
```
