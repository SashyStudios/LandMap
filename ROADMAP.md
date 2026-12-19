# Roadmap

Built by Josh at Sashy Studios, with help from Claude. This file is the plan and the reasoning behind it. The CHANGELOG records what has shipped.

Current build: 5.8.11

## Purpose

Help a landowner truly know his land, and look after it for the next generation.

Every layer and feature has to pass one test: does it tell the owner something real about the ground he owns? If it does not, it waits.

The app started as a Pennsylvania mine map overlay on a phone's GPS. It is growing into a land knowledge tool, and the name will need to follow.

## Principles

1. **Show the source, the date, and how accurate it is** for every layer. Trust comes from saying what the data cannot do.
2. **Reliability before breadth.** Fix what is flaky before adding much more.
3. **One new layer per build, tested on real land,** so a failure points to one cause.
4. **The owner's own record is the heart of it:** pins, photos, and notes, kept with dates, with a backup that can be passed on.
5. **Screening information, not engineering.** The app says so on the first screen and keeps saying so. It never replaces a survey, a geotechnical report, a mine records search, or a call to 811.
6. **Teach as well as show.** Every layer and popup explains what it is and what it cannot tell you, so a new user learns the land and not just the colors.
7. **Do not rebuild what existing free tools already do well.** Link to them instead. The app's value is the combination: underground records, water, pipelines, and the owner's own notes, on a phone, on the property.

## Order of work

### Now (5.8.x): field testing
- Test tap targets, key button, Share this pin, open-at-this-spot links, and the neutral opening view on a phone
- Work out the "no usable depth" cause
- Find out why the springs layer sometimes fails to load

### Next (5.9): underground risk and water
- Mine subsidence risk areas (confirmed and possible)
- PaGWIS water wells (depth, yield, depth to bedrock; no street addresses)

### Then (5.10): the rock under the soil
- A "Ground colors" choice in Layers: Off, Bedrock, or Soils. Only one color wash shows at a time
- Bedrock geology overlay from the state geological survey, with a tap to name the rock unit and its age
- Depth to bedrock in the popup if the state model can be queried

### After that
- A short first-run walk-through for new users (a few screens: what is under you, how to drop a pin, what the colors mean, where the Key and About are), skippable and replayable from About. It teaches people what the app can tell them about their land before they see a busy map
- Soils, including building, septic, and excavation ratings from the USDA soil survey (service to be checked)
- Property lines, if county parcel data turns out to be simple
- A one-page summary for a tapped spot or drawn area: mines and depth, bedrock, soils, slope, nearby wells and pipelines, abandoned mine land, with each source's date and limits, shareable as a screenshot or PDF
- A "traced by a user" pipeline layer drawn beside the federal line
- Saved fallback copies of small datasets, so a slow server does not leave a blank map
- A verified springs layer and extra spring sources
- Oil and petroleum pipelines (lower priority)
- Slope, flood zones, and wetlands if public services prove reliable
- Over-time features: dated photos and notes on a pin so a spot can be compared year to year
- Offline caching, map rotation, maple and planting planning tools

### On hold
- A report-to-state button for wrong data
- Anything that needs user accounts. Only worth building when a paying buyer needs it

## Open decisions
- Final name (MineSeeker is too narrow for where this is going)
- Software license
- Hosting terms if the app is sold (GitHub Pages may restrict selling software; Cloudflare Pages or Netlify are alternatives)
- Terms of use on the state and federal data before charging for the app
- Whether to register Sashy Studios, and whether to use a landowner agreement
- A website page for the app, once the name, license, and data terms are settled

## Questions to ask the first landowner
1. When you first look at a piece of land, what are the first three things you want to know?
2. What cost you the most on a past project that you wish you had known sooner?
3. If this app gave you one page on a piece of land, what would have to be on it for you to pay for it, and what would you not trust?
4. What do you pay for land information now, and when would this save you a trip or a bill?
