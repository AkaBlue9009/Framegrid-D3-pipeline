# FrameGrid — 3D Production Pipeline Dashboard

**FrameGrid** is a responsive client-side web application designed to streamline task tracking and workflow management for 3D animation and VFX studios. It provides role-based views for Supervisors and Operators, real-time KPI monitoring, department filtering, and dynamic team management.

---

## Key Features

- **Authentication Gate & Role-Based Access**
  - Startup lock screen requiring Login or Registration before accessing the dashboard.
  - **Supervisor Role:** Full access to task creation (`Add a Task`), assignment across team members, and department-based filtering across all studio tasks.
  - **Operator Role:** Studio-wide visibility in the Dashboard, paired with a focused **My Assigned Tasks** view in the Tasks section to track and update personal assignments.
- **Interactive Pipeline & Progress Tracking**
  - Real-time KPI counters (`Active Task`, `In Progress`, `Pending Review`, `Approved`).
  - Smoothly animated progress bars with status-based color coding and synchronized percentage transitions.
  - Live **Recent Activity** log tracking registrations, logins, task creation, and status updates.
- **Dynamic Team & Profile Management**
  - Automatic Team directory updates whenever a new user registers.
  - Profile view displaying user role badges, contact details, and optional custom avatar uploads (with automatic initials fallback).
- **Theme Support & Responsive UI**
  - Persistent **Dark / Light** theme switcher powered by CSS Custom Properties and `localStorage`.
  - Mobile-friendly layout adapting navigation, cards, and tables across desktop, tablet, and smartphone screens.

---

## Tech Stack

- **HTML5** — Semantic structure, native `<dialog>` modals, accessible forms and validation.
- **CSS3** — CSS Variables, Flexbox layout, keyframe animations, transitions, and responsive Media Queries.
- **JavaScript (ES6+)** — DOM manipulation, event handling, role-based rendering, `FileReader` API, `requestAnimationFrame`, and `localStorage`.

---

## Project Structure

```text
framegrid-3d-pipeline/
├── index.html               # Application structure and modal dialogs
├── style.css                # Theme variables, layout, animations, and responsive rules
├── FrameGrid_Dashboard.js   # Authentication, role logic, task state, and DOM rendering
└── assets/
    └── icons/               # SVG logo and theme toggle icons
