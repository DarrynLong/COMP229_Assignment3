// App.jsx - main app component with the site layout, navigation, and routes
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import React Router components, the auth context & the pages for the site
import { BrowserRouter, Link, Navigate, NavLink, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import EducationPage from "./components/EducationPage";
import HomePage from "./components/HomePage";
import LoginPage from "./components/LoginPage";
import MessagesPage from "./components/MessagesPage";
import NotFoundPage from "./components/NotFoundPage";
import ProjectsPage from "./components/ProjectsPage";
import ServicesPage from "./components/ServicesPage";
import UpdatePage from "./components/UpdatePage";
import "./App.css";


//=============================================================
//                         NAVIGATION
//=============================================================

// links for the main navigation menu, and who can see each one:
// "everyone", "user" (any logged-in account), or "admin"
const navigation = [
  ["/", "Home", "everyone"],
  ["/about", "About", "everyone"],
  ["/projects", "Projects", "user"],
  ["/education", "Education", "user"],
  ["/services", "Services", "everyone"],
  ["/contact", "Contact", "user"],
  ["/update", "Update", "admin"],
  ["/messages", "Messages", "admin"],
];

// return true when the current visitor has the given access level
function canSee(access, user, isAdmin) {
  if (access === "admin") return isAdmin;
  if (access === "user") return Boolean(user);
  return true;
}


//=============================================================
//                         COMPONENTS
//=============================================================

// wrap a page so only visitors with the right access can open it, even by typing the URL
function Protected({ access, children }) {
  const { user, loading, isAdmin } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (!canSee(access, user, isAdmin)) return <Navigate to="/" replace />;
  return children;
}

// main layout of the site, including the header, main content, and footer
function SiteLayout() {
  const { user, isAdmin, logout } = useAuth();

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="logo" to="/" aria-label="Darryn Long home">
          <span>DL</span>
          <b>DARRYN<br />LONG</b>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <span className="nav-label">Explore</span>
          <div className="nav-links">
            {navigation
              .filter(([, , access]) => canSee(access, user, isAdmin))
              .map(([path, label]) => (
                <NavLink key={path} to={path} end={path === "/"}>
                  {label}
                </NavLink>
              ))}
            {user ? (
              <button type="button" onClick={logout}>Logout</button>
            ) : (
              <NavLink to="/login">Login</NavLink>
            )}
          </div>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<Protected access="user"><ProjectsPage /></Protected>} />
          <Route path="/education" element={<Protected access="user"><EducationPage /></Protected>} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<Protected access="user"><ContactPage /></Protected>} />
          <Route path="/update" element={<Protected access="admin"><UpdatePage /></Protected>} />
          <Route path="/messages" element={<Protected access="admin"><MessagesPage /></Protected>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer>
        <span>© 2026 Darryn Long</span>
        <span>Portfolio · Moonbeam_dev</span>
      </footer>
    </div>
  );
}

// root component that provides the auth context and router to the site
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <SiteLayout />
      </BrowserRouter>
    </AuthProvider>
  );
}


//=============================================================
//                          EXPORTS
//=============================================================

// export the App component to be rendered in main.jsx
export default App;
