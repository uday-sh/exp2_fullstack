# Experiment 2 - UI Design Using Component Libraries

This project is a React + Vite implementation of Experiment 2. It demonstrates how component libraries can be used to build a clean, responsive user interface using Bootstrap and React Bootstrap.

## Aim

To design a responsive React user interface using ready-made component library elements such as navigation bars, cards, forms, badges, buttons, progress indicators, and dashboard-style panels.

## Tech Stack

- React 18
- Vite
- Bootstrap 5
- React Bootstrap

## Main Features

- Responsive navigation bar with section links and a dropdown menu.
- Hero section introducing the component-library UI lab.
- Bootstrap component showcase with buttons, alerts, badges, and progress controls.
- Responsive card layout for dashboard, education, collaboration, and service sections.
- Controlled Bootstrap form with text fields, select box, switch, and submit button.
- Material-inspired dashboard panel showing reusable chips, quality rating, and completion progress.

## Screenshots

### 1. Hero Section

![Hero section](./screenshots/01-hero.png)

This screenshot shows the landing area of the project. It contains the fixed navigation bar, experiment title, short project description, action buttons, and a visual component preview panel.

### 2. Card Layout and Form Section

![Card and form layout](./screenshots/02-card-form-layout.png)

This screenshot shows the responsive card grid and the Bootstrap form section. The cards demonstrate how reusable UI blocks can be arranged in a clean grid, while the form demonstrates controlled input styling.

### 3. Bootstrap Form

![Bootstrap form](./screenshots/03-bootstrap-form.png)

This screenshot focuses on the Bootstrap form. It includes name and email fields, a plan dropdown, a switch control for updates, and a submit button.

### 4. Dashboard Panel

![Dashboard panel](./screenshots/04-dashboard-panel.png)

This screenshot shows the material-inspired dashboard section. It includes chips for interface qualities, a quality rating indicator, and a completion progress bar.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## Build

```bash
npm run build
```

## Project Structure

```text
exp2/
├── screenshots/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```
