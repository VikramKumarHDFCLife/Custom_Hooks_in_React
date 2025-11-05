# Custom Hooks in React

A comprehensive React application demonstrating the power of Custom Hooks by reusing logic across multiple components.

## 🎯 Project Overview

This project showcases four different custom hooks and their implementation across various components, demonstrating how custom hooks can make React code more reusable, maintainable, and organized.

## ✨ Custom Hooks Implemented

### 1. 🎣 `useFetch(url)` Hook
- **Purpose**: Handles API calls with loading states and error handling
- **Returns**: `{ data, loading, error }`
- **Used in**: Posts page and Users page
- **Features**:
  - Automatic loading state management
  - Error handling with user-friendly messages
  - Clean data fetching with async/await
  - Automatic re-fetching when URL changes

### 2. 📝 `useForm(initialValues)` Hook
- **Purpose**: Manages form state and provides handlers
- **Returns**: `{ values, handleChange, resetForm }`
- **Used in**: Login and Signup forms
- **Features**:
  - Centralized form state management
  - Generic input change handler
  - Form reset functionality
  - Works with any form structure

### 3. 💾 `useLocalStorage(key, initialValue)` Hook
- **Purpose**: Persists state in browser's localStorage
- **Returns**: `[storedValue, setValue]`
- **Used in**: Theme toggle (dark/light mode)
- **Features**:
  - Automatic persistence to localStorage
  - Error handling for localStorage operations
  - Synchronization between state and storage
  - Initial value fallback

### 4. 📏 `useWindowSize()` Hook
- **Purpose**: Tracks window dimensions in real-time
- **Returns**: `{ width, height }`
- **Used in**: Window size display and responsive behavior
- **Features**:
  - Real-time window size tracking
  - Automatic cleanup of event listeners
  - Mobile/Desktop view detection
  - Performance optimized

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Home.js          # Homepage with project overview
│   ├── Posts.js         # Posts page using useFetch
│   ├── Users.js         # Users page using useFetch
│   └── AuthForms.js     # Login/Signup forms using useForm
├── hooks/
│   └── customHooks.js   # All custom hooks implementation
├── App.js               # Main app with routing and theme
├── index.js             # App entry point
└── index.css            # Global styles with theme support
```

## 🚀 Features

- **📱 Responsive Design**: Works on both mobile and desktop
- **🌙 Dark/Light Theme**: Persistent theme switching using useLocalStorage
- **📊 Real-time Window Info**: Live window dimensions display
- **🔄 API Integration**: Fetches real data from JSONPlaceholder API
- **📝 Form Management**: Complete form handling with validation
- **🎨 Modern UI**: Clean, modern interface with smooth transitions
- **♿ Accessibility**: Semantic HTML and keyboard navigation

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Custom_Hooks_in_React
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (irreversible)

## 🎮 How to Use

### 1. Home Page
- Overview of all custom hooks
- Real-time window size information
- Project learning outcomes

### 2. Posts Page
- Demonstrates `useFetch` hook with posts data
- Shows loading states and error handling
- Displays posts in a responsive grid

### 3. Users Page
- Reuses `useFetch` hook with users data
- Demonstrates hook reusability
- Shows detailed user information

### 4. Auth Page
- Toggle between Login and Signup forms
- Demonstrates `useForm` hook usage
- Form validation and reset functionality

### 5. Theme Toggle
- Click the theme button in navigation
- Demonstrates `useLocalStorage` hook
- Persists theme preference across page reloads

### 6. Window Size Tracking
- Resize your browser window
- See real-time dimension updates
- Notice Mobile/Desktop view changes

## 🧪 Testing the Hooks

### useFetch Hook
1. Visit Posts or Users page
2. Check loading state on page load
3. Try refreshing to see loading state again
4. Network errors will be displayed appropriately

### useForm Hook
1. Go to Auth page
2. Fill out login/signup forms
3. Use reset buttons to clear forms
4. Try form submission to see values in console

### useLocalStorage Hook
1. Toggle between light and dark themes
2. Refresh the page
3. Notice theme persists across sessions
4. Check browser's localStorage in DevTools

### useWindowSize Hook
1. Resize browser window
2. Watch dimensions update in real-time
3. Notice Mobile/Desktop view changes at 768px breakpoint

## 🎓 Learning Outcomes

After exploring this project, you will understand:

- ✅ How to extract reusable logic into custom hooks
- ✅ Best practices for handling API calls in React
- ✅ Form state management without external libraries
- ✅ Browser API integration (localStorage, window events)
- ✅ Clean component architecture with separation of concerns
- ✅ How custom hooks make components more focused and maintainable

## 🔧 Technologies Used

- **React 18.2.0** - Frontend framework
- **React Router 6.3.0** - Client-side routing
- **Create React App** - Project setup and build tools
- **CSS3** - Styling with custom properties and flexbox/grid
- **JSONPlaceholder API** - Mock REST API for testing

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Desktop**: ≥ 768px

## 🎨 Theme System

The app includes a complete dark/light theme system:
- Theme state managed by `useLocalStorage` hook
- CSS custom properties for theme colors
- Smooth transitions between themes
- Persistent across browser sessions

## 🚀 Deployment

To deploy this application:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `build` folder** to your preferred hosting service:
   - Netlify
   - Vercel
   - GitHub Pages
   - Firebase Hosting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created as part of a React Custom Hooks learning assignment.

---

## 🔍 Code Quality

This project follows React best practices:
- Functional components with hooks
- Clean separation of concerns
- Reusable custom hooks
- Proper error handling
- Accessible HTML structure
- Responsive design
- Performance optimizations

Feel free to explore the code and experiment with the custom hooks to deepen your understanding of React hooks and component reusability! 🚀
