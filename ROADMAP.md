# Roadmap

## Adding a new place

1. Find the official source and live service for each feature, and read the real data terms.
2. Tier it. Tier 1: free to use with credit only (add it). Tier 2: terms unclear or restrictive (email the agency and ask, add it only after a written yes). Tier 3: paid, owner name data, or refused (leave it out).
3. In the code: add an entry to REGIONS (outline and the wording for the Layers note, spot card and first visit message) and list the region in the AREA_LAYERS rows it covers, then add any new layers the same way as the New Jersey ones.
4. Keep the full permission emails somewhere private, not in this public repo. Record only a short summary line here: which agency, the date, what was allowed, the credit wording and any exclusions.
5. Add the source to About, README and the check before charging list below.

The nationwide layers (flood zones, wetlands, springs, soils, terrain shading) are tied to the United States outline, so they hide when the map is somewhere else. To bring a layer to a new country, add that country to REGIONS and to the layer's row in AREA_LAYERS once there is a free source for it.

## Check before charging for the app

The app is free today. If it is ever sold, or gets paid features, subscriptions or ads, these data sources need their terms confirmed first, and some layers may have to be removed:

- State park lake depth layer (PA DCNR lake depth maps). The state's lake depth map downloads say "Not for commercial resale" and ask that the maps not be shown at more detailed scales than they were made for. Whether a free app, tips or paid features count is not defined. Ask DCNR and PASDA. Harveys Lake depth data was left out for this reason.
- County parcels (Luzerne County GIS terms not yet confirmed).
- State subsidence layers.
- Quarry permit data.
- New Jersey layers (NJDEP abandoned mines and Green Acres open space). The terms read so far ask for credit to NJDEP GIS and a not-endorsed statement, with no commercial limit seen, but they were read through page summaries. Reread the full NJDEP metadata terms before charging. NJ lake depth data says "Not for commercial use" and was left out. NJ sand and gravel quarry data says internal use only and was left out.
- California layers (Department of Conservation, State Parks, Fish and Wildlife) and a nationwide public land layer (USGS PAD-US). Free state and federal data published as is, credit given. State Parks data is free for personal and public use and needs its approval for commercial use, so it must be rechecked before charging. Abandoned mine locations, current fire hazard zones, parcels and lake depths not added: no open service or no clear terms.
- Florida layers (FDEP, Florida Geological Survey, FWC). Free state data published as is, credit given. Lee County parcel lines added (lines and parcel number only; the county shows a no-warranty disclaimer and no use limits). Water wells and conservation lands not added yet because terms or a usable service are unclear.
- Pennsylvania boat launch and fishing access layer (Fish and Boat Commission on PASDA). The data record says no access constraints and no use restrictions, with credit to the Commission, no implied approval, and a user indemnity clause. Read through a page summary, so reread the full record before charging.
- Terrain shading and other federal layers are public domain (USGS credit line is kept).
