import About from "@/Pages/AboutPage/AboutPage";
import Hero from "./Hero";
import BlogPage from "@/Pages/BlogPage/BlogPage";
import ContactPage from "@/Pages/ContactPage/ContactPage";
// import { SubPage } from "@/Pages/AboutPage/SubPage";



function HeroPage() {
    return(
        <> 
        <Hero/>
        <About/>
        {/* <SubPage/> */}
        <BlogPage/>
        
        <ContactPage/>
       
        </>
    )
}

export default HeroPage;