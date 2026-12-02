# Epidemic Sound — Homepage UX/UI Redesign & Interactive Prototype

A dark, high-contrast UX/UI concept redesign and front-end prototype of the **Epidemic Sound** music discovery homepage. Designed and engineered from scratch using **pure HTML5, vanilla CSS3, and vanilla JavaScript**—zero external CSS frameworks, zero build tools, and lightweight performance across desktop, tablet, and mobile viewports.

![Case Study Preview](./case-study-preview.png)
*(Tip: Replace `./case-study-preview.png` with the filename of your case study banner image in your repo!)*

---

## 🎯 Project Overview & UX Goals

Creators browsing royalty-free music libraries need speed, clarity, and effortless audio previewing without visual clutter. This redesign focuses on elevating the core discovery journey on a single high-impact homepage:

* **Immediate Discovery:** A glassmorphic hero banner with instant search (`⌘K` / `Ctrl+K` shortcut), trending search pills, and a featured track spotlight widget.
* **Clear Visual Hierarchy:** Modular browsing cards (**Genres**, **Moods**, **Themes**), a 6-column **Trending Tracks** grid, curated **Featured Playlists**, and a compact **New Releases** list.
* **Zero-Friction Playback:** A persistent bottom audio player bar with interactive track switching, live progress scrubbing, and playlist/like actions.
* **Mobile-First Ergonomics:** Responsive breakpoints (`1024px`, `768px`, `380px`) that adapt hover-only desktop controls into touch-friendly mobile affordances and a compact Spotify-style mobile mini-player.

---

## ✨ Key Features

* **Interactive Audio Player Simulation:** Click any track card, hero spotlight track, or new release row to load track metadata into the bottom player bar with a working timer and clickable seek bar.
* **Real-Time Search & Tag Filtering:** Filter tracks, playlists, and releases live via the search bar or one-click trending mood/genre tags.
* **Touch-Adapted Responsive Grids:** Smoothly scales from a 6-column desktop layout down to 3 columns on tablets and 2 columns on mobile devices without horizontal overflow.
* **Pure Vanilla Stack:** Written with semantic HTML, CSS custom properties (`:root`), CSS Grid/Flexbox, inline SVGs, and dependency-free JavaScript.

---

## 🎨 Design System

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-main` | `#0B0C10` | Primary obsidian canvas background |
| `--bg-card` | `#15171E` | Elevated card & row surfaces |
| `--bg-card-hover` | `#1F222D` | Interactive hover states |
| `--border-color` | `#272A35` | Subtle structural dividers & card borders |
| `--accent-blue` | `#3B82F6` | Primary CTAs, active progress bar & badges |
| `--text-main` | `#FFFFFF` | Primary headings & track titles |
| `--text-secondary` | `#9CA3AF` | Artist names, metadata & navigation links |

**Typography:** System UI stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`) for crisp rendering and instant load times.

---

## 📂 Project Structure

```text
epidemic-sound-redesign/
├── index.html      # Semantic markup & inline SVG iconography
├── styles.css      # Design tokens, Grid/Flexbox layouts & responsive breakpoints
├── script.js       # Player state, live search filtering & UI micro-interactions
└── README.md       # Project documentation & case study overview