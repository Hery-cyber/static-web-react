import Navbar from "./Navbar.jsx";

function Header({ activePage, onNavigate }) {
  return (
    <header className="header">
      <button className="brand" onClick={() => onNavigate("home")} type="button">
        Victory Football Academy
      </button>
      <Navbar activePage={activePage} onNavigate={onNavigate} />
    </header>
  );
}

export default Header;
