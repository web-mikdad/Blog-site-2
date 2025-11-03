
import Login02Page from "@/components/Auth/Login";
import SignUp02Page from "@/components/Auth/Sing up";
import NavbarPage from "@/components/Lyout";
// import Footer04Page from "@/components/Lyout/Footer";
import HeroPage from "@/components/Modules";
import About from "@/Pages/AboutPage/AboutPage";
import { SubPage } from "@/Pages/AboutPage/SubPage";
import BlogPage from "@/Pages/BlogPage/BlogPage";
import { BsubPage } from "@/Pages/BlogPage/BsubPage";
import ContactPage from "@/Pages/ContactPage/ContactPage";

import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/",
   Component: NavbarPage,
    children: [
      {
        index: true,
        Component: HeroPage 
      },
      {
        path: "/about",
        Component:About,
      },
       
      {
        path: "/blog",
        Component:BlogPage
      },
      {
        path: "/contact",
        Component:ContactPage
      },
      {
        path: "/subpage",
        Component:SubPage
      },

      {
        path: "/bsubpage",
        Component:BsubPage
      },
      {
        path: "/singup",
        Component:SignUp02Page
        
      },
       {
        path: "/login",
        Component:Login02Page
        
      },
     
      
      // {
      //   path: "/footer",
      //   Component:Footer04Page
      // },
     
    ]
  },
]);