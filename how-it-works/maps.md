[← Nikhil Dixit](https://github.com/NDixit117)

# Ask the map

**“What can a place tell us about what it needs?”**

<a href="https://ndixit117.github.io/NDixit117/#maps"><picture><source media="(prefers-reduced-motion:reduce)" srcset="../docs/art/show-maps.webp"><source type="image/avif" srcset="../docs/maps.avif"><img src="../docs/art/show-maps.webp" width="600" alt="A paper map unfolds and is cut into small hexagons. They turn over one by one and show what is there: homes, shops, fields, a river, children on their way to school, one clinic. In three of them the clinic is only a dotted outline. Someone types: Where should we go next? A pink thread runs from the question through the map and stops at one hexagon. It steps forward, and three tags say why: lots of homes, a good road, no clinic yet."></picture></a>

## The problem

A good map holds a lot of answers. Most people only see the colours.

## What I built

Maps you can talk to. You ask, and the map answers with its reasons.

## How it works

1. A place is cut into small hexagons, each under a square kilometre.
2. Each one is scored on who lives there, what’s nearby and what’s missing.
3. You can look at the map, or ask it something. AI reads the same map, and says why.

## What I learned

Knowing where something is missing is often more valuable than knowing where it exists.

## Built with

- **H3**: cuts the map into hexagons
- **Python**: scores each one
- **JavaScript and Google Maps**: draw it
- **MCP**: lets an AI read the map
- **Claude**: answers
