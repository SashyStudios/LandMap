# Changelog

Newest first. Builds before 5.2 are not itemized here (the first mine overlay, GPS position, pins, sharing, and map alignment).

## Build 5.57.0 (2027-01-01)
- New: New Brunswick and Quebec. New Brunswick has mineral occurrences, Crown land, wildlife refuges, deer wintering areas and lake depth readings. Quebec has mines and mining projects and quarries and mineral sites (pictures from the province), ZECs, wildlife reserves, outfitters with exclusive rights, exclusive hunting territories and water wells. Reports for spots there check the same lists.
- Left out on purpose: New Brunswick mining claims, Quebec abandoned mine sites and lake depths (no map service), and owner names, addresses and lot numbers in the Quebec well data. Protected areas come from the national list in both provinces.
- Picture layers can now come from a WMS server, which is how the Quebec mine layers are drawn.
- Not yet tested on a phone.

## Build 5.56.0 (2027-01-01)
- New: Canada. Everywhere in Canada the map can show the national list of parks and protected areas. Ontario adds abandoned mine sites, mine hazards, mineral occurrences, licensed pits and quarries, oil, gas and salt wells, water wells, Crown land, restricted fire zones and lake depth lines. Nova Scotia adds abandoned mine openings, mineral occurrences, Oak Island treasure licence areas, wildlife management areas, game sanctuaries, protected beaches, land trust land and Crown land. Reports for spots there check the same lists.
- Left out on purpose: Ontario mining claims (the open data is under review) and Nova Scotia water well logs (the data is published for water management only). No owner names, addresses or licence holder names are requested.
- The Layers panel no longer says "no land data" in Canada, and credits for the Canada, Ontario and Nova Scotia open data licences are in About.
- Not yet tested on a phone. Nova Scotia's mine and Crown land servers could not be reached from the build environment, so their field names come from the published data dictionary.

## Build 5.55.8 (2027-01-01)
- Every "did not load" message, the top chip and the mineral records status now include the server's error number when there is one, for example "server error, error 504" or "request refused, error 403". Map services that answer with their own error code show that number too.

## Build 5.55.7 (2027-01-01)
- Fix: in Florida the nearby trail search got a 504 (the volunteer map server gave up waiting). The nearby list query no longer asks the server to exclude sidewalks, crossings and private ways, which is slow in built-up areas. Those are now dropped on the phone instead, and the query waits 20 seconds at most before stepping down to a smaller circle.

## Build 5.55.6 (2027-01-01)
- Trails near you now shows the server's error number, for example "request refused, error 429". Too many requests (429) stops the smaller-circle retries, waits 10 seconds before the one retry and tells you to wait a minute. Volunteer map requests now rest 1.5 seconds apart instead of 0.8.

## Build 5.55.5 (2026-12-31)
- Fix: opening the map in Pennsylvania could show "not loading" errors for New York layers and federal mining claims. The New York box reaches into northern Pennsylvania and the claims layer covered the whole country. Layers now only ask their server when the screen really touches their area (checked with the same region test the Layers panel uses), and federal mining claims only ask in Alaska and the western states where the BLM claims exist.

## Build 5.55.4 (2026-12-31)
- Trails near you now says why it failed, for example timed out, server error, request refused or no connection. A volunteer map reply that has a time-out note but also holds trails is now used instead of thrown away.

## Build 5.55.3 (2026-12-31)
- Fix: Trails near you could fail outright in busy areas such as Florida, where a 20 mile search holds far more named trails than the volunteer map server can return. The search now steps down to 8 miles and then 3 miles when the bigger one fails, and says which size it used. The volunteer map server answering with a "ran out of time or memory" note is now treated as a failure instead of as an empty list, and the list search no longer waits for a second try at each size.

## Build 5.55.2 (2026-12-31)
- Reports now also include the Florida layers (springs, parks, wildlife areas, boat ramps, wells, phosphate mines, sinkholes, lake depths) and the New Jersey abandoned mine and protected open space layers. Florida was missed in 5.55.1 because it sits in the same layer table as the other states. Lee County parcels are left out of reports, and no owner names are requested.

## Build 5.55.1 (2026-12-31)
- Reports now include the California, Colorado and New York layers, one section per layer, listing records inside or within about 700 ft of the area. Outside Pennsylvania they also include the nationwide mining claims, historic gold mines, historic fires and public land managers layers. The New Jersey and Florida layers are not in reports yet. Owner and claimant names are never requested.

## Build 5.55.0 (2026-12-31)
- Reports no longer treat every place like Pennsylvania. The Pennsylvania state checks (mines, rock and depth, quarries, protected and public land, water and gas wells, rocks and gems) now say "Not checked here" outside Pennsylvania instead of "none found", and the United States checks (soil, flood zone, wetlands) say the same outside the United States. The Pennsylvania mine sentence in the notes is replaced by a general one.
- Reports for spots in Nigeria now add two sections: USGS mineral site records within about 0.7 mile, and parks, nature reserves, beaches and wetlands drawn by OpenStreetMap volunteers within about 0.2 mile.

## Build 5.54.5 (2026-12-31)
- Fix: panning the map used to queue an OpenStreetMap request for every view you passed through, and all of them were sent in turn, which can get the app turned away with "request refused". A request for a view you have already left is now dropped before it is sent, and a turned-away request waits 4 seconds before its one retry.

## Build 5.54.4 (2026-12-31)
- Fix: the Nigeria surface water history picture layer stayed on the map everywhere once it had been turned on, so it showed as a blurry pink patch over a pond in Pennsylvania, with no checkbox to turn it off. Picture layers that belong to one region now appear only while that region is in view.

## Build 5.54.3 (2026-12-31)
- Volunteer trails: the OpenStreetMap request now asks for each trail type by exact match (path, footway, cycleway, bridleway, and walking tracks) instead of one pattern match. This type of request is much faster on the server, which should stop the long "still loading: public trails" waits. The same change applies to the Trails near you list.

## Build 5.54.2 (2026-12-30)
- Fix: the trail details card opened from the Trails near you list was sitting inside the top bar, so it appeared at the top of the screen and covered the loading and status chips. It now sits at the bottom of the screen as intended.

## Build 5.54.1 (2026-12-30)
- The turning hourglass now shows next to "Looking for trails..." in the Trails panel, so it is clear the search is still running.

## Build 5.54.0 (2026-12-30)
- Trails near you now looks about 20 miles around instead of 4, and lists up to 60 trails.
- The volunteer trails part of that search now asks only for each piece's name and middle point, which is far smaller than before, so it is less likely to be turned away. The full trail line is fetched when you tap a trail. Volunteer trails marked for walking that are mapped as tracks are included, and the list no longer shows a length for volunteer trails until you open one.

## Build 5.53.6 (2026-12-30)
- Fix: the Nigeria nature layer no longer waits behind the public trails request. Trails and nature each get their own line to OpenStreetMap, still one request at a time per line with one retry.
- The Nigeria nature layer now also draws parks (OpenStreetMap leisure parks), not only reserves, beaches and wetlands.

## Build 5.53.5 (2026-12-30)
- The Key now starts folded instead of open. Tap Key to open it. The "Under your feet" card already started collapsed.

## Build 5.53.4 (2026-12-30)
- The welcome card is shorter: the list of what each button does is gone (the ? guide has it), so the touchable message, the coverage line, the warning and the buttons fit with less scrolling.

## Build 5.53.3 (2026-12-30)
- The welcome card no longer lists only Pennsylvania and New Jersey. It now says Pennsylvania has the most detail, that several other states and Nigeria have layers, and points to the Layers button.

## Build 5.53.2 (2026-12-30)
- The welcome card now opens with a big boxed message that everything on the map is touchable, since many people close it without reading.

## Build 5.53.1 (2026-12-30)
- The welcome card and About section now say the map is interactive (tap any dot, line or shaded area for details) and explain the crosshair.

## Build 5.53.0 (2026-12-30)
- The "Under your feet" card now checks the spot under a crosshair at the middle of the map when Follow is off, and shows "Looking at" with those coordinates. With Follow on it still checks your GPS spot. Jumping to a searched place now works the same way. A dropped pin still holds the card on the pin and hides the crosshair.
- The mined-below line says "this spot" instead of "you" when the checked spot is not your own position.

## Build 5.52.1 (2026-12-30)
- Fix: OpenStreetMap requests (trails, trails near you and the Nigeria nature layer) now go through one line, one at a time with a short rest between, and a refused request is tried once more after a pause. This stops the nature layer and the trails from asking the free server at the same moment.

## Build 5.52.0 (2026-12-30)
- Nigeria, including Lagos, is now a covered area. Layers: USGS mine and mineral site records, USGS critical mineral deposits, the Global Surface Water history map (Copernicus, EC JRC/Google), and nature reserves, beaches and wetlands from OpenStreetMap.
- The layer table can now carry map tile layers and OpenStreetMap queries, not only government map servers. Those two kinds are not part of saved areas.
- Left out: Nigeria's mining cadastre (no open feed), the Geological Survey maps (marked internal only), the world protected areas list (no commercial use), and settlement outlines (share-alike license, not land knowledge).

## Build 5.51.0 (2026-12-30)
- New York mines now show the permit holder and wells show the operating company, matching Pennsylvania and Florida. Contact names, addresses and phone numbers are still never requested.

## Build 5.50.0 (2026-12-30)
- New York is now a covered area. Layers: state regulated mines, oil and gas wells, state parks, DEC forest and wildlife lands, boat launches, fire towers and lean-tos and scenic views on state land, the Adirondack Park land classes, and conservation easements with public recreation rights. Trails near you already works in New York through volunteer mapped trails.
- Left out for now: abandoned mine locations, quarry permits, water wells, state trails and snowmobile trails.

## Build 5.49.0 (2026-12-30)
- Saved areas now also keep the newer layers (gold records, mining claims, wildfire burn areas, public land, and the Colorado, California and Florida layers) for the places they cover. If the live server is down or you have no signal, the layer shows the saved copy for that area. Saving an area takes a little longer because of the extra layers, and it skips layers that do not cover that area.
- The gold records layer has a backup server.

## Build 5.48.1 (2026-12-30)
- The federal mining claims layer now has two backup servers to try if the main one does not answer.

