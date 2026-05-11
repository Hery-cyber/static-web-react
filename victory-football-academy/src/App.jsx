import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Programs from "./pages/Programs.jsx";
import Contact from "./pages/Contact.jsx";
import { getPageFromPath, routes } from "./utils/routes.js";
import "./styles/App.css";
import "./styles/Header.css";
import "./styles/Footer.css";
import "./styles/Home.css";
import "./styles/About.css";
import "./styles/Programs.css";
import "./styles/Contact.css";

function App() {
  const [activePage, setActivePage] = useState(getPageFromPath);

  useEffect(() => {
    const handlePopState = () => setActivePage(getPageFromPath());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (page) => {
    const route = routes.find((item) => item.id === page) || routes[0];
    window.history.pushState({}, "", route.path);
    setActivePage(route.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pages = {
    home: <Home onNavigate={navigate} />,
    about: <About />,
    programs: <Programs />,
    contact: <Contact />,
  };

  return (
    <>
      <Header activePage={activePage} onNavigate={navigate} />
      {pages[activePage]}
      <Footer />
    </>
  );
}

export default App;
