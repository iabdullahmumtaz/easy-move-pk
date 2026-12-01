import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./components/Layout";
import { About } from "./pages/About";
import { AcServices } from "./pages/AcServices";
import { AreaDetail } from "./pages/AreaDetail";
import { Areas } from "./pages/Areas";
import { Contact } from "./pages/Contact";
import { Faq } from "./pages/Faq";
import { GuideDetail, Guides } from "./pages/Guides";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Pricing } from "./pages/Pricing";
import { Projects } from "./pages/Projects";
import { ServiceDetail } from "./pages/ServiceDetail";
import { Services } from "./pages/Services";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/services", element: <Services /> },
      { path: "/ac-services", element: <AcServices /> },
      { path: "/services/:slug", element: <ServiceDetail /> },
      { path: "/areas", element: <Areas /> },
      { path: "/areas/:slug", element: <AreaDetail /> },
      { path: "/projects", element: <Projects /> },
      { path: "/pricing", element: <Pricing /> },
      { path: "/faq", element: <Faq /> },
      { path: "/guides", element: <Guides /> },
      { path: "/guides/:slug", element: <GuideDetail /> },
      { path: "/contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