## Build 5.48.0 (2026-12-30)
- The Trails panel has a new Trails near you section. Pick near my location, the middle of the map, or the spot you pressed, tap Find trails, and it lists named public trails within about 4 miles, closest first, with distance, length and who mapped it. State park and forest trails in Pennsylvania, volunteer mapped trails everywhere.
- Tap a trail and the map zooms out to show all of it, with a card that has its details and a Back to list button. Nothing is copied into My trails.

## Build 5.47.0 (2026-12-30)
- Colorado hot springs from the state geological survey (on by default), and BLM Colorado campgrounds, trailheads and boat ramps (off by default).
- Left out on purpose: avalanche terrain (no open state data), and state trust land (mostly closed to the public).

## Build 5.46.0 (2026-12-30)
- Also new: past wildfire burn areas since 2000 (US, off by default), and for Colorado earthquake faults, mapped landslides and state park and wildlife area boat ramps. State trust land was left out on purpose because most of it is closed to the public.
- New gold layer across the US from the USGS old mineral records: mines, prospects and places where gold was noted. On by default, with a note that locations are rough and the sites are dangerous. Tap a dot for the USGS record.

## Build 5.45.0 (2026-12-30)
- Colorado is now a covered area. New layers: abandoned mine openings on national forest land (Colorado Geological Survey), oil and gas wells (state), and state parks and wildlife areas (Colorado Parks and Wildlife).
- New nationwide layer: federal mining claims from the Bureau of Land Management, gold included. Claims are only placed to the nearest quarter section, so the popup says the outline is rough, and claimant names are not requested or shown. It is off until you turn it on.
- About page and credits updated.

## Build 5.44.0 (2026-12-30)
- The whole app now uses the Sashy look: near black panels, thin gray borders and Electric Green for buttons, titles and highlights. Warnings and cautions stay amber so they still stand out, and the colors of the map data are unchanged.
- The Under your feet card is now the centerpiece: a soft green edge, a bolder verdict line, a glowing result box that changes color for clear, near and mined ground, and a glowing depth strip.
- The zoom and locate buttons on the map match the new dark squares.

## Build 5.43.1 (2026-12-30)
- The map credits (Leaflet, USGS, OpenStreetMap and the others) now fold into a small i button at the bottom left of the map. Tap it to read them, and it closes by itself. The full list stays in the ? panel.
- The yellow notices under the top strip no longer run underneath the Search, Key and ? squares.

## Build 5.43.0 (2026-12-30)
- New layout. The two rows of round buttons at the top are gone. The top now holds one thin strip with the GPS status in green monospace, with Search, Key and the ? button as small squares on the right.
- A bottom bar holds Layers, Pins, a green Follow button in the middle (it glows while it follows you), Trails and More. More holds Add a pin, Draw, Rocks and gems, and Eras.
- Add a pin is also the first button in the My pins list.
- The Trails panel now starts with two switches, Public trails and My recorded trails (the same switches as in Layers), then your own recorded trails below.

## Build 5.42.2 (2026-12-30)
- The in-app browser notice now says Messenger or Facebook when it cannot tell which of the two opened the link, since they look the same to the app.

## Build 5.42.1 (2026-12-30)
- The in-app browser notice no longer assumes Chrome. On Android its button is now Open in my browser and opens the link in whatever browser the phone uses by default. Copy link and the app's own Open in browser menu remain as backups.

## Build 5.42.0 (2026-12-30)
- Links opened inside Messenger, Facebook, Instagram, Snapchat or TikTok now show a notice: those apps use their own browser with its own empty pin list. On Android an Open in Chrome button tries to reopen the same link in Chrome, with a Copy link button as a backup.
- The card for received pins now warns when you are in one of those browsers, since pins added there stay there only.
- A shared single spot link now also opens the spot card, so Drop a pin here saves it.
- The My pins note now explains that pins live in one browser and that Back up and Restore move them.

## Build 5.41.0 (2026-12-30)
- California region with seven layers, all from free state data, live only: regulated mines (Department of Conservation), oil and gas wells, earthquake faults, state parks, state park campgrounds, Fish and Wildlife public lands, and coastal boat launches. Mines, parks, Fish and Wildlife lands and boat launches start on; wells, faults and campgrounds start off.
- New nationwide public land layer (USGS Protected Areas Database, public domain) colored by manager: BLM, Forest Service, Park Service and more. It works anywhere in the US and starts off.
- Not added: abandoned mine locations and current fire hazard zones (the state services need a sign in token), parcels, and lake depths (no free statewide source).

## Build 5.40.2 (2026-12-30)
- Boat charts no longer paint NOAA's land color over the map. Only depths, hazards, buoys, lights and boating services draw now, so inland areas keep their normal topo map.

## Build 5.40.1 (2026-12-30)
- Fixed the NOAA boat charts layer. The first version asked NOAA for pre-made tiles that its server rejects, so no chart showed. It now asks NOAA's chart display service for chart pictures directly. Charts start showing at zoom 7.

## Build 5.40.0 (2026-12-30)
- NOAA boat charts: a new layer in Layers that draws NOAA Office of Coast Survey nautical charts (water depths, channels, markers and hazards) for US coastal waters. Off until you turn it on, uses mobile data, and shows a not-for-navigation notice when you turn it on, in the Key, in the map credit line and in About.

## Build 5.39.1 (2026-12-29)
- Florida state forests (Florida Forest Service) added to the Florida layers, on by default.
- Property lines for Lee County, Florida (Lee County GIS and the Lee County Property Appraiser): the line, parcel number, land use, zoning and size only. Owner names, addresses, sale prices and tax values are not requested. Off until you turn it on in Layers, and it shows when you zoom in close over Lee County.

## Build 5.39.0 (2026-12-29)
- Florida: nine new layers that only load over Florida (they need a signal and most appear when you zoom in to about the neighborhood scale): springs, wildlife management areas with their entrances, state parks with their entrances, state park campsites, boat ramps, oil and gas wells, phosphate mines, reported sinkholes, and lake depth lines for select lakes. Springs, parks, wildlife areas and boat ramps are on by default, and the rest are in Layers. Data is from the Florida Department of Environmental Protection, its Florida Geological Survey, and the Florida Fish and Wildlife Conservation Commission, credited in About and in each tap card. Sinkhole dots are worded as reports because the state did not check most of them. The Layers list, Key, first-visit message and spot card know about Florida.

## Build 5.38.0 (2026-12-29)
- World rock map: a new checkbox in Layers colors the ground by rock type and age anywhere in the world, from Macrostrat (CC BY 4.0, credited on the map). With it on, the card for a pressed spot names the rock, its age and the original map it came from. It is visible everywhere, not only in the United States, needs a signal, and is not saved offline.

## Build 5.37.1 (2026-12-29)
- Outside the United States the map no longer asks the state and federal data services for anything, so the "still loading" message for water wells, wetlands and springs no longer appears there. Public trails from OpenStreetMap still load anywhere.
- Rock lookups outside Pennsylvania now say the rock map only covers Pennsylvania so far, instead of saying no rock unit is recorded.
- The "Property lines are off" line no longer shows on the card for a spot outside the United States.

## Build 5.37.0 (2026-12-29)
- Sun and moon: the card for a pressed spot now shows today's first light, sunrise, sunset and last light for that spot, in your phone's time zone, plus the moon's phase and how much of it is lit. Worked out on the phone from the date and the spot, so it works with no signal and anywhere in the world.
- Coordinate format: a new setting in Layers switches how spots are shown and copied between decimal degrees, degrees and decimal minutes (many handheld GPS units), degrees minutes seconds, and UTM grid. Links to a spot still carry exact decimal degrees.
- Pins as GPX: My pins has a new Export GPX button that saves your pins as waypoints for handheld GPS units such as Garmin and for other mapping apps. Photos and drawn areas are not included.

## Build 5.36.1 (2026-12-29)
- The layers that only have data for the United States (flood zones, wetlands, springs and seeps, soils and ground colors, terrain shading) now hide from the Layers list and the Key when the map is somewhere else in the world, with a short note saying why. They are hidden, not removed, and come back as soon as the map is over the United States or you tap Show all layers. The spot card outside the US now says no land data covers that part of the world yet and that pins, trails and photos work anywhere.

## Build 5.36.0 (2026-12-29)
- Works outside the United States: place and address search now covers the whole world when the map is away from the United States, and the Search everywhere button now searches the whole world instead of only the United States. Results near the part of the map on screen come first.
- Auto map picture: away from the United States (the USGS topo map only covers the US) Auto now shows the street map instead of empty squares, and still switches to satellite when zoomed in close. It follows you as you cross the edge of the US. The satellite safety net uses the street map outside the US.
- The utility line warning no longer assumes the United States. Where it said to call 811, it now says to call 811 in the United States, and elsewhere to contact the local utility companies or the authority that handles dig safety.
- Typed coordinates are only read as west longitude by default when the map is over the United States.

## Build 5.35.1 (2026-12-29)
- Satellite safety net: if the Esri satellite pictures fail to load four times in a row (an outage, or the free monthly limit running out), the map switches to the USGS aerial photos on its own, shows a short message, and tries Esri again after about 10 minutes. Before this, the satellite view would have gone blank. Nothing changes while Esri is working. The USGS pictures are less sharp when zoomed in close.

## Build 5.35.0 (2026-12-29)
- Boat launches and fishing access: a new Layers checkbox, on by default, shows the Pennsylvania Fish and Boat Commission's list of fishing and boating access areas as blue dots from about the 2 mile scale. Tap a dot for the water, town, ownership type, and what the state lists there (ramp, dock, pier, shore fishing, parking, trailer parking, accessibility features, possible fee). The state calls these public or semi-public, so the popup tells people to check rules and conditions before going. Pennsylvania only (it follows the area-aware Layers list), live only, not saved for use with no signal, and hidden in Eras view.

## Build 5.34.0 (2026-12-29)
- The Layers list now follows the area on screen. Layers that only cover Pennsylvania (mine maps, quarries, wells, public land, lake depths, pipelines), Luzerne County (property lines) or New Jersey are shown only when the screen touches that area, so the list does not grow as places are added. A line at the bottom says what is not available there, with Show all layers to see everything and Request this place to email a request. Your on and off choices are kept for hidden layers, and the Key hides rows for layers that do not cover the area.
- Press and hold on a spot outside Pennsylvania now says that mine, quarry and well data is not available there yet (New Jersey gets its own wording). A short message appears the first time the map moves into a different area during a visit.

