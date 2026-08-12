import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
} from 'react-router';

import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  const getNavLinkClass = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link';

  return (
    <BrowserRouter>
      <div className="app">
        <nav className="navigation">
          <NavLink to="/" className={getNavLinkClass}>
            Головна
          </NavLink>

          <NavLink to="/about" className={getNavLinkClass}>
            Про нас
          </NavLink>

          <NavLink to="/contact" className={getNavLinkClass}>
            Контакти
          </NavLink>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;