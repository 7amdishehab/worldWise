# 🌍 WorldWise - Track Your Adventures

A beautiful, modern travel tracking application built with React and Vite. Keep track of all the cities you've visited on an interactive world map with a professional design system and seamless user experience.

![WorldWise](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-4.4.5-646CFF?style=for-the-badge&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## ✨ Features

- **🗺️ Interactive World Map** - Click anywhere to add cities using Leaflet maps with custom styling
- **📍 City Tracking** - Save cities with notes, dates, and precise geolocation
- **🌍 Country Overview** - View all countries you've visited with beautiful cards
- **🌓 Dark/Light Mode** - Beautiful themes with smooth transitions and persistent preferences
- **📱 Fully Responsive** - Optimized for desktop, tablet, and mobile with natural scrolling
- **🎨 Modern UI/UX** - Professional design with smooth animations and hover effects
- **🔐 User Authentication** - Secure login system with protected routes
- **⚡ Fast Performance** - Built with Vite for lightning-fast development and optimized builds
- **🎯 Smart Navigation** - React Router v7 with nested routes and URL state management
- **💾 Local Storage** - Persistent data with JSON Server backend

## 🎨 Design System

### Color Palette
- **Primary**: Emerald Green (#10b981) - Adventure & Growth
- **Secondary**: Sky Blue (#3b82f6) - Travel & Freedom  
- **Accent**: Amber (#f59e0b) - Highlights

### Theme Support
- Light mode with clean, bright interface
- Dark mode with comfortable, eye-friendly colors
- Smooth transitions between themes
- Consistent design tokens across all components

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd worldwise

# Install dependencies
npm install

# Start the JSON server (in one terminal)
npm run server

# Start development server (in another terminal)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173` (Vite dev server) and the API at `http://localhost:8000` (JSON Server).

## 🛠️ Tech Stack

### Core
- **React 18.2** - Modern UI library with hooks
- **Vite 4.4** - Next-generation frontend build tool
- **React Router v7.9** - Declarative routing with nested routes
- **React Leaflet 4.2** - React components for Leaflet maps
- **Leaflet 1.9** - Interactive map library

### State Management & Data
- **Context API** - Global state management
- **Custom Hooks** - Reusable logic (useCities, useAuth, useUrlPosition)
- **JSON Server** - Mock REST API for development

### UI & Styling
- **CSS Modules** - Scoped, maintainable styles
- **React DatePicker** - Date selection component
- **React Icons** - Icon library

### Development Tools
- **ESLint** - Code quality and consistency
- **Vite Plugin React** - Fast refresh and JSX transform

## 📦 Project Structure

```
worldwise/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AppNav.jsx       # Application navigation tabs
│   │   ├── Button.jsx       # Reusable button component
│   │   ├── City.jsx         # City detail view
│   │   ├── CityItem.jsx     # Individual city card
│   │   ├── CityList.jsx     # List of cities
│   │   ├── CountryItem.jsx  # Individual country card
│   │   ├── CountryList.jsx  # List of countries
│   │   ├── Form.jsx         # Add city form
│   │   ├── Logo.jsx         # Application logo
│   │   ├── Map.jsx          # Interactive Leaflet map
│   │   ├── Message.jsx      # Empty state message
│   │   ├── PageNav.jsx      # Main page navigation
│   │   ├── Sidebar.jsx      # Sidebar container
│   │   ├── Spinner.jsx      # Loading spinner
│   │   ├── ThemeToggle.jsx  # Dark/Light mode toggle
│   │   └── User.jsx         # User profile display
│   │
│   ├── contexts/            # React Context providers
│   │   ├── CitiesContext.jsx    # Cities data management
│   │   ├── FakeAuthContext.jsx  # Authentication logic
│   │   └── ThemeContext.jsx     # Theme state management
│   │
│   ├── hooks/               # Custom React hooks
│   │   ├── useCities.js     # Access cities context
│   │   ├── useAuth.js       # Access auth context
│   │   └── useUrlPosition.js # Get lat/lng from URL
│   │
│   ├── pages/               # Page components
│   │   ├── AppLayout.jsx    # Main app layout
│   │   ├── Homepage.jsx     # Landing page
│   │   ├── Login.jsx        # Login page
│   │   ├── Pricing.jsx      # Pricing page
│   │   └── Product.jsx      # Product page
│   │
│   ├── App.jsx              # Root component with routes
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles & design tokens
│
├── data/
│   └── cities.json          # Mock database for JSON Server
│
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
└── vite.config.js           # Vite configuration

```

## 🎯 Key Components

### Core Components
- **ThemeToggle** - Fixed position theme switcher with localStorage persistence
- **Map** - Interactive Leaflet map with custom markers and popups
- **Sidebar** - Responsive navigation and city/country lists
- **Form** - Add new cities with validation and reverse geocoding
- **CityList** - Scrollable list of visited cities with delete functionality
- **CountryList** - Grid layout of visited countries with flags

### Context Providers
- **CitiesContext** - Manages cities data, CRUD operations, and loading states
- **FakeAuthContext** - Handles user authentication and protected routes
- **ThemeContext** - Controls dark/light mode with system preference detection

### Custom Hooks
- **useCities** - Access cities data and operations
- **useAuth** - Access authentication state and methods
- **useUrlPosition** - Extract and manage map coordinates from URL

## 🌟 Design Highlights

### Visual Design
- **Gradient Backgrounds** - Beautiful gradients that adapt to light/dark themes
- **Smooth Animations** - Fade-in, slide-in effects on all interactive elements
- **Custom Scrollbars** - Styled scrollbars with brand colors
- **Hover Effects** - Interactive feedback on all clickable elements
- **Professional Shadows** - Layered shadows for depth and hierarchy
- **Border Accents** - Colored left borders on cards for visual interest

### UX Features
- **Natural Scrolling** - Optimized scroll behavior on mobile devices
- **Loading States** - Spinners and skeleton screens for better perceived performance
- **Empty States** - Helpful messages when no data is available
- **Error Handling** - User-friendly error messages
- **Keyboard Navigation** - Full keyboard accessibility
- **Touch Optimized** - Large touch targets for mobile users

### Responsive Design
- **Flexible Layouts** - Adapts seamlessly to all screen sizes
- **Mobile-First** - Optimized for mobile with progressive enhancement
- **Touch Gestures** - Swipe and tap interactions on mobile
- **Viewport Optimization** - Proper viewport heights for mobile browsers

## 📱 Responsive Breakpoints

- **Desktop**: 1024px+ (Sidebar + Map side-by-side)
- **Tablet**: 768px - 1023px (Stacked layout with natural scroll)
- **Mobile**: < 768px (Optimized vertical layout)
- **Small Mobile**: < 480px (Compact spacing and larger touch targets)

## 🚀 Usage Guide

### Adding a City
1. Navigate to the app section
2. Click on any location on the map
3. Fill in the city details (name, date, notes)
4. Click "Add" to save

### Viewing Cities
- Switch to "Cities" tab to see all visited cities
- Click on a city to view details and location on map
- Delete cities using the × button

### Viewing Countries
- Switch to "Countries" tab to see all visited countries
- Countries are automatically extracted from cities

### Theme Toggle
- Click the sun/moon icon in the top-right corner
- Theme preference is saved in localStorage

## 🔐 Authentication

Demo credentials:
- **Email**: `jack@example.com`
- **Password**: `qwerty`

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `src/index.css`:
```css
:root {
  --color-brand--1: #10b981;  /* Primary color */
  --color-brand--2: #3b82f6;  /* Secondary color */
  --color-brand--3: #f59e0b;  /* Accent color */
}
```

### Adding New Features
1. Create component in `src/components/`
2. Add corresponding CSS Module file
3. Import and use in your pages
4. Follow existing patterns for consistency

## 🐛 Known Issues & Future Enhancements

### Planned Features
- [ ] Real backend integration
- [ ] User registration
- [ ] Photo uploads for cities
- [ ] Social sharing
- [ ] Export data (JSON/CSV)
- [ ] Search and filter functionality
- [ ] Trip planning features
- [ ] Statistics dashboard

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Developer

Built with ❤️ by **Hamdi Shehab**

## 🙏 Acknowledgments

- Design inspiration from modern travel apps
- Leaflet for the amazing map library
- React community for excellent tools and resources

---

**Happy Traveling! 🌍✈️**

*Track your adventures, remember your journeys, and explore the world one city at a time.*
