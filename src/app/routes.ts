import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { About } from "./components/About";
import { Menu } from "./components/Menu";
import { Reviews } from "./components/Reviews";
import { Visit } from "./components/Visit";
import { Contact } from "./components/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "menu", Component: Menu },
      { path: "reviews", Component: Reviews },
      { path: "visit", Component: Visit },
      { path: "contact", Component: Contact },
    ],
  },
]);
