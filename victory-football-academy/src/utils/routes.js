export const routes = [
  { id: "home", label: "Home", path: "/public/index.html" },
  { id: "about", label: "About", path: "/about" },
  { id: "programs", label: "Programs", path: "/programs" },
  { id: "contact", label: "Contact", path: "/contact" },
];

export const getPageFromPath = () => {
  const path = window.location.pathname.replace("/", "");
  const match = routes.find((route) => route.path.replace("/", "") === path);
  return match?.id || "home";
};
