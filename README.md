# MineSeeker (working name)

A phone web app that shows what is under your feet in Pennsylvania: mapped underground coal mines, mine hazards, gas and oil wells, springs, and gas transmission pipelines, all placed on your GPS position. You can also drop your own pins and lines for things like mine entrances, open pits, trees, water, utilities, and camps, and share them with other people.

Live app: https://sashystudios.github.io/LandMap

Built by Josh at Sashy Studios, with help from Claude (an AI assistant). Copyright 2026 Josh, Sashy Studios. The app's name is not final.

## What it shows

- Mined-out areas by seam, with rough depth estimates
- Official mine shafts and portals
- State-listed abandoned mine land problem sites and areas
- Gas and oil wells from the state inventory, including plugged wells
- Springs and seeps from USGS topographic map records
- Gas transmission pipelines from federal data (approximate)
- Your own pins, lines, and areas, with photos, notes, and sharing
- Rocks and gems: garnet, quartz, pyrite and plant fossil areas shown together on the map, with a key for what is on screen

## Read this before relying on it

This map is only as accurate as the data behind it. Old mine maps are often missing or misplaced, depth figures are rough estimates, and the pipeline data appears to date from about 2020 and can be hundreds of feet off. "Nothing mapped here" does not mean safe. Call 811 at least three business days before any digging.

## Data sources

- Pennsylvania DEP mining GIS services (mine areas, shafts, portals, seam elevations)
- Pennsylvania DEP and DCNR abandoned mine land inventory
- PASDA (gas and oil wells)
- USGS National Map (springs, topographic base map) and USGS elevation service
- U.S. DOT and EIA (natural gas pipelines)
- Esri World Imagery (satellite base map)
- OpenStreetMap Nominatim (address and place search; data from OpenStreetMap contributors)
- USGS Mineral Resources Data System (recorded mineral spots)
- Pennsylvania DCNR bedrock geology of Pennsylvania, 1:250,000 (rock units and rock types)

Each source has its own terms. Check them before any commercial use.

## Notes

The whole app is one file, `index.html`, hosted free on GitHub Pages. Pins are stored on your own phone, tied to the page address, and are not uploaded anywhere unless you share them. See `CHANGELOG.md` for the version history.
