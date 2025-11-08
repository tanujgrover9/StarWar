# 🌌 Star Wars Characters Explorer

A responsive and visually immersive **React + TypeScript** web application that displays characters from the **Star Wars** universe using the [SWAPI](https://swapi.dev) API.  
The project emphasizes UI aesthetics, interactivity, and user experience through cinematic visuals and smooth data handling.

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/star-wars-explorer.git
cd star-wars-explorer
2. Install Dependencies
bash
Copy code
npm install
3. Run the Development Server
bash
Copy code
npm run dev
4. Open the App
Visit:

arduino
Copy code
http://localhost:5173
✨ Features
Dynamic Character Listing: Fetches Star Wars characters from the SWAPI API with pagination.

Search & Filtering:

Search characters by name.

Filter by homeworld and species.

Filters persist across all pages.

One-click Reset Filters functionality.

Character Modal: Displays detailed information on selected characters in a modal.

Cinematic UI Design:

Hero banner with gradient overlays and smooth animations.

Glassmorphism-inspired search and filter panel.

Star Jedi font applied across the website for authentic Star Wars styling.

Pagination: Simple and intuitive page navigation.

Responsive Design: Fully optimized for mobile, tablet, and desktop.

Loading & Error States: Smooth fallback UI during API requests.

🧠 Technical Overview
Frontend: React, TypeScript, TailwindCSS

API: SWAPI (Star Wars API)

Icons: Lucide React

Styling: Tailwind utility classes with gradient backgrounds and glass effects.

State Management: React Hooks and Context API.

Font: Custom Star Jedi font for a cinematic theme.

⚙️ Design Choices & Trade-offs
Local Filtering: Implemented on the client side for instant responsiveness, trading off full server accuracy for faster user experience.

Minimal Dependencies: Chose not to use Redux or Zustand to keep the project lightweight and maintainable.

Cinematic Focus: Prioritized aesthetic fidelity to the Star Wars theme — animated gradients, soft glows, and custom typography.