## Build 5.33.0 (2026-12-29)
- New Jersey: two new Layers checkboxes, on by default but only loading when the map is over New Jersey and zoomed in to about the 1 mile scale. New Jersey abandoned mines shows the state's list of abandoned mines as dots (mineral, years worked, town and county, notes). The state says the dots show specific and general locations, so a dot can be off. New Jersey protected open space outlines state, local and nonprofit parks, forests and preserves from the Green Acres program, with who manages it and what access is listed. Outlines are not surveys and being on the map does not mean the public may enter. Both are live only, are not saved for use with no signal, and are hidden in Eras view. About and the popups carry the credit statement New Jersey's data terms ask for.

## Build 5.32.1 (2026-12-28)
- Fix: map popups (quarries, mines, lake depths and the rest) no longer slide under the top buttons and loading chips. When a popup opens, the map moves so the whole popup sits below the top bar and above the bottom sheet.

## Build 5.32.0 (2026-12-28)
- Lake depths: a new Layers checkbox, off by default, shades Pennsylvania state park lakes from light blue (shallow) to dark blue (deep), using the state's lake depth maps. Tap the water to see the mapped depth, or press and hold and the spot card shows it. Depths are for the normal water level and are not for navigation, swimming, diving or ice. Only state park lakes are mapped. It needs signal and is not saved for use with no signal. It is hidden in Eras view.

## Build 5.31.2 (2026-12-27)
- New pin type: Camp (tent icon, brown). It appears in the pin type list, the Pins filters, search, counts, the Key and GPX and share files like the other types. An older copy of the app that opens a shared camp pin shows it as Other.

## Build 5.31.1 (2026-12-27)
- Terrain shading now retries. A tile that errors, or takes more than 30 seconds, is asked for again up to 4 more times, with a short wait between tries, so a slow USGS server no longer leaves blank patches. Tiles are also bigger (about 4 times fewer requests) and fewer are loaded past the screen edge.

## Build 5.31.0 (2026-12-27)
- Terrain shading: a new Layers checkbox, off by default, lays a USGS lidar hillshade over the map. Light comes from several directions, so old dumps, caved openings, rail and tram grades, foundations and trenches show up as bumps and cuts. It starts at about the 5 mile scale and has a Light, Medium and Strong setting.
  - Source: the USGS 3D Elevation Program map service, which is public domain. The credit "Map services and data available from U.S. Geological Survey, National Geospatial Program" shows in the map corner while the layer is on, and the Key and About list it. No USGS logo is used.
  - Live only. The service does not allow its tiles to be exported, so it is not saved for use with no signal.
  - A toast appears once if the USGS server does not answer.
  - Key row, About paragraph and help line added. No state backup yet, because the state's hillshade terms are not confirmed.

## Build 5.30.0 (2026-12-27)
- Backup copies so a down server no longer blanks a layer. Each is tried only when the first server fails, then your saved copy:
  - Mine outlines: two copies on Penn State's PASDA servers (the 2024 edition).
  - Mine portals: two PASDA copies of the legacy portals list, with its shortened field names mapped back.
  - Flood zones: a NASA copy of the FEMA flood layer.
  - Wetlands: the Fish and Wildlife Service's own web address as a second route.
  - Springs: the USGS hydrography maintenance server.
  - Ground elevation: the same USGS elevation model asked a second way (meters converted to feet).
  - State forest, park and game land outlines: the state's second server name.
- Still single source: mine shafts, coal seam heights, quarry permit outlines, property lines (Luzerne County), bedrock and soil map pictures.

## Build 5.29.2 (2026-12-27)
- Quarry and mine operations: when both state copies of the list do not answer, the app now also tries two copies of the 2024 edition on the state's newer server before using your saved copy. Those copies may be missing newer records.

## Build 5.29.1 (2026-12-27)
- Gas pipelines: when the main federal pipeline server does not answer, the app now tries two other servers that carry the same federal energy data, then your saved copy. Saved areas can also download the pipelines from any of the three.

## Build 5.29.0 (2026-12-27)
- Public trails now also include named paths mapped by OpenStreetMap volunteers (rail trails, county and township trails, local paths) from about the 1.5 mile scale, drawn as a dotted light pink line so they are easy to tell from the official state trails (dashed pink).
- Tapping one says it is volunteer mapped and not an official record, and shows the type, surface, manager and mapped uses when those are recorded. It does not say whether you may walk it.
- OpenStreetMap is credited in the map corner while these trails are showing, in the Key, and in the About card. The data comes from the OpenStreetMap contributors under the Open Database License. It is requested from a public server that allows apps, with a message if it does not answer. The state trails still show on their own.

## Build 5.28.0 (2026-12-27)
- The Inspect button is gone. It was easy to bump, and while it was on every tap on the map opened the underground report. Press and hold the map is now the one way to check a spot, and the help and welcome text say so.
- Searching for a place or sharing a spot still holds that spot on screen. Tap Follow to return to your own location.

## Build 5.27.1 (2026-12-27)
- The Key now lists only the layers that are switched on (and hides the layer rows during Eras), so it no longer needs scrolling. It also has a row for public trails.

## Build 5.27.0 (2026-12-27)
- New Layers option: Show public trails (state parks and state forests). It draws the state's trail lines in pink, from the Pennsylvania DCNR park trail survey and the state forest trail list, once you are zoomed in about as far as the 3 mile scale. It is off until you turn it on.
- Tap a trail for its name, the park or forest, length, difficulty, the uses the state lists (hiking, biking, horses and so on), and the state's own description. Show the whole trail zooms out to the full route, draws it and keeps it until you tap the pink chip to clear it.
- These are state records. Trails can be closed or missing from the data, and unmapped paths are not shown. This is separate from Trails, which still records and keeps your own routes.
- The Eras view hides public trails along with the other data layers.
- Search: while the state mine lists are still answering (up to about 15 seconds), the results now say so, so a missing mine name is no longer mistaken for no match.
- Place and coordinate results that land on a property now zoom out so the whole property shows above the bottom card, instead of opening so close that only the property lines are visible.

## Build 5.26.2 (2026-12-27)
- Search now has a Copy this list button. It copies every result as plain text, including ones hidden under Show more: the name, where it is, and the coordinates when known. Paste it into a note or message instead of taking screenshots of a long list.

## Build 5.26.1 (2026-12-26)
- Eras: the Done button closed Eras and brought every shaft and layer back. It is now "Hide this box", which clears the box so you can see the map while the chosen eras stay isolated. Tap Eras to open the box again. "Exit Eras" in the box puts every layer back.

## Build 5.26.0 (2026-12-25)
- New Eras button in the top bar. It hides the other data layers (shafts, wells, parcels, flood, wetlands, soils and so on) and shows only the coal mine outlines, colored by the year each was last mined: 1899 and earlier, 1900 to 1929, 1930 to 1949, 1950 to 1979, 1980 and later, and date not recorded.
- Tap a color to see only that era, then tap others to add them. Show all brings everything back. Each color shows how many outlines are on the screen. Done, or opening Layers, puts every layer back the way it was.
- The dates are the state's "last mined" text, which is not always a real date (many share a placeholder year), so the eras are a guide. Eras only start once you are zoomed in as far as the mine outlines.

## Build 5.25.8 (2026-12-24)
- Address search tries more forms before giving up: as typed, then without the house number, then with commas and the state spelled out ("Old Trail Road, Tunkhannock, Pennsylvania"), then just the town. A message says what it fell back to, for example "I could not find that street, so these are the town."

## Build 5.25.7 (2026-12-24)
- Address search now retries without the house number when a street address finds nothing, and says "That house number is not on the map, so these are the street." Many country roads have no house numbers on the free map the lookup uses, but the street itself is there.
- A search that is clearly a street address (a house number and a word like road or street) no longer goes to the state mine lists, and no longer shows "no mine or quarry name matched" under the address result.

## Build 5.25.6 (2026-12-24)
- The outline of a mine picked from search is now drawn without the yellow fill, so the photo shows through, with a thinner dark edged yellow line.
- Shaft and portal points for the same mine are drawn as red dots with a white ring, since those are the places where the mine opened at the surface. The chip tells you when red dots are shown.

## Build 5.25.5 (2026-12-24)
- Mine name search no longer requires words like breaker, washery, plant, pit, tunnel or drift. The state lists name collieries, not the buildings on them, so "Sullivan Trail Breaker" now looks for "Sullivan Trail" and ranks names with the extra word higher.
- When no mine or quarry name matches, the message now says so, with a tip to try just the main name, instead of showing only the address search result.

## Build 5.25.4 (2026-12-24)
- Mine search shows 8 results at first, with a "Show more" button that adds 10 at a time, up to 40.
- Mine search is now two steps. It first asks the state lists only for the distinct names, with no shapes, which is small and fast and finds many more mines than before. The outline is downloaded only when you tap a result, and if that fails the app says so and you can tap again.

## Build 5.25.3 (2026-12-24)
- The outline of a mine picked from search now stays on the map until you clear it. It is drawn with a dark edge, a bright yellow line and a light yellow fill so it stands out from the normal layers. A yellow chip under the top buttons says "Showing: (mine name)" and clears the outline when tapped. Picking another search result replaces it.

## Build 5.25.2 (2026-12-24)
- Mine name search now corrects common typos in the usual mining words, so "callery" is read as "colliery" and "Hudsen" as "Hudson". Only a short list of common words (colliery, shaft, slope, company, Delaware, Hudson, Lackawanna and similar) is corrected. Specific mine names are never changed.
- Outlines the state list marks as "Undetermined" or "Unknown" no longer show that as the name or rank first. They appear at the bottom as "Name not recorded", with the operator listed.

## Build 5.25.1 (2026-12-24)
- Mine name search fix. The state mine list writes the company as "Delaware and Hudson Coal Company", so typing "D. & H." found nothing. Search now reads D&H, D and H, DNH, DL&W and P&R as the spelled out company names, and number words such as "three" as digits. Common words (No, colliery, mine, coal, company) no longer have to match, they only move better matches to the top, because many outline names do not contain them.

