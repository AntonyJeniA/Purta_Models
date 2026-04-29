# Purtainet System Migration - Premium Module Upgrades

This repository contains the refactored and modernized Frontend architecture for the Purtainet business system. The migration focuses on high-fidelity design standards, a modular mock-data architecture, and standardized system navigation.

## 🚀 Key Achievements

### 1. "Golden Template" Design System
- **Modern Aesthetics**: Unified the system using the **Outfit** typography and a premium **Purple/Indigo** glassmorphic theme.
- **Responsive Layouts**: Standardized headers, action bars, and grid/list views across all modules (`units.html`, `salessummary.html`, `address.html`, etc.).
- **Optimized Performance**: Stabilized charts with fixed-height containers to prevent infinite scrolling loops.

### 2. Authentication Gateway
- **Login Interface**: Implemented a secure, glassmorphic login page (`login.html`).
- **Session Control**: Enforced a global authentication check in the main shell (`index.html`). The system now redirects to login if a session token is missing.

### 3. Advanced Module Explorer (Access Manager)
- **Architecture Visualization**: Built a high-density dashboard (`access_manager.html`) that translates the system's complex JSON hierarchy into an interactive view.
- **Granular Security Matrix**: Implemented a full **CRUD (View, Create, Update, Delete)** permission grid for every system sub-module, enabling precise administrative control.
- **Role Analysis**: Integrated a visual tag-cloud for organizational designations (CEO, HR, Developers, etc.).

### 4. Analytical Dashboards
- **Sales Summary**: Refactored the sales performance module with high-performance **Chart.js** (CDN integrated for total reliability).
- **Interactive Reports**: Dynamic bar and horizontal charts for stage-wise and employee-wise opportunity tracking.

### 5. Navigation & Architecture
- **JSON-Driven Menus**: Standardized the sidebar using `template/menus.json`, enabling instant global menu updates.
- **Target Routing**: Configured all navigation to target `_top`, ensuring a native feel and resolving nested iframe issues.
- **Mock Data Engine**: Created a comprehensive offline development environment in `MockData/js/`, decoupling the UI from live API dependencies for stable development iteration.

## 📁 Key File Locations
- **Main Shell**: `template/index.html`
- **Login Portal**: `template/login.html`
- **Access Manager**: `template/access_manager.html`
- **Sales Dashboard**: `template/salessummary.html`
- **Menu Config**: `template/menus.json`
- **Mock Data Hub**: `template/MockData/js/`

## 🛠️ Setup & Viewing
1. Ensure the `template/` folder is running on a local development server (e.g., Live Server).
2. Open `template/index.html` to enter the application shell.
3. Use the following mock credentials to test the Login Gateway:
   - **User**: `antonyjeni03@gmail.com`
   - **Pass**: `Password@123`

---
*Developed for Purtainet Digital Infrastructure Upgrades.*



## Open Integrated Terminal with UBUNTU (For pushing to new repository)

```
git init
git remote add origin git@scm1.mnsp.co.in:infra_self/micro_purtainet.git
git fetch origin

git checkout -b main origin/main
git checkout -b development origin/development
```

## Below command used for Ceating new branch

```
git checkout -b development_v1
git status
```

## For Updaing to the repository

```
git add .
git commit -m 'First commit'
git push
OR
git push --set-upstream origin development_v1
```

## Git Clone

```
git clone -b initial_setup git@scm1.mnsp.co.in:infra_self/billing_app_v2.git .
```

## Pull the latest repository
```
git checkout -- readme.md
git pull origin initial_setup
```

## Reset and Pull
```
git reset --hard
git pull origin development_v1
```

git clone -b development git@scm1.mnsp.co.in:infra_bopacai/fe-control-plane.git
