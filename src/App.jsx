import { Link } from "react-router-dom";
import AppRoutes from "./routes";

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container site-header__content">
          <Link to="/" className="brand">
            Readora
          </Link>
          <nav className="top-nav" aria-label="Primary">
            <Link to="/" className="top-nav__link">
              Home
            </Link>
            <a href="/#genres" className="top-nav__link">
              Genres
            </a>
            <a href="/#new-popular" className="top-nav__link">
              New & Popular
            </a>
          </nav>
        </div>
      </header>
      <main className="container main-content">
        <AppRoutes />
      </main>
    </div>
  );
}

export default App;