## Build 5.25.0 (2026-12-24)
- Search now finds mines and quarries by name. Type something like "No. 3 Colliery" or part of a mine name and a "Mines and quarries" group appears with matches from the state lists of mine outlines, shaft entries, mine portals, abandoned mine land and quarry permits. Tapping a result jumps to the mine and outlines it for a few seconds. Matching ignores punctuation and capital letters, treats "number" as "No", and needs every word you typed. If a state list does not answer, the saved areas are searched instead. Only names are searched. Owner names and permit holders are never asked for.

## Build 5.24.3 (2026-12-23)
- The orange saved copy chip now says why it appeared and which layers are using saved data. When you have a connection it says a data server is not answering and that your connection is fine, for example "A data server is not answering (your connection is fine). Using your saved copy from Dec 23, 2026 for mine outlines, gas and oil wells. Tap to try again." With no connection it starts with "No connection."

## Build 5.24.2 (2026-12-23)
- The USGS satellite choice no longer goes black when zoomed in close. USGS has no photo tiles past about the 500 ft scale, so the photos now stop there and are stretched when you zoom further, the same way the USGS topo map already does, with the "map picture ends at this zoom" message.

## Build 5.24.1 (2026-12-23)
- New base map choice in Layers: "Satellite, USGS (to compare)". It shows the public domain USGS aerial photos, so they can be compared with the Esri satellite view. Nothing else changes; Auto still uses the Esri satellite when zoomed in. USGS photos are the only satellite source that can be saved for use with no signal.

## Build 5.24.0 (2026-12-23)
- Saved areas can be renamed. Each one in the Saved areas list has a Rename button.
- Search finds saved areas. Typing part of a saved area's name, or the words "saved area", lists it under "Your saved areas", and tapping it jumps the map to it, the same as Show.
- Jumping to a pin from the Pins list or from Search now goes straight there with no slow pan, and a drawn area or line pin fits on the screen instead of zooming in on its middle.

## Build 5.23.2 (2026-12-23)
- The Show button on a saved area now jumps straight to it. The previous fix left room for the Saved areas panel, which left so little visible map that the view zoomed far out instead. Now Show closes the panel, turns Follow off, jumps to the box with no animation, and outlines the box for a few seconds.

## Build 5.23.1 (2026-12-23)
- The Show button on a saved area now takes you to it. It turns off Follow first, because Follow pulled the map straight back to your location after the jump, and it leaves room for the Saved areas panel so the whole box is visible above it.

## Build 5.23.0 (2026-12-23)
- Saved areas for use with no signal. Layers now has a Saved areas screen. "Save what is on screen" downloads the map data for the box you are looking at (up to about 10 by 10 miles) and keeps it on the phone: mine outlines, shafts and portals, coal seam heights, abandoned mine land, gas and oil wells, water wells, quarry outlines and operations, protected land, public land, flood zones, wetlands, springs, gas pipelines, and Luzerne County property lines (outlines and parcel ID only, no owner or value fields). Each area lists its date, size and age, with Show, Refresh and Delete.
- A live request always goes first. The saved copy is only used when a server does not answer or there is no signal. When it is used, a chip at the top says so with the date, and an open report says so too. Tap the chip to try live data again.
- Saved copies do not update by themselves. Refresh downloads an area again, keeping the old copy of any layer that fails to download. A chip reminds you when a saved area is over 30 days old.
- The app page itself is now kept on the phone (a small service worker, sw.js), so it opens with no signal after one visit. With signal the page always comes from the network first, so new builds arrive as before. Map pictures are not saved yet, so the background is blank with no signal.
- More backups used with signal: quarry operations and gas and oil wells now also try PASDA's second host name, and abandoned mine land falls back to PASDA's copy of the same DEP list if DCNR's server fails.

## Build 5.22.1 (2026-12-22)
- Trail recording keeps up better. A point is now saved after about 6 ft of movement instead of 16 ft, and the green line is drawn out to your current position so it no longer trails behind the blue dot. The phone is asked for fresh GPS readings only, not readings up to 2 seconds old. The saved trail is still smoothed and thinned when you stop, as before.

## Build 5.22.0 (2026-12-22)
- Backup sources for two layers, used only when the main PASDA copy fails. Gas and oil wells fall back to DEP's own server (Oil and Gas Wells All layer), and protected land falls back to DCNR's Conservation Explorer (easements and farm easements only). The map and reports use them the same way, and the protected land source line names the one that answered. If both the main and the backup fail, the "did not load" notice shows as before. Quarry operations have no backup yet. Help text names the backup for protected land.

## Build 5.21.2 (2026-12-22)
- Reports no longer call a river or lake a wetland. When only open water is found the Wetlands section says "Mapped open water that touches..." and gives a short note about asking the township and DEP before building near it. A mix says "Mapped wetlands and open water". Wetlands alone read as before.

## Build 5.21.1 (2026-12-22)
- The Welcome card now explains what each button does (Follow, Inspect, + Pin, Pins, Draw, Search, Rocks, Trails, Layers, Key), and puts the not a survey and call 811 notice first. It scrolls on a small screen.
- The Align button moved off the main screen into Layers, as Align the mine map under the mine checkboxes. It opens the same panel, and saved alignments are unchanged. The guide text was updated to match.

## Build 5.21.0 (2026-12-22)
- A small ? button next to Key opens the About the map guide from anywhere on the map. The guide now opens above the report screen too.
- A short Welcome card appears the first time the app is opened, after the Read this first notice. It says what the map shows, that it is rough clues and not a survey, how to press and hold, and to call 811. It offers Got it or Read the full guide, and does not come back.
- A How to read this report link sits on the report screen and at the bottom of the card that opens when you press and hold the map. It opens the guide at the Press and hold the map section.

## Build 5.20.3 (2026-12-22)
- When a report finds no wetland, the Wetlands section now also says that ponds and open water you can see on the base map may be missing from the data, so check the map and look on the ground.

## Build 5.20.2 (2026-12-22)
- Reports now list lakes and rivers in the Wetlands section, as "Lake (open water)" or "Riverine (open water)", so a pond or lake on a property is no longer left out. The map layer still leaves them off, since the base map already draws them. The report no longer says lakes and rivers are left out.

## Build 5.20.1 (2026-12-22)
- The card's picker is now labeled "What the report covers". The main button names what it will report on: "Learn about this property", "Learn about" and the title of a drawn area you are inside, or "Learn about this spot" with the size in brackets, such as "(500 ft)" or "(a quarter mile)". An area traced with Draw shows "Learn about this area". Help text updated to match.

## Build 5.20.0 (2026-12-22)
- The report picker on the card now also shows on a selected Luzerne property. The list reads: This property (inside the property lines), selected by default, then your saved drawn area if you pressed inside one, then 500 ft, a quarter mile, a half mile or a mile around the spot. Choosing the property gives the same whole-property report as before. Choosing a drawn area or a size gives the area report for that ground, so you can check the land next to a property, or a drawn area that overlaps it, from the same spot. The button reads "Learn everything about this parcel" when the property is chosen and "Learn about this area" otherwise, and the dashed circle shows only when a size is chosen. An area you traced with the Draw bar's Report on this area button still has no picker. Help text updated.

## Build 5.19.5 (2026-12-22)
- The soils list now says "and 1 smaller soil area" when there is one, instead of "1 smaller soil areas".

## Build 5.19.4 (2026-12-22)
- The soils line that lists drainage shares no longer shows classes that round to 0%, such as "0% not rated". The colored bar still counts them.

## Build 5.19.3 (2026-12-22)
- Report wording. The layer sections now say "in the data returned" instead of "in the data returned for this area", which read badly next to "touches this area". The soils section no longer shows "About 0% of the outline has no soil area mapped"; that line now only appears when at least 1% of the outline has no soil mapped.

## Build 5.19.2 (2026-12-22)
- Press and hold inside an area you drew and saved (Draw, Area) and the size picker on the card now lists it first, as "Your drawn area" with its title, and it is selected by default. The report then covers that outline: the header names it and gives its acres, and the Area section says it is only as accurate as your tracing. Pick a radius from the same list to check a circle around the spot instead, or pick the drawn area again to switch back. Outside any drawn area the picker shows only the radius choices, as before. Only saved area pins are offered, not point pins or lines, and when more than one saved area holds the spot each one is listed.

## Build 5.19.1 (2026-12-22)
- Report wording fixes. The Quarries, Protected land, Public land, Flood zone and Wetlands sections now say "in the data returned for this area" instead of "in the data that has loaded", since a report fetches its own data for the ground it covers. The lines about how far zoomed in each layer loads on the map no longer appear in reports, where they only confused. In a circle report, a quarry or mine operation record now shows its distance from the spot you pressed (for example "0.3 mi from the spot") instead of the distance from the edge of the circle.

## Build 5.19.0 (2026-12-22)
- Reports now check every layer for the ground they cover, whether the layer's switch is on or off in Layers, and without drawing anything on the map. Quarries, protected land, public land, flood zones, wetlands, water wells, springs and gas and oil wells are all looked up when the report opens, so a layer you turned off no longer shows up as "switched off" in the report. Each section shows "Checking..." until its answer arrives, opens itself when it has something to show, and says plainly when a list did not load. If a service holds more records for the area than it returns at once, the section says the list may be incomplete. Flood and wetland outlines far from the screen work too, because the lookup does not depend on zoom.
- A report covers the whole property inside a Luzerne County property outline, as before. Anywhere else it now covers a circle around the pressed spot. The card has a size picker (500 ft, a quarter mile, a half mile, a mile) with 500 ft as the default, a dashed circle on the map shows the coverage, and the report header says which size was used. The choice is remembered.
- Draw has a new Report on this area button. Trace a boundary with the Area option and the report covers the outline you drew, with its acres in the header and a note that it is only as accurate as the tracing and is not a survey. The card for a drawn area has the same Learn everything button and the underground and pin buttons.
- Wording in an area report says "area" where a parcel report says "parcel" or "property", and the rough-clues notes explain what a drawn boundary or a circle is and is not.
- The Layers list now has one trails switch, "Show my recorded trails (names show when zoomed in)", in place of the two separate ones. Names still only appear when zoomed in.
- New help paragraph "What a report covers".
- Quarry operation and protected land list parsing was moved into shared helpers so the report and the map read the data the same way.

