# **Robotics Console – Warehouse Control System**

A robotics simulation dashboard built with **React**, **Zustand**, **TailwindCSS**, and **Recharts**, featuring bot telemetry, task automation, analytics, and an interactive SVG warehouse map.

---

## 🚀 **Project Overview**

This application simulates a warehouse fleet management system, displaying real-time telemetry of robots while allowing task assignment, automated queue management, and visual monitoring of robot movements inside an uploaded SVG floor plan.

The UI is designed in a **technical console style**, optimized for both **desktop and mobile** environments.

---

## 📂 **Features**

### ✅ **Authentication (No LocalStorage)**

* In-memory authentication using Zustand
* Login/Signup mock flow

### ✅ **Dashboard**

* Displays:

  * Total Bots
  * Idle Bots
  * Bots in Error
  * Pending Tasks
* Updates automatically when bot telemetry updates

### ✅ **Bot Status Page**

* Shows **10 bots** at all times
* Each bot displays:

  * Battery %
  * Status (idle, busy, charging, error)
  * Current task
  * Speed
  * Last updated timestamp
* Telemetry updates every **10 seconds** globally using a BotInitializer
* Console-style responsive cards

### ✅ **Task Allocation + Queue (Unified Page)**

* Submit tasks (pickup, drop, priority, comments)
* Task instantly appears in queue
* Queue auto-dequeues one task every **3 seconds**
* Fully responsive split-view layout

### ✅ **Analytics Page**

* Pie chart: Status distribution
* Bar chart: Battery levels
* Clean pastel technical charts

### ✅ **Interactive SVG Map**

* User uploads any `.svg` file
* SVG centers and fits screen
* Bots move inside SVG boundaries only
* Bot markers include readable ID labels
* Movement is smooth and constrained

### ✅ **Responsive Navbar**

* Fully mobile-friendly
* Hamburger menu
* Dark console theme

---

## 🏗️ **Tech Stack**

| Category         | Technology                  |
| ---------------- | --------------------------- |
| UI Framework     | React                       |
| State Management | Zustand                     |
| Styling          | TailwindCSS                 |
| Charts           | Recharts                    |
| Map              | Dynamic SVG rendering       |
| Bundler          | Vite                        |
| Icons/Theme      | Custom technical/console UI |

---

## 📁 **Folder Structure**

```
src/
 ├── components/
 │     ├── Navbar.jsx
 │     ├── BotCard.jsx
 │     ├── CardStat.jsx
 │     ├── ChartCard.jsx
 │     ├── BotInitializer.jsx
 │
 ├── pages/
 │     ├── Dashboard.jsx
 │     ├── BotStatus.jsx
 │     ├── TaskCenter.jsx
 │     ├── Analytics.jsx
 │     ├── MapPage.jsx
 │     ├── Login.jsx
 │     ├── Signup.jsx
 │
 ├── store/
 │     ├── authStore.js
 │     ├── botStore.js
 │     ├── taskStore.js
 │
 ├── utils/
 │     ├── mockBotApi.js
 │
 ├── App.jsx
 ├── index.css
 └── main.jsx
```

---

## 🧠 **Design Decisions**

### 1. **Zustand for lightweight global state**

* No reducers or boilerplate
* Simple reactive store
* Perfect for telemetry updates

### 2. **Global bot initializer**

* Ensures Dashboard & Bot pages always receive updated data
* Avoids page-dependent initialization bugs

### 3. **Console-style UI theme**

* Reduced color noise
* Monospaced typography
* Emphasizes data clarity

### 4. **Unified Task Allocation + Queue**

* Better workflow
* Realistic control-console behavior

### 5. **SVG Map for simulation**

* Flexible
* User-provided warehouse layout
* Real-time bot positions

---

## 💻 **Installation**

### Install dependencies:

```bash
npm install
```

### Start development server:

```bash
npm run dev
```

### Build production bundle:

```bash
npm run build
```

