# 🌍 WanderLog

Your Travel Bucket List, Powered by Real-World Data

A single-page React application where authenticated users explore countries around the world, search and filter them, view rich details, and build a personal travel bucket list of places they want to visit and places they have already been.

## 🚀 Features

- **Authentication**: Login and signup with mock auth (Reqres.in)
- **Protected Routes**: Only authenticated users can access main features
- **Session Persistence**: User login state persists in localStorage
- **Country Exploration**: Browse ~250 countries with search and filter
- **Country Details**: Rich information about each country (capital, population, area, languages, currencies)
- **Bucket List & Visited**: Mark countries as "to visit" or "visited"
- **Responsive Design**: Works on desktop (optimized for desktop, mobile friendly)
- **Sort Options**: Sort countries by name, population, or area

## 🛠️ Tech Stack

- **React** (JSX, no TypeScript)
- **Vite** - Fast build tool
- **React Router** - Client-side routing
- **CSS** - Styled with plain CSS
- **APIs**:
  - [REST Countries API](https://restcountries.com/) - Free, no key required
  - [Reqres.in](https://reqres.in/) - Mock authentication API

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/wonderlog.git
   cd wonderlog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173/`

## 🔐 Test Credentials

Use these credentials to test the application:

- **Email**: `eve.holt@reqres.in`
- **Password**: `any value` (any password works)

You can also sign up with any email, but only the email above will successfully log in with Reqres.in mock API.

## 📱 Project Structure

```
src/
├── pages/              # Page components
│   ├── Auth.jsx       # Login/Signup page
│   ├── Explore.jsx    # Country exploration page
│   └── CountryDetail.jsx
├── components/         # Reusable components
│   ├── CountryCard.jsx
│   └── ProtectedRoute.jsx
├── context/           # React Context
│   └── AuthContext.jsx
├── hooks/             # Custom hooks
│   └── useAuth.js
├── services/          # API service calls
│   └── countryService.js
├── styles/            # CSS files
│   ├── Auth.css
│   ├── Explore.css
│   ├── CountryCard.css
│   ├── CountryDetail.css
│   └── global.css
└── App.jsx
```

## 🎯 How to Use

1. **Authentication**: 
   - Sign up or log in with demo credentials
   - Your session is automatically saved

2. **Explore Countries**:
   - Search by country name
   - Filter by region
   - Sort by name, population, or area
   - Click on a country for details

3. **Manage Bucket List**:
   - Click the 📌 button to add/remove from bucket list
   - Click the ✅ button to mark as visited
   - Lists persist in localStorage

4. **View Details**:
   - Click on country card to view full details
   - See capital, population, area, languages, and currencies
   - Manage bucket list from the detail page

## ✨ What Could Be Improved (Given More Time)

1. **Backend Integration**: Replace Reqres.in mock auth with a real backend authentication system
2. **User Profiles**: Store bucket list on server instead of localStorage for cross-device sync
3. **Advanced Filtering**: Filter by population range, area range, multiple regions simultaneously
4. **Data Persistence**: Add database to persist user data and preferences
5. **Dark Mode**: Add togglable dark theme with localStorage persistence
6. **Drag & Drop**: Reorder bucket list using native HTML5 drag events
7. **World Coverage Stats**: Display total population of bucket list as "world coverage" stat
8. **Performance**: Implement pagination for country grid to improve performance
9. **Testing**: Add unit tests and integration tests
10. **Error Boundaries**: Add React error boundaries for better error handling

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues and pull requests.

