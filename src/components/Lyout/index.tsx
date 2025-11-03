import { Outlet } from "react-router"
import Footer04Page from "./Footer"
import { Header } from "./Header"




function NavbarPage()  {
    return(
        <div>
            <Header/>
            <Outlet/>
            <Footer04Page/>
        </div>
    )
}
export default NavbarPage;