## Build 5.18.0 (2026-12-22)
- New: a Flood zones layer from FEMA's National Flood Hazard Layer. It shows the 1% annual chance zone (often called the 100-year flood zone), the regulatory floodway, the 0.2% annual chance zone (500-year) and areas of undetermined hazard. Land with minimal flood hazard is not shaded. Tap a zone for its FEMA zone letter, what it means and the base flood elevation where FEMA gives one. Loads from about the 2 mile map scale.
- New: a Wetlands layer from the US Fish and Wildlife Service National Wetlands Inventory. Forested or shrub wetlands, emergent wetlands and ponds are drawn in different colors. Lakes and rivers are left to the base map. Tap one for its type, the inventory code and its size. Loads from about the half mile map scale, since the service returns at most 500 wetlands at a time.
- Each layer has its own switch in Layers, a Key entry, a Layers help paragraph, a chip on the parcel card and spot card, and its own report section. A parcel counts as touching a zone or wetland when any part of it overlaps, including a long strip that crosses the parcel, and the report says that this does not show how much of the parcel is inside.
- The wording says plainly what these maps are not: flood zones are only as current as FEMA's last study and do not mean a spot outside them cannot flood, flood insurance and lending use the official FEMA map, and the wetland map is not a legal wetland determination and misses small and some farmed wetlands.
- If a server refuses the filter that leaves out minimal-hazard land or lakes and rivers, the app asks again without the filter and filters the results itself.
- Not tested on a phone: I could not query either service from here. FEMA's page blocked my reader, so the layer and field names come from FEMA's legend and from copies of the same layer.

## Build 5.17.18 (2026-12-22)
- New: the Camping line on state forest popups and the report now ends with a pack it out line. For Pinchot it says there are no trash cans or other facilities at state forest campsites, so pack out everything you pack in and leave the spot cleaner than you found it, which matches the state's Pinchot camping page. Other state forests get the same advice worded as good practice, since only the Pinchot page was checked.

## Build 5.17.17 (2026-12-22)
- New: state forest popups and the Public land section of the report now have a Camping line. For Pinchot State Forest it says that backpack camping with a tent is allowed in most areas without a permit for one night in one spot, except in designated Natural Areas, that a free permit is needed to stay longer, and that camping with a vehicle is only at designated sites reserved through the state. Other state forests say rules differ and to ask the forest district office. Parks and game lands get no camping line.
- Fires are left out on purpose, so the app never suggests a fire is allowed on a dry day. The existing line that closures and rules are set and posted by the state still shows.
- Change: a state forest named just "Pinchot" in the state record now shows as "Pinchot State Forest".

## Build 5.17.16 (2026-12-22)
- Fix: state forest land in the Public land layer showed as "NA, State park". The state fills the park name with the text "NA" on land that is not a park, and the app took it as a real name. "NA" and similar placeholders are now treated as blank.
- Fix: a piece with no name that the Bureau of Forestry manages now shows as "State forest land", with the forest district and the manager. "BOF" is spelled out as Bureau of Forestry. Pieces with no name and no such manager, such as private land inside a forest, are still left out.
- The same placeholder fix applies to the protected land popups.

## Build 5.17.15 (2026-12-22)
- Change: the Public land layer now loads from about the 10 mile map scale instead of the 1 mile scale, so you can scan a county for state forests, parks and game lands and zoom into them. The other layers keep their closer cutoffs.
- Change: farther out, the outlines are simplified so they load faster. Zoomed in close they are drawn in full detail.
- Change: the notice at the top no longer asks you to zoom in closer for public land.
- Not tested on a phone: I could not query the state service from here. A county-sized area could be slow, and the service returns at most 1000 pieces at a time, which would show a "too many" notice.

## Build 5.17.14 (2026-12-22)
- New: a Public land layer showing state forests (including Pinchot State Forest), state parks and state game lands, from the Pennsylvania DCNR Bureau of Forestry. Blue-green outlines; tap one for the name, the kind of land, who manages it, the forest district and the acres. Press and hold on a spot or parcel and the card shows a public land chip. The report has a Public land section. A switch in Layers turns it off.
- The wording says that public land is not open every day everywhere: closures, hunting seasons and rules are set and posted by the state, and private land can sit inside an outline. Federal land and county or town parks are not in this layer yet.
- Terms: the service shows a state disclaimer (for demonstration, education, planning and monitoring; no warranty; users hold the Commonwealth harmless) with no use restriction and no credit requirement. The app credits PA DCNR, Bureau of Forestry in the popup, report and About page.
- The kind of land is worked out from which name fields are filled in (game land number, state park name, state forest name, natural area name). Pieces with none of these, such as private land inside a forest, are not drawn. I could not query the live service from here, so the real data is not yet checked.

## Build 5.17.13 (2026-12-22)
- New: a Protected land layer showing conservation easements, held by land trusts and by governments (including farmland preservation easements), from WeConservePA through PASDA. Green dashed outlines; tap one for the name, who holds it, the purpose, whether the public has access, how long it lasts and the year it was set up. Press and hold on a spot or parcel and the card shows a protected land chip. The report has a Protected land section. A switch in Layers turns it off.
- The wording says plainly what an easement is and is not: the land stays private, the easement does not let the public in unless the deed says so, what is allowed is in the recorded deed, and no outline does not mean unprotected.
- Not included yet: public parks, state game lands, state forests and local parks. The layers that hold them were not checked for terms. One WeConservePA layer, the private conserved land layer, says its data may not be used to make products sold for a profit without The Nature Conservancy's consent, so it is not used.
- Only the two easement layers are read, and those pages state no use restrictions and no credit requirement; the app credits WeConservePA in the popup, report and About page anyway.
- Not yet tested on a phone: I could not query the state service from here. If no green outlines appear in an area you know has an easement, or the report says the list did not load, tell me.

## Build 5.17.12 (2026-12-22)
- Change: the springs layer now sends a second identical request if the first has not answered in 12 seconds, or fails sooner, and uses whichever answers first. The federal service that holds the springs has been timing out often.
- Change: springs already loaded in this visit are remembered. Panning or zooming to a spot that sits inside an area already loaded shows the dots again without asking the server.
- Change: when springs do not load, the notice now says how long the app waited, such as "timed out after 42 s", so a slow service can be told apart from a dead one.
- Fix: the report and parcel card said "Springs and seeps: 0 within 500 ft" when the springs had not loaded. They now say the layer did not load, so it was not checked.
- Not fixed: if the federal service is slow for everyone, this only reduces how often the notice appears. A saved copy of the springs inside the app would end the dependence and is not built.

## Build 5.17.11 (2026-12-22)
- Fix: the state quarry and mine operation records were being picked by the word "quarry" in the site name. The state keeps several records per site, such as discharge points and stormwater permits, so a discharge point at a quarry could show as a quarry. The type now comes from the state's own type column, and only surface and underground mine records are kept.
- Fix: underground mine records were being skipped because the state calls them "Underground Mine". They are now kept.
- Fix: the type shown in the popup repeated the site name. It now shows the real type, the state's size class and the status.
- Change: records the state marks as proposed but never built are left out, and the permit holder name is no longer requested or shown, since small quarries list a private person.

## Build 5.17.10 (2026-12-22)
- New: the Quarries layer now also reads the state's list of quarry and non-coal mine operations, shown as light dots with a violet edge. The permit outlines are the state's historic list and miss quarries that are working today, as found at a working quarry that showed no outline. Tapping a dot shows the site name, company, type and status. The property card and report name any such record on the parcel or within about half a mile of a picked spot.
- Fix: the Quarries line in the report now says that a missing outline does not mean there is no quarry.
- Fix: the "How rough is this?" section said the depth to rock figure comes from a state model even when the report had just said the model is not answering. It now leaves that sentence out when the model is down.
- Fix: the "How rough is this?" section talked about a property line outline at spots that have none. That sentence now shows only when there is an outline.
- Not yet tested on a phone: the new records come from a state map service I could not query from here. If no dots appear, or the report line says the list did not load, tell me.

## Build 5.17.9 (2026-12-21)
- New: the Mines section of the property card and report, and the Under your feet list, now end with a plain note. The outlines are the state's summary of the mine maps it has traced, the original scanned mine maps can show more tunnels, shafts and workings, and ground with no outline may still have been mined. No scanned map data is shown or copied.

## Build 5.17.8 (2026-12-21)
- Fix: pressing and holding a spot in Luzerne County while zoomed far out said "No property outline here (Luzerne County only)". The outlines simply are not loaded that far out. It now says to zoom in closer to select a whole parcel.
- Fix: the orange "Still loading" and "Zoom in closer" notices could stretch under the Key and Rock color key buttons on the right and cover them. The notices now stop short of those buttons and wrap onto more lines.

## Build 5.17.7 (2026-12-21)
- Fix: after picking a spot (press and hold a parcel, then "Underground report here", or the full underground report button in a popup), the Under your feet check jumped back to wherever you were standing on the next GPS update. A picked spot now stays checked and Follow is switched off so the map does not pan back to you.
- To go back to your own location, tap Follow, or switch Inspect off.

## Build 5.17.6 (2026-12-21)
- Water wells: the state well list is very large and often slow to answer. If the main copy has not answered in 10 seconds, or fails sooner, the app now also asks a second copy of the same state records on the same server, and uses whichever answers first.
- The loading notice now says "Taking a while, still loading" instead of "Slow connection", since the slowness is usually the state server and not your phone signal.
- Not confirmed on a phone yet. If both copies are slow the notice will still appear and then say timed out.

## Build 5.17.5 (2026-12-21)
- Fix: "Likely rock did not load: no connection or blocked". With garnet and fossil rock both on, the rock request's web address was over 3,000 characters, and the state server appears to cut off long addresses. A long request is now sent in the request body instead, with the short form as the backup, and then the next rock layer if both fail.
- Not confirmed on a phone yet.

## Build 5.17.4 (2026-12-21)
- The Rocks and gems section of a report now starts with a line saying it is based on the state rock map, not on collector records.
- Recorded USGS mineral spot lines appear only when a spot is within about 25 miles. Before, a report could say "no recorded spots" or name a quarry 77 miles away, which read as broken.

