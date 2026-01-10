import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import AccessPage from "../pages/access/page";
import CompanyPage from "../pages/company/page";
import FloorMapPage from "../pages/floor-map/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/access",
    element: <AccessPage />,
  },
  {
    path: "/company",
    element: <CompanyPage />,
  },
  {
    path: "/floor-map",
    element: <FloorMapPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
