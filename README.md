# MineSeeker (working name)

A phone web app that shows what is under your feet in Pennsylvania: mapped underground coal mines, mine hazards, quarries, gas and oil wells, water wells, springs, gas pipelines, flood zones, wetlands, public land, trails, and more, all placed on your GPS position. Press and hold any spot on the map for a plain-language report of what is under it. You can also drop your own pins and lines for things like mine entrances, open pits, trees, water, utilities, and camps, and share them with other people.

Live app: https://sashystudios.github.io/LandMap

Built by Josh at Sashy Studios, with help from Claude (an AI assistant). Copyright 2026 Josh, Sashy Studios. The app's name is not final.

## What it shows

**Mines and hazards**
- Mined-out areas by seam, with rough depth estimates, and an Eras view that isolates mine outlines by the last year mined
- Official mine shafts and portals
- State-listed abandoned mine land problem sites and areas
- Quarries and other non-coal mines: state outlines and operation records
- Gas and oil wells from the state inventory, including plugged wells
- Gas transmission pipelines from federal data (approximate)

**Water and ground**
- Water wells from state groundwater records (no street addresses shown)
- Springs and seeps from USGS topographic map records
- Flood zones (FEMA) and mapped wetlands (US Fish and Wildlife Service)
- Lake depths: state park lakes shaded light to dark blue by mapped depth, with the depth when you tap the water (not for navigation, swimming, diving or ice)
- Terrain shading: a USGS lidar hillshade that can reveal old dumps, caved openings, rail grades and foundations in the woods
- Ground colors (test): bedrock rock types and soil drainage colors
- Rocks and gems: garnet, quartz, pyrite and plant fossil areas, with a key for what is on screen, and the rock name under the center of the screen

**Land and trails**
- Public land: state forests, state parks and state game lands
- Protected land: conservation easements
- Public trails: state park and state forest trails, plus named trails mapped by OpenStreetMap volunteers
- Property lines for Luzerne County only, with a parcel report (owner names, tax addresses and values are not shown)
- Satellite and topographic base maps

**Reports and tools**
- Press and hold anywhere for an "Under your feet" report on that spot, or a report for a whole area, a drawn boundary, or a radius around a pin
- Search for an address, a named place, coordinates, one of your own pins, or a mine or quarry by name
- Your own pins, lines, and areas, with photos, notes, seasons, and sharing by link or file
- Trail recording, with GPX export and import
- Saved areas: a copy of the map data for part of the map, used only when a server does not answer or you have no signal
- A key that lists only the layers that are on, and a built-in help and About page

## Read this before relying on it

This map is only as accurate as the data behind it. Old mine maps are often missing or misplaced, depth figures are rough estimates, the pipeline data appears to date from about 2020 and can be hundreds of feet off, and terrain shading shows the ground as it was when it was scanned. "Nothing mapped here" does not mean safe. Call 811 at least three business days before any digging.

## Data sources

- Pennsylvania DEP mining GIS services (mine areas, shafts, portals, seam elevations, quarry permit outlines and operations, abandoned mine land), with backup copies on PASDA
- New Jersey DEP (Abandoned Mines of New Jersey) and NJDEP Green Acres (State, Local and Nonprofit Open Space), used with the credit and not-endorsed statement their data terms ask for
- Pennsylvania Fish and Boat Commission (fishing and boating access areas, through PASDA; credit kept, data not altered)
- Pennsylvania DEP and DCNR abandoned mine land inventory
- PASDA (gas and oil wells)
- Pennsylvania DCNR (water wells, bedrock geology of Pennsylvania at 1:250,000, state park lake depth maps, state forest, park and game land boundaries, state park and state forest trails)
- WeConservePA through PASDA, or the DCNR Conservation Explorer (conservation easements)
- Luzerne County GIS (property lines)
- FEMA National Flood Hazard Layer (flood zones)
- US Fish and Wildlife Service National Wetlands Inventory (wetlands)
- USDA NRCS soil survey (soils)
- USGS National Map (springs, topographic base map), the USGS 3D Elevation Program (elevation and terrain shading), and the USGS Mineral Resources Data System (recorded mineral spots). Terrain shading: map services and data available from U.S. Geological Survey, National Geospatial Program
- U.S. DOT and EIA (natural gas pipelines)
- Esri World Imagery (satellite base map)
- OpenStreetMap contributors (trails mapped by volunteers, under the Open Database License, openstreetmap.org/copyright), and OpenStreetMap Nominatim (address and place search)

Each source has its own terms. Check them before any commercial use.

## Notes

The whole app is one file, `index.html`, hosted free on GitHub Pages. Pins are stored on your own phone, tied to the page address, and are not uploaded anywhere unless you share them. See `CHANGELOG.md` for the version history.