## Build 5.17.3 (2026-12-21)
- The USGS mineral records request still failed on a phone in 5.17.2. The app now asks the public ArcGIS Online copy of the same USGS records first (same fields, 2,000 per request) and falls back to the USGS server copy if that one does not answer.
- When both fail, the Rocks and gems report now prints the actual reason, such as a timeout or an HTTP error, so the cause is visible instead of guessed.
- Not confirmed on a phone yet.

## Build 5.17.2 (2026-12-21)
- Fix: the property report said "Recorded spots have not loaded yet" for garnet, quartz and pyrite while the map said everything had loaded. The USGS mineral record layer carries two very large text fields (a full record and a JSON copy) on every spot, and the app was asking for all fields, so the request could be very slow or fail. It now asks only for the small fields it needs (id, name, status, commodity codes, link), and no longer searches the quality grade letter field, which never holds a mineral name.
- The report now says whether the spots are still loading or the USGS service did not answer, and the section redoes itself when the spots arrive or fail, instead of staying on its first answer.
- Not confirmed on a phone yet: that the spots now load. I could not reach the USGS service from the build environment to test it, so if the Rocks window still says it did not answer, the exact wording will tell me what to try next.
- Quartz and pyrite are found by name and commodity codes only, so they will show few spots. I have not been able to confirm the commodity codes the database uses for garnet, quartz or pyrite.

## Build 5.17.1 (2026-12-21)
- The depth to rock line said "Could not estimate the depth right now" on every report. The cause is that the state's depth model no longer answers at the address the app uses. It now says that plainly and points to the soil survey rock depth. The model exists at a new PASDA address, but it returns three unlabeled numbers per spot and the state's notes do not say which one is the bedrock elevation, so it is not switched on until that is known.

## Build 5.17 (2026-12-21)
- Rocks and gems no longer make you pick one thing at a time. Turn Rocks on and every find shows at once, each in its own color: garnet rock and plant fossil rock as shaded areas, and recorded garnet, quartz and pyrite spots as markers (diamond, circle, square). Each one has a checkbox in the Rocks window if you want to hide it.
- Tapping a shaded area now says what to look for there, such as "Good place to look for garnet", with the rock unit and the state's description underneath.
- The map key shows only the finds that are on your screen right now.
- The press and hold report has one Rocks and gems section covering everything switched on: which finds the rock at that spot suits, and the nearest recorded spot for each type.
- One rock request now serves all the finds. The plant fossil request only asks for coal age rock, so other shale does not crowd it out.
- If a rock area fits two finds, the rarer one (garnet) decides the color and the popup names both.
- Not confirmed on a phone yet: the new Rocks window, the colors and shapes together, and how the key reads.
- The rock color key (the age colors) is unchanged for now. A one row per rock unit version is still a separate idea.

## Build 5.16.7 (2026-12-20)
- Water wells now say plainly that the state list only has wells whose driller filed a report, which began in the mid-1960s, so many older wells are missing and no dot does not mean no well. The note is in the About page, in the popup of a water well dot, and under the Water nearby counts in the property report.

## Build 5.16.6 (2026-12-20)
- Fix: the top bar in the windows (pin window, Layers, About, Trails, Share, Rock color key, Rocks and others) stopped about 18 pixels below the top edge of the window, so it looked taller than it should and text scrolled under it with a hard cut. The bar now sits at the very top of the window, and a soft fade under it lets lines fade out instead of being sliced. The "More below" tag had the same gap at the bottom and is fixed the same way.

## Build 5.16.5 (2026-12-20)
- Fix: "Checking mine records..." never finished on a big property. The app only counted the mine records as complete when the map view had loaded the whole property, and a property of about 110 acres does not fit on the screen at the zoom you need, so the check waited forever and kept asking for the same view again. When the loaded area does not cover the property, the app now asks for the property's own area once, separately from the map, and updates the card, the report and the popup when the answer comes in. If that request fails it says so instead of spinning.
- The same fix covers the Mines section of the property report, which also said "still loading for this view".

## Build 5.16.4 (2026-12-20)
- Fix: wrong rock ages. The state geology service keeps one layer per rock age, but every one of those layers holds all the rock units, so the app was reading the age from the layer name and showing the first one, "Quaternary", for rock that is really Pennsylvanian. The age now comes from each unit's own age field. This fixes the Rock age line in the pin window, the property report, the Rocks and gems line and the crosshair label.
- Fix: the property report listed every rock unit under every age (more than 30 lines for two formations). Each unit now appears once with its real age.
- Likely rock shading now asks one layer, with two spare layers as fallbacks, instead of several copies of the same data. Before this the same shapes were drawn on top of each other.
- Fix: a seam depth taken from a single usable reading no longer says the readings agree fairly well. It now says there is only one usable reading to go on.
- Not changed: the line "GROUND AT EACH READING'S OWN SPOT: still checking" in a copied report, the depth to rock estimate failing on this property, and the water well question are still open.

## Build 5.16.3 (2026-12-20)
- Fix: the Likely rock shading showed a server error. It used a PASDA copy of the state rock map, and that PASDA service was answering with a 500 error saying the service had not started. Likely rock now asks the state's own geology service (the same one that draws the rock colors), one request per rock age layer, and only for rock that matches: schist, gneiss, amphibolite, hornfels, granulite and migmatite for garnet, and coal age shale, siltstone, mudstone and coal for plant fossils. That service's fields (name, age, three rock types and a description) were checked directly.
- If one age layer fails the others still draw, and the panel says the result may be incomplete.
- Not changed or confirmed: the USGS recorded spots service could not be tested from the build environment, so a server error on recorded spots, if it still appears, needs the exact message from the phone. The old PASDA address is still used by the backup rock lookup in the spot popup.
- Not confirmed on a phone yet: the new shading requests.

## Build 5.16.2 (2026-12-20)
- While the Read this first card is open, floating messages such as Zoom in closer to see the soil colors no longer show on top of it. Busy messages are dropped, and the last real message is shown once you tap I understand.
- Not confirmed on a phone yet: a startup message appearing right after I understand.

## Build 5.16.1 (2026-12-20)
- The build line on the Read this first card moved from the bottom of the card to just under the heading. At startup, messages such as Loading soil colors floated over the bottom of the card and hid it.
- Those floating messages no longer catch taps, so they cannot block the I understand button or anything else under them.
- Not confirmed on a phone yet: the build line staying readable while messages show at startup.

## Build 5.16 (2026-12-20)
- New Rocks button in the top bar opens a Rocks and gems picker: garnet, quartz, pyrite and plant fossils. The pick is remembered.
- Recorded spots: for garnet, quartz and pyrite the app asks the USGS mineral records database once for Pennsylvania records that name the mineral, and shows them as diamonds. Tapping one shows the record as the USGS has it, with a warning that the site may be closed, built over or private.
- Likely rock: for garnet the app shades areas of the state geologic map whose rock is schist, gneiss, amphibolite, hornfels, granulite or migmatite. For plant fossils it shades coal age (Pennsylvanian) rock that includes shale, siltstone, mudstone or coal. It loads when zoomed in to about the 10 mile scale, using the area on screen. Quartz and pyrite have no rock rule on purpose.
- Press and hold report: when a pick is on, the report gets a Rocks and gems section with the rock unit at that spot and whether it is a type linked to the pick, how shallow solid rock may be (from the soil survey), the nearest recorded spot, and a note about permission, collecting rules and mine hazards.
- A key entry names what the diamonds and shading mean.
- The soil lookup now also hands out its raw rows so the report can read the rock depth number. Its existing text is unchanged.
- Limits, stated in the app: the state rock map is drawn at 1:250,000 scale, only part of a rock unit holds any mineral, and the USGS records come from old reports.
- Not confirmed on a phone or against the live services: the USGS service's field names and commodity codes could not be checked from the build environment, so the app matches on words in each record (name, commodity text and grade) and may miss records that only carry codes. Each popup shows the raw record fields so results can be tuned from screenshots. The state rock layer's lithology fields were also not checked live. Whether the USGS service allows requests from the app was not checked.

## Build 5.15.3 (2026-12-20)
- The Rock color key and Soil color key button now sits on the map itself, directly under the Key button, instead of inside the Key panel. It appears only while bedrock or soil colors are switched on. When the Key panel is open it moves down to make room.
- Not confirmed on a phone yet: how the two buttons and the opened Key panel stack on a small screen.

## Build 5.15.2 (2026-12-20)
- The My pins, Layers, About the map, Share, My trails and rock color key windows now have the same big X pinned at the top and the same "More below" tag as the pin window. The X does exactly what the Close button at the bottom does.
- Left alone on purpose: the edit pin form, where an accidental X tap could throw away what you typed, and the small confirm and search windows.
- Not confirmed on a phone yet: how the pinned title row looks in each window, especially Layers, which is a half-height sheet.

## Build 5.15.1 (2026-12-20)
- The pin window now has a big X at the top that stays in place while you scroll, so you no longer have to scroll to the bottom to close it. The Close button at the bottom is still there.
- A small "More below" tag with a soft fade shows along the bottom edge while part of the pin window is out of sight. Tapping it scrolls to the end. It disappears once you reach the bottom or when everything fits.
- The pin window starts at the top each time it opens.
- Not confirmed on a phone yet: how the pinned top bar and the fade look on a real screen, especially with a photo.

## Build 5.15 (2026-12-20)
- New Search button in the top bar. One box finds a street address or a named place (golf course, park, business, town) through the free OpenStreetMap lookup, a pair of coordinates such as 41.25, -75.88, or one of your own pins by name.
- Address and place searches look inside Pennsylvania first. A Search everywhere instead button retries without that limit. Searches run when you tap Search or press Enter, at most about one a second, as the free service requires.
- Tapping a place or coordinate result moves the map there, marks the spot and opens the same card as pressing and holding the map. Tapping one of your pins opens that pin's own details. The map stays on the result instead of jumping back to GPS.
- A longitude typed without a minus sign shows both readings, with the western one first.
- Privacy: only address and place searches leave the phone. Coordinates and pin names are searched on the phone. About explains this.
- Not confirmed on a phone yet: live address and place results, how well it finds rural addresses and small businesses, and how the keyboard and the results list fit on a small screen.

