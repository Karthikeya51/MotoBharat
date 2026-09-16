# MotoBharat — Indian Biker Community Platform

> **RIDE. CONNECT. EXPLORE.**  
> _Enjoy the ride. Build connections. Promote positivity._  
> _"The road is better together."_

MotoBharat is a modern, production-grade community platform for Indian motorcycle enthusiasts focused on camaraderie, exploration, responsible riding, and positive shared memories.

---

## 🏍️ Quick Start (Run the Application)

### Prerequisites

- **Node.js** 20+
- **MongoDB** running locally (`mongod`) — or set `MONGO_URI` in `backend/.env` to point to MongoDB Atlas

### 1. Start the Backend

```bash
cd /Users/karthikeyagaddam/Desktop/MotoBharat/backend
cp .env.example .env          # Edit MONGO_URI / JWT_SECRET as needed
npm install
npm run dev
```

Backend runs at `http://localhost:5001`. Health check: `http://localhost:5001/health`

### 2. Start the Frontend

```bash
cd /Users/karthikeyagaddam/Desktop/MotoBharat/frontend
npm run dev
```

Open your browser at `http://localhost:5173/`.

### 2. Evaluator Demo Role Switcher

A floating widget in the bottom-right allows one-click switching between:

- **👤 Guest Mode**: Public visitor experience
- **🏍️ Rider (Karthikeya Gaddam)**: Warangal member with KTM 390 Adventure, registered rides, and unlocked badges
- **🧭 Chapter Lead (Vikramaditya Rao)**: Lead Road Captain with route management permissions
- **🛡️ National Admin (Rajesh Varma)**: Full access to the Admin Console (`/admin`)

---

## 📱 Pages Implemented

1. **Homepage (`/`)**: Cinematic hero, community live stats counter (1,000+ Riders, 75+ Rides, 25+ Destinations, 15+ Cities), "NEXT RIDE. NEXT MEMORY." cards, 4 visual pillars (Ride, Connect, Explore, Positivity), community story showcase, chapter previews, gallery highlights, safety guidelines, and brand partner placeholders.
2. **Rides Discovery (`/rides`)**: Filterable ride catalog with search, status tabs (Upcoming, Completed, Cancelled), ride types, cities, distance ranges, difficulty tiers, and open-seat filters with pagination.
3. **Ride Details (`/rides/:slug`)**: Full ride briefing with route waypoint timeline, schedule/itinerary, capacity progress bar, safety requirements, designated lead road captain, and interactive registration CTA.
4. **Ride Registration (`/rides/:slug/register`)**: Formal registration form with motorcycle specs, emergency contact, blood group, mandatory safety declarations, and printable **Digital Boarding Pass** with QR code.
5. **Authentication (`/login` & `/register`)**: Dark aesthetic login and register flows with 1-click evaluator quick-login chips and future-ready Google OAuth stubs.
6. **Member Dashboard (`/dashboard`)**: "Welcome back, Rider" portal featuring Next Ride spotlight with countdown, registered status, cancellation modal, My Rides history tabs, and recent notifications.
7. **Rider Profile (`/profile`)**: Member badge number, verified status, motorcycle garage specs, statistics (rides completed, distance, destinations), and unlocked achievements showcase.
8. **Community Feed (`/community`)**: Social feed with category filter pills (Ride Story, Achievement, Bike, Travel, Question, Announcement), image attachment previews, dynamic likes ❤️, threaded comments 💬, and moderation report modal 🛡️.
9. **Chapters Hub (`/chapters`) & Chapter Detail (`/chapters/:slug`)**: Regional chapters (Warangal, Hyderabad, Karimnagar, Vijayawada, Bengaluru, Chennai) with chapter leads, member tallies, upcoming chapter rides, and photo memories.
10. **Ride Gallery (`/gallery`)**: High-resolution motorcycle photo grid filterable by category, year, and chapter city, featuring an interactive full-screen **Lightbox Modal** with keyboard navigation.
11. **Achievements (`/achievements`)**: Community accolades recognizing milestones, distance, volunteering, and safety (First Ride, 10 Rides, 1,000 KM, Explorer, Community Builder, Photographer, Safety Champion, Ride Volunteer).
12. **Safety Guidelines (`/safety`)**: Comprehensive guide including T-CLOCS pre-ride motorcycle checklist, protective gear rules, emergency protocol, national helpline 112 advisory, and an interactive **Staggered Group Formation Diagram** (Lead Rider → Group → Sweep Rider).
13. **About MotoBharat (`/about`)**: "WHY WE RIDE." story, core values, community pledge, team leads, and FAQs.
14. **Admin Console (`/admin`)**:
    - **Dashboard Overview**: Key platform KPIs (Members, Active Riders, Turnout, Upcoming Rides, Reports)
    - **Members Management**: Searchable member table with role assignments and suspension actions
    - **Ride Management**: Create ride modal, capacity editor, and cancellation controls
    - **Attendance & Check-in**: Roster check-in toggle and simulated Road Marshal QR Code Scanner
    - **Moderation Queue**: Review reported posts, racing violations, spam, and moderation actions
    - **Analytics & Telemetry**: Visual bar and line charts for member growth and chapter distributions
    - **Brand Partners**: Management of alliances, discounts, and sponsors

---

## 🛠️ Technology Stack (MERN)

| Layer            | Technology                     |
| ---------------- | ------------------------------ |
| **M** — Database | MongoDB + Mongoose ODM         |
| **E** — Backend  | Node.js + Express + JavaScript |
| **R** — Frontend | React 19 + Vite + JavaScript   |
| **N** — Runtime  | Node.js 20+                    |

- **Frontend**: React 19, Vite, JavaScript, Bootstrap 5.3, React Router v7, Lucide React icons
- **Styling**: Custom dark motorcycle theme (`variables.css` & `custom.css`) without Tailwind CSS
- **Backend**: Express REST API, Mongoose models (User, Ride, RideRegistration, Post, ModerationReport), JWT authentication middleware
- **Data Layer**: Service abstraction layer (`authService`, `rideService`, `communityService`, `adminService`) wired to the Express API, with graceful mock-data fallback for offline/demo mode
