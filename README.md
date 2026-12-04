# 🚆 Train Junction — Dynamic Train Tracking System

> **Safety | Security | Punctuality**  
> A resilient, offline-first railway tracking and reservation web application that **never freezes when mobile internet drops**. Built with **React**, **Vite**, and a **Unified 4-Method Tracking Engine** designed for tunnels, rural stretches, and low-signal corridors.

---

## 📌 Problem Statement

Millions of rail passengers rely on live train status every day, yet traditional tracking apps fail along long-distance corridors (such as **Delhi → Amritsar** or **Mumbai → New Delhi**) when 4G/5G connectivity disappears:

- **Frozen Screens:** Online-only trackers stop updating or time out in dead zones.
- **Inaccurate Static Timetables:** Offline schedules miss real-world delays caused by dense fog, heavy rain, or unscheduled signal halts.
- **Browser Limitations:** Web browsers cannot read raw cellular tower IDs, making traditional tower-triangulation fallbacks unavailable on the web.

**Train Junction** solves this by combining **4 resilient estimation methods** into one automatic fallback pipeline.

---

## 🧠 Unified 4-Method Tracking Engine

As network quality changes, the tracking engine automatically transitions across four layers without interrupting the passenger experience:

```text
[1. Online + Prefetch] ──▶ [2. Peer Pings + GPS] ──▶ [3. Smart Speed + ML] ──▶ [4. Zero-Data SMS Rescue]
```

| Method | Trigger Condition | How It Works |
| :--- | :--- | :--- |
| **1. Live API + Prefetch** | Strong 4G/5G | Displays live train telemetry and silently caches 6–7 days of segment speeds, anchor station/delay, and leading-train context into `localStorage`. |
| **2. Crowdsourced Peer Pings + GPS** | Weak / Spotty Signal | Aggregates lightweight GPS pings (`train + coordinates + timestamp`) from other passengers on the same train across different carriers (`Jio`, `Airtel`, `Vi`, `BSNL`). |
| **3. Smart Speed + ML Fallback** | No Internet (Dead Zone) | Propagates train position smoothly from the last saved anchor using `Distance = Speed × Time Passed`, adjusted by leading-train delay and weather/condition tags (`Clear`, `Dense Fog`, `Heavy Rain`, `Signal Hold`). |
| **4. Zero-Data SMS Rescue** | Extended Dead Zones | Provides a 1-tap **"No Internet? Check via SMS"** button with a pre-filled payload (e.g., `TRACK 12013 ASR`) to retrieve station and ML ETA over basic cellular SMS. |

---

## ✨ Key Features

- **Interactive Signal Simulator:** Test `Strong 4G/5G`, `Weak Signal`, and `No Internet (Dead Zone)` live in the UI and watch the smooth offline propagator keep the train moving.
- **Corridor Train-Ahead Detection:** Monitors 1–2 leading trains running ahead on the same track (e.g., `12497 Shane Punjab` ahead of `12013 Amritsar Shatabdi`) and propagates early slowdown warnings into your ETA.
- **Entry / Exit Station ML Estimator:** Computes expected delay, remaining kilometers, remaining minutes, and station-crossing confidence based on 6–7 day segment speeds and route conditions.
- **Multi-Carrier Passenger Mesh:** View active rider GPS pings and submit your own test ping with **Send My GPS Ping**.
- **Complete Railway Workspace:**
  - **Train Status:** Live telemetry, journey progress bar, and station-by-station route timeline.
  - **Book Ticket:** Station search with swap, date, class (`1A`, `2A`, `3A`, `3E`, `CC`, `EC`, `SL`), and quota selection.
  - **PNR Status:** Instant 10-digit PNR verification and passenger berth status.
  - **Vacancy:** Real-time coach/class berth availability matrix.
- **Ask Disha AI Assistant & Live Alerts:** Built-in rail assistant widget and network alert feed.

---

## 📊 Performance Comparison

| Network Condition | Traditional Trackers | Train Junction (4-Method Engine) |
| :--- | :--- | :--- |
| **Strong Internet** | Shows live status only | Live status + prefetches 6–7d speeds, anchor & leading-train delay |
| **Weak / Spotty Signal** | Requests time out or freeze | Merges multi-carrier passenger Peer Pings + GPS + cached speeds |
| **No Internet (Dead Zone)** | Error screen or static timetable | Anchor + Smooth Speed (`D = S × T`) + ML ETA + 1-tap SMS Rescue |

---

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite 6
- **Icons:** Lucide React
- **Styling:** Custom CSS Design System (`#FFC436` Golden Amber, `#111111` Ink Black, `#FFFFFF` White, halftone stippling, custom isometric SVG artwork)
- **Client Persistence:** Browser `localStorage` for 6–7 day segment speed & anchor caching

---

## 📁 Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx                              # Root application shell & state orchestration
    ├── main.jsx                             # React entry point
    ├── index.css                            # Train Junction design system & theme tokens
    ├── data/
    │   └── railwayData.js                   # Corridors, trains, 6-7d speeds, leading trains, PNRs & alerts
    ├── utils/
    │   └── trackingEngine.js                # Prefetch cache, ML delay estimator, offline propagator & SMS builder
    └── components/
        ├── Navbar.jsx                       # Sticky header, navigation, live clock & auth triggers
        ├── HeroSection.jsx                  # Hero banner with Train Junction headline & CTA
        ├── IsometricJunctionArt.jsx         # Custom isometric railway junction vector artwork
        ├── ModeSelector.jsx                 # Train-only quick navigation pill bar
        ├── WorkspaceCard.jsx                # Train Status (4-Method Engine), Book Ticket, PNR & Vacancy tabs
        ├── ResilientEnginePanels.jsx        # Train Ahead, Peer Pings, Speed Cache, SMS Rescue & Comparison table
        ├── TelemetrySection.jsx             # Active trains radar & live railway alerts
        ├── InteractiveModals.jsx            # Login/Sign Up modal & Ask Disha chat widget
        └── Footer.jsx                       # Helpline & footer links
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `v18+` (tested with `v22.13.1`)
- **npm** `v9+`

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/parshu0711/Dynamic_Train_Tracking_System.git
cd Dynamic_Train_Tracking_System

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## 🗺️ Roadmap

- **Phase 1 (Current):** Lightweight ML delay estimation paired with 6–7 day segment speeds, leading-train propagation, peer pings, and SMS fallback.
- **Phase 2:** Continuous logging of condition-tagged runs (fog, heavy rain, track caution orders, time-of-day congestion).
- **Phase 3:** Full-scale predictive corridor intelligence powered by historical condition data alongside all 4 resilient tracking methods.

---

## 📄 License

Built for resilient railway navigation and passenger visibility.