## Build 5.14.4 (2026-12-20)
- Fix: sending pins with photos to a phone that already had those same pins (for example, sent earlier without photos) added no photos. The receiving phone saw the pins as already up to date and dropped the photos it had just downloaded. Now a pin that has no photo picks up the photo from a later send, and the pin itself is left as it was. A pin that already has a photo keeps its own.
- The phone that receives needs this build to benefit, so reload the page on both phones.
- Not confirmed on a phone yet: resending photo pins to a phone that already has them.

## Build 5.14.3 (2026-12-20)
- Audit fix: the Copy report button on the parcel report (opened by pressing and holding the map) was sharing an internal name with the old Copy this report button in the Underground sheet. Pressing it copied the underground report instead of the parcel report, or said the report was not ready, and the Underground sheet's own copy button did nothing. Each button now has its own name and does its own job.
- Audit result otherwise: no undefined names, no startup errors in a full script run, no duplicate names left, all 16 test suites pass, no private names or coordinates in the public files.
- Not confirmed on a phone yet: Copy report on a parcel report, and Copy this report in the Underground sheet.

## Build 5.14.2 (2026-12-20)
- Share several now sends photos. A new Include photos checkbox (on by default) shows how many photos are going. Tapping Share link or Copy link uploads each selected pin's photo to the photo drop first, with progress like "Uploading photos: 3 of 8", then asks for one more tap on a "Ready. Tap to share" button, because the phone only opens its share sheet right after a tap. The other phone downloads all the photos when they tap Add to my map. Unchecking the box sends locations only.
- If some uploads fail (weak signal, or the photo drop's limit of 60 photos per address per day), the rest are still sent and the app says how many photos did not go. A photo already uploaded this session is not uploaded again, unless it is more than 6 days old.
- Photos in the photo drop are now kept for 7 days instead of 30. This needs the updated worker/photo-worker.js pasted into the Cloudflare Worker and deployed. Until that is done the drop still keeps photos for 30 days, although the app's wording says 7.
- Not confirmed on a phone yet: uploading a batch of real photos and receiving them on a second phone.

## Build 5.14.1 (2026-12-20)
- The rock and soil color key button moved out of Layers. It now sits at the top of the Key panel on the map, shows only while bedrock or soil colors are switched on, and says Soil color key or Rock color key to match. Closing the key returns to the map.

## Build 5.14 (2026-12-20)
- Trail recording. A new Trails button opens My trails with Record a new trail. While recording, a bar at the bottom shows distance and time with big Pause and Stop and save buttons, and a lime green line draws as you go. The screen is kept awake while recording if the phone allows it, and the bar says so if it does not. Weak GPS readings and sudden jumps are dropped, points under about 16 feet apart are skipped, and the saved line is smoothed and thinned.
- Naming. Stopping asks for a name (the default is Trail 1, Trail 2 and so on). Any trail can be renamed any time from the list, or from its popup on the map. Delete asks first. If the app closes mid-recording, it offers to keep what it had.
- Trails draw as a lime green dashed line with a dark edge, above the mine overlay, with name labels when zoomed in. Layers has switches for showing trails and for the labels, and the Key has an entry. Tapping a trail shows its name, length, date, and Rename, Share and GPX buttons. The list can also hide or show each trail and zoom to it.
- GPX. Export one trail or all trails (share sheet where the phone allows, otherwise a download), and Import GPX reads tracks and routes from other apps, skipping ones already on the phone.
- Sharing. The Share panel now handles pins and trails together (renamed Share pins and trails), and each trail has its own Share button. Trails travel in the same kind of link as pins, thinned to at most 500 points each, with the sender's name. Opening a link shows a summary with trails and an Add button, trails already on the phone are skipped, and a link with only trails works.
- Trails are saved on this phone only, so the list and About page push GPX backups.
- Not confirmed in a vehicle yet: real GPS behavior, whether the phone keeps the screen awake, and how the share sheet handles the GPX file. The logic, GPX files and link packing are tested with stand-in data.

## Build 5.13 (2026-12-20)
- New Quarries layer: violet outlines from the state's non-coal (industrial mineral) surface mine permits. Tap one for the mine name, company, permit number and year, and the material on the state record (such as sandstone or limestone). If the state record has no material, the popup says so instead of guessing. Older outlines were traced from scanned paper maps, so the edge can be off, and closed quarries are included. It is on by default, loads from about the 1 mile scale, and has a Key entry.
- Press and hold inside a quarry outline (or on a parcel it touches) adds a quarry chip to the card, and the report has a new Quarries section with the details.
- The rock color key now lists only the rock ages on your screen, most common first, with the rock units found for each. A button switches to every color. Zoomed far out, or if the lookup fails, it shows every color with a note.
- New optional switch in Layers: show the rock name under the center of the screen, with a crosshair. It checks the state map about half a second after you stop moving, and is off by default.
- Not confirmed on a phone yet: whether the Mineral field is filled in for the quarry in the test area, and how the on-screen key lookup performs. Tested with stand-in answers only. Quarry permit data has no listed license, so it joins the data-terms list.

## Build 5.12 (2026-12-20)
- Press and hold now selects. A plain tap on bare map does nothing, so scrolling no longer opens popups. Press and hold a spot, or inside a pink property outline, and the property is highlighted with a ring at your finger and a card slides up from the bottom.
- The card shows the town, parcel ID and approximate acres, short chips for mined seams and shafts (refreshing in place while mine records load), and three buttons: Learn everything about this parcel (or this spot), Underground report here, and Drop a pin here. Dropping a pin by hand moved from long press to that button.
- The full report opens over the map in sections you can open and close: Property, Mines, Rock and soil across the parcel (rock units under the whole outline, soil shares by drainage with a color bar, and how much is mapped as dug or filled ground), At the spot you pressed (rock, depth to rock estimate, soil), Water nearby (counts of loaded water wells, springs and gas or oil well records), and How rough is this. Copy and Share send it as plain text. Sections fill in as answers arrive without jumping.
- Dots and mine outlines still open their own popups when tapped. All popup close buttons are bigger.
- A one-time tip about press and hold shows on first start after the update. About page and Layers wording updated from tap to press and hold.
- Not confirmed on a phone yet: the whole-parcel rock lookup (state map identify with an outline) and the whole-parcel soil shapes. Tested with stand-in answers only.

## Build 5.11 (2026-12-20)
- Soils is rebuilt. Instead of the federal service's picture (tiny letters, almost no color), the app now asks the soil survey for the soil area shapes on screen and fills each one by how well it drains: orange for very dry through yellow and green to blue and dark blue for very wet, gray for not rated. The option in Layers is now called "Soil drainage colors". It loads when zoomed in close (map zoom 14 and closer) and the Strength setting controls the fill.
- A Soil color key button explains each color in plain words. Tapping the map still gives the soil name, drainage, water table and rock depth from the survey.
- If the shapes cannot be loaded, the app says so and falls back to the old plain soil map, so Soils never ends up blank without a message.
- Not confirmed on a phone yet: whether the soil service returns the shapes to the browser. The code, shape reading and fallback are tested with stand-in answers only.

## Build 5.10.2 (2026-12-20)
- Fixed: an open info popup jumped back to the top every couple of seconds while data was still loading in the background. The property popup now refreshes in place, does nothing when the text has not changed, and keeps your scroll position when it does change. The ground popup also keeps your place when the rock, depth or soil answer arrives late.

## Build 5.10.1 (2026-12-20)
- Fixed: the bedrock lookup on tap showed "Could not look up the rock right now." It now asks the same state map service that draws the colors, and shows the rock age (with its color chip), the rock unit and details. The old source stays as a backup.
- New: "Depth to rock (state model)" in the tap popup. It subtracts the state's modeled rock surface, built from drillers' well records on a 100 meter grid, from today's ground height. Result is a rough estimate in feet. The model's units are not stated, so a guard gives no number when the two do not line up, which often happens on mined or reclaimed ground.
- The Rock color key now shows one row per color: the age name in bold with the rock units that use it listed underneath, instead of a long list of near-identical pinks.
- Known: the Soil map units picture is hard to read (small labels, little color). Rebuilding it with colors we control is proposed for the next build.

## Build 5.10 (2026-12-20)
- New test layer: Ground colors. In Layers, pick Bedrock rock types or Soil map units, and a strength (Light, Medium, Strong). It is off by default and sits as a see-through color over the topo map, under the mine layers.
- Bedrock colors the rock by geologic age, from the state geologic map (tiles work from about the 1:9 million scale in to street level, and are stretched when you zoom past the closest tile). A Rock color key button shows the colors.
- Soil map units draws the federal soil survey outlines and only appears when zoomed in close (map zoom 11 and closer). How it looks is not yet confirmed, because the service's default drawing style is not documented.
- Tap the map while a ground layer is on to see the rock unit and rock type, plus the soil name, shallowest rock depth in the survey, highest water table, drainage and slope. Soil names that point to dug, filled or built-up ground carry a note that the depths are rough guesses there.
- When property lines are also on, the property popup has a button for rock and soil at the spot you tapped.
- Not done yet: coloring the soil map by a property (rock depth, drainage), and an estimated soil thickness from the state's modeled bedrock surface. Both need a first look at how the services draw.

## Build 5.9.3 (2026-12-20)
- Fixed: the property popup could say "No recorded mined areas touch it" before the mine records had finished loading. It now says the records are still loading, shows what it has found so far, and refreshes itself every few seconds until the records are complete. It only reports "none" once every mine request for that view has finished and the view covers the whole property.
- If the mine records failed to load, the popup says so.
- The property popup is now capped to about 40 percent of the screen height and scrolls inside itself, so part of the map stays free to drag.

## Build 5.9.2 (2026-12-20)
- Tap inside a property outline (when not in pin-check mode) to see a popup: parcel ID, municipality, approximate acres, which mined seams touch the property, how many official shafts or portals are inside it, and how many are within 500 ft of its edge. A button runs the full underground report at the spot you tapped.
- If the mine records did not load for the view, the popup says so instead of claiming nothing is there.
- Property lines are now pink and dashed with a dark edge, so they do not get lost among the mine outlines.
- Owner names and values are still never requested or shown.

## Build 5.9.1 (2026-12-20)
- New layer: property lines from the Luzerne County tax map (thin white lines with a dark edge). Off by default, turned on in Layers. They load only when zoomed in close and only when the view touches Luzerne County.
- Outlines only. Owner names and addresses are never requested or shown.
- About the map says the lines are tax parcels, not a survey, and credits Luzerne County GIS.
- Terms of use for this county data are not yet confirmed. Do not sell until the county has answered.

## Build 5.9 (2026-12-19)
- New layer: water wells from the state groundwater database (green dots, on in the Layers panel). Tapping one shows type, use, well depth, depth to bedrock, reported yield, town and county, how the spot was located and how reliable the record is. Street addresses are left out on purpose because these are private homes.
- About the map and the key explain the green dots and note that public water supplies are not included.
- Mine subsidence risk layers were NOT added: both state layers are marked "Not for commercial use or resale". Held until the terms are cleared.

## Build 5.8.16 (2026-12-19)
- The ground test now stops waiting after 25 seconds and reports what it has, or says it could not look up ground heights, so it can no longer stay on "still checking" forever.
- The Copy this report button now rebuilds the report at the moment you tap it, so it always includes the newest ground test result.

## Build 5.8.15 (2026-12-19)
- A small hourglass that flips over now shows next to "Checking mine records...", the "Checking..." line in the ground test, and the "Preparing the photo..." and "Getting the photo..." messages. It stays still for phones set to reduce motion.
- When you tap somewhere new, the previous spot's results (strip, seam list, elevation, shafts, Data check, Copy button) fade to gray until the new results arrive, so old information cannot be mistaken for the new spot.

## Build 5.8.14 (2026-12-19)
- The ground test now checks up to 9 readings (was 15), three lookups at a time (was all at once), so the USGS elevation service is not flooded.
- A failed or empty USGS elevation answer is tried once more after about a second, for both the surface elevation at your pin and the ground test. This is meant to stop "Surface elevation: unavailable" from appearing after a brief hiccup.

## Build 5.8.13 (2026-12-19)
- New test in Data check and the copied report: for a few readings from each source map (up to 15), the app looks up the real ground height at the reading's own mapped spot. If the seam is below the ground there, the zero point is probably fine and the old map is placed off from your spot. If it is still above the ground there, that map probably counts from a different zero point. The result assumes each reading is placed correctly on its own map, and says "mixed" when it cannot tell.

## Build 5.8.12 (2026-12-19)
- Data check and the copied report now show which source map each seam reading came from, plus a "By source map" summary (number of readings, lowest and highest elevation, typical gap from the ground, seams). A map that counts from a different zero point should stand out against maps that agree with the ground.

## Build 5.8.11 (2026-12-19)
- When recorded seam elevations sit far above the ground, the app no longer suggests a hill may have been dug away. It now says the old maps may use a different starting level than the ground map, shows "levels do not match", and gives no depth. The About page and the Data check note say the same.

## Build 5.8.10 (2026-12-19)
- New "Copy this report" button at the bottom of the Under your feet panel. It copies plain text with the spot, surface elevation, every seam with its depth or reason, nearby shafts and portals, and the Data check readings (even if that section is closed), plus the build number, ready to paste into a message.

## Build 5.8.9 (2026-12-19)
- The photo drop is turned on. Share this pin now uploads the photo and sends one link that carries both the pin and its photo.
- If the photo drop cannot be reached, sharing falls back to the text link and a separate "Send photo" step, as in 5.8.8.

## Build 5.8.8 (2026-12-19)
- Share this pin can now carry its photo. The photo is uploaded to a small free storage service (a Cloudflare Worker, code in the `worker` folder) and the pin link holds a random 16 character code for it. Opening the link and tapping "Add to my map" saves the pin and the photo together.
- The storage keeps each photo for 30 days, accepts only small JPEG photos, and limits uploads per address per day.
- If storage is unavailable, full, or not set up, sharing falls back to the text link and a separate "Send photo" step, and says so.
- If a received photo has expired or cannot load, the pin is still added and a message says the photo did not come through.
- The photo address in the app was empty in this build, so it behaved like 5.8.7 until 5.8.9.

## Build 5.8.7 (2026-12-19)
- GPS now recovers if location was off or blocked when the app opened. The app asks again every few seconds while there is no fix (unless the site is blocked in the browser), asks again when you come back to the app, notices when you allow location in the browser, and restarts when you tap the GPS status, the Follow button, or + Pin with no fix
- If the site is blocked in the browser, the app says so instead of retrying forever

## Build 5.8.6 (2026-12-18)
- The map now opens on a neutral view of all of Pennsylvania instead of a fixed town, then flies to the person's location once GPS finds them. If GPS is off or denied, the bottom panel no longer runs a report for a fixed spot, and a note explains what to do
- Receiving pins is safer. Add to my map now waits for pin storage to open instead of refusing, keeps the popup open and the incoming pins held if saving fails, and shows the real error name. An incoming share now survives a page reload (for example when the location permission changes)
- A problem redrawing the map after a save can no longer show up as a save failure. If the save worked, you get "Added" and a note to reload if the screen did not refresh
- Saving or deleting a pin now reports a storage abort (for example full storage) instead of hanging

## Build 5.8.5 (2026-12-17)
- New open-at-this-spot links (a web address ending in #go= and the coordinates). Tapping one opens MineSeeker, flies to that spot, drops an Inspect pin and shows what is under it. It does not save anything to the receiver's pins
- Copy coordinates (in a pin's detail view and in map popups) now copies the numbers plus an open-at-this-spot link
- Share this pin now sends text only (name, note, coordinates, Google Maps link, a link that adds the pin to the receiver's map, and an open-at-this-spot link), because apps like Messages drop the text when a photo is attached. For pins with a photo, a second button, Now send the photo, sends the picture on its own with a caption strip showing the name and coordinates
- New Copy link button on each pin that copies the link that adds the pin to another phone's map
- The first GPS fix no longer pulls the map away from a spot opened from a link

## Build 5.8.4 (2026-12-17)
- New Share this pin button on every pin. It sends the pin's photo as a normal picture, with the note, coordinates, a Google Maps link and a MineSeeker link in the message
- If an app will not take the photo, it sends the pin without it and says so. Any other failure shows the real error name
- Share panel renamed Share several. It sends a link only, warns when selected pins have photos that the link leaves out, and no longer offers file or GPX sharing (both failed on Android). Back up and Restore are unchanged
- Photo viewer now supports pinch zoom (up to 6 times), double-tap zoom, and drag to move around, with a Close button in the corner

## Build 5.8.3 (2026-12-17)
- The map key is now opened and closed with a small Key button in the top right. It is open at launch and folds away the first time you touch, drag, or zoom the map, and you can bring it back any time
- The "Show map key" checkbox in Layers is gone, since the button replaces it
- The key now lists the dashed abandoned mine problem areas

## Build 5.8.2 (2026-12-17)
- Much easier to tap map dots: wells, springs, abandoned mine land, and mine openings each get an invisible tap circle around them, so a thumb does not have to hit the exact pixel
- Pipelines get a wider invisible tap strip along the line
- If a dot popup ever cannot be built, it now says so instead of staying silent

## Build 5.8.1 (2026-12-17)
- The collapsed "Under your feet" bar now shows the coordinates of the checked spot ("Dropped pin: ..." after an Inspect tap, "You: ..." with GPS accuracy otherwise), so a screenshot shows exactly where it is
- The collapsed bar hides the panel contents instead of sliding it, so nothing peeks out below the headline
- Page height now follows the phone browser's toolbar
- Copy coordinates shows "Copied" with the coordinates instead of "Link copied"
- A GPS timeout after you already had a fix no longer wipes the panel
- Tapping a pin or a drawn shape while you are drawing, picking a spot, or inspecting now counts as a tap on the map underneath
- Safety check so an open popup can never block map data from reloading
- The "too many to show" notice appears once per zoom level instead of on every pan

## Build 5.8 (2026-12-17)
- Popups stay open until you close them, instead of vanishing when the map reloads data
- Tap a dashed orange abandoned mine area to see its state record and a plain-words explanation
- One-line "what is this" in popups for wells, springs, mine openings, and abandoned mine land dots
- Layers now load at different zoom levels: gas pipelines from far out, wells, springs, and abandoned mine land from about the 1 mile scale, mine areas and openings from the closest zoom
- A "zoom in" message at the top says what is missing when you are zoomed out too far; tap it to zoom in
- The "did not load" notice now says why (timed out, server error, request refused, or no connection)
- Where the nearby seam readings put a seam above today's ground, the app now says so and shows how far above, instead of "no usable depth" alone
- New "About the map" page, opened from the Layers panel

## Build 5.7 (2026-12-16)
- Copy coordinates and Open in Google Maps buttons on your pins and on wells, springs, abandoned mine land, and shaft and portal dots
- Pipeline popups now say the federal data appears to date from about 2020 and can be well off

## Build 5.6 (2026-12-16)
- "Under your feet" panel starts collapsed, with a one-line headline such as the estimated depth
- Gas transmission pipelines layer (yellow line, dark edge), with operator, type, and status on tap
- New Utility pin type (points or lines) with kinds colored by the 811 scheme, and a warning that entries are user-made
- Kind option on Water pins (drinking spring, jug-fill spigot, creek or stream, pond or lake, other)
- Opening warning reworded, since the app now shows some utility information

## Build 5.5 (2026-12-16)
- All data layers and the key start on; a one-time reset applies the new defaults

## Build 5.4 (2026-12-16)
- Springs and seeps layer from USGS topographic map records
- Popups on springs and abandoned mine land show your nearest pin and its distance
- Key entries for your own pin types

## Build 5.3 (2026-12-16)
- Loading indicator with tap-to-retry, so you can tell when map data is still coming in or did not load

## Build 5.2 (2026-12-16)
- Gas and oil wells from the PASDA state inventory

## Known issues
- The springs layer sometimes does not load (the USGS server is slow or unreachable at times)
- Depth is still not given where the nearby seam readings sit above the ground; the cause (hill dug away, nearby higher readings, or elevation mismatch) cannot be told apart yet
- Wells are capped at 2,000 records per view, so very dense drilling areas can show only part of them until you zoom in
