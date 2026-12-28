---
layout: page
title: Wine Cellar
description: A home web app that knows what is in my 64-bottle cellar, where each bottle is, and where the next one should go
img: assets/img/cellar.jpg
importance: 9
category: fun
---

My wine cellar holds 64 bottles, on 8 shelves of 8. Finding one meant pulling out bottles until the right label appeared, and the prices were written on them in marker. So I had an app built that shows the whole cellar on my phone.

{% include figure.liquid path="assets/img/cellar/map.jpg" title="The map, with made-up bottles. Color is the type of wine, a gold ring marks a special bottle, and a star marks one from Chile" class="img-fluid rounded z-depth-1" max-width="360px" zoomable=true %}

Tapping a position shows the wine that sits there. The list can be searched, or filtered by type, price, country and grape. When I open a bottle, it moves to a history with a rating and a note.

## Entering wines

Typing 64 labels by hand would have ended the project, so there are shortcuts:

- **Words.** "Los Vascos Cromas Chile Cabernet Sauvignon 2023" fills in the name, country, grape, type and year. This runs on my own server, with lists of grapes, regions and countries.
- **A shop link.** Pasting the address of a product page reads its details, price and picture.
- **A barcode photo.** The server decodes it and looks it up in free databases.

The first batch went in from a list I typed while reading labels, and the next ten bottles from a photo of the receipt.

## Where does each bottle go?

Each column has a purpose:

| Column | Wines                                 |
| ------ | ------------------------------------- |
| 1      | Special reds, where they show most    |
| 2 to 6 | Other reds, from strong to light      |
| 7 to 8 | White, sparkling, rosé, dessert, sake |

Strength comes from the grape, on a scale of 1 to 5: Cabernet Sauvignon is a 5, Merlot a 3, Pinot Noir a 2. A blend gets the average of its grapes, and I can overrule any of them. Reds from Chile move one step further left. I am Chilean, so this is not up for debate.

To set up the cellar, I took every bottle out. The app proposed a full map, and I tapped each position to see which bottle belonged there. Now each new wine gets a suggested place and the reason for it.

## What runs it

- Python with FastAPI, and pages rendered on the server
- SQLite, so the whole database is one file
- One Docker container, inside a small Linux container on my Proxmox server, using under 200 MB of memory

The app only works on my home network, at a local name, with no account and no cloud service. The code was written by Claude, Anthropic's AI model, while I described what I wanted, tested it and moved bottles.

## A menu for guests

Guests can also choose the wine. They scan a QR code, pick what is for dinner and see the bottles that go with it, without prices. [Here is the live menu](https://vallejos.cl/wine/).

{% include figure.liquid path="assets/img/cellar/menu.jpg" title="The guest menu, with made-up bottles" class="img-fluid rounded z-depth-1" max-width="360px" zoomable=true %}

The pairings are simple rules based on type, grape and strength: bold reds with steak, light reds with chicken, aromatic whites with spicy food.

The menu is a single static page. When a bottle comes or goes, the server at home sends a new copy to its own small repository, and GitHub Pages shows it here. Nothing on the internet can reach the cellar, and the cellar cannot change the rest of this website.
