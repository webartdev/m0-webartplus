# Author: Elena Pearson

## created: 03/01/19

## updated 12/14/26
Weekend Planner App

A React application that helps you plan your weekend by adding options and randomly selecting what to do.

This project uses React 19 and Vite for a modern, fast development experience.

## Getting Started

### Prerequisites
Make sure you have the following installed:

- Node.js (Node.js 22.12+ recommended)
- npm
Installation
Clone the repository:

bash
`git clone https://github.com/webartdev/m0-webartplus.git`
`cd m0-webartplus`

## Install dependencies:

bash
`npm install`

## Available Scripts
In the project directory, you can run:

`npm run dev`
Starts the Vite development server.

Open `http://localhost:5173` to view the application in your browser.

The page automatically reloads when you make changes to your source files.

`npm run build`
Builds the application for production.

The optimized production files are generated in the dist directory.

`npm run preview`
Locally previews the production build.

Run `npm run build` first, then execute:

bash
`npm run preview`
Vite will provide a local URL where you can preview the production application.

## Project Structure

text
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── index.jsx
    ├── App.jsx
    └── components/
        ├── IndecisionApp.jsx
        ├── AddOption.jsx
        ├── Action.jsx
        ├── Header.jsx
        ├── Options.jsx
        ├── Option.jsx
        └── OptionModal.jsx

## Technologies
- React 19 – Component-based user interface.
- Vite – Development server and production build tooling.
- JavaScript (ES6+) – Application logic.
- JSX – React component syntax.
- Sass – Styling and CSS preprocessing.
- React Hooks – Functional component state and lifecycle management.
- Local Storage – Persists user options between browser sessions.

## Application Features
Add options to your weekend planner.
Prevent duplicate options.
Remove individual options.
Remove all options.
Randomly select an option.
Display the selected option in a modal.
Persist options using browser local storage.
Development Notes
React components use the .jsx file extension.
JavaScript utility files can use .js.
The main HTML entry point is located in the project root.
Static assets can be placed in the public directory.

Environment variables exposed to the client must use the VITE_ prefix.

Example:

env
VITE_API_URL=https://example.com/api

## Production Deployment
To prepare the application for deployment:

bash
`npm run build`
Deploy the generated dist directory to your preferred static hosting provider.

For client-side routing, configure your hosting provider to serve index.html as a fallback for application routes.

# m0-webartplus
