# Netflix Website Clone (July 2021)

An interactive **Netflix (July 2021)** web clone built with **HTML5**, **Tailwind CSS**, and **Vanilla JavaScript** that dynamically populates rows, hero billboards, Top 10 rankings, search results, modals, and a simulated video player.

## Live Demo
- **GitHub Pages**: [https://tanipriyak-byte.github.io/netflix-clone/](https://tanipriyak-byte.github.io/netflix-clone/)

## Features
- **July 2021 Catalog**: Authentic lineup of titles streaming up to July 2021 (*Fear Street* Trilogy, *Outer Banks* S2, *Never Have I Ever* S2, *Atypical* S4, *Lupin* Part 2, *Sweet Tooth*, *Shadow and Bone*, *Gunpowder Milkshake*, *Blood Red Sky*, *Stranger Things*, *The Witcher*, *Money Heist*, *The Queen’s Gambit*, and more).
- **Dynamic UI & Carousels**: Hero billboard switcher, horizontal carousels with smooth chevron scrolling, *Continue Watching* progress bars, *Top 10 in the U.S. Today* with outlined rank numerals, and *Netflix Originals* vertical posters.
- **Interactive Filtering & Search**:
  - Navigation tabs: **Home**, **TV Shows**, **Movies**, **New & Popular**, **My List**, and **Kids**.
  - Genre dropdown filter on **TV Shows** and **Movies**.
  - Expanding live search bar matching titles, genres, cast, and synopses.
- **Title Detail Modal**: Cast, genres, maturity rating, season/episode selector, and clickable *More Like This* recommendations.
- **Simulated Video Player**: Animated canvas stage, Play/Pause, `-10s`/`+10s`, scrub timeline, *Skip Intro*, *Next Episode*, and Fullscreen toggle.
- **Profiles & Persistence**: Switch between *Alex*, *Maya*, *Kids*, and *Guest* via the **Who's watching?** gate or top-right menu. *My List*, *Likes*, and *Continue Watching* progress persist in `localStorage`.
- **July 2021 Landing Page Preview**: Click **Sign out of Netflix** in the profile menu to preview the classic `"Unlimited movies, TV shows, and more."` landing page.

## Running in the Browser

### Option 1: Local Node Server (Recommended)
```bash
node server.js
```
Then open [http://127.0.0.1:3000](http://127.0.0.1:3000) in your browser.

### Option 2: Direct File
Open `index.html` directly in any modern browser.
