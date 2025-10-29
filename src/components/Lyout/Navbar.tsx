import { Link } from "react-router"

export const Navbar = ()=> {
    return (
        <div className="flex gap-4 justify-center ">
            <ul>
              <div className="flex gap-4 text-sm font-medium text-muted-">
                <Link to="/"><li>Home</li></Link>
                <Link to="/about"><li>About</li></Link>
                <Link to="/blog"><li>Blog</li></Link>
                <Link to="/contact"><li>Contact</li></Link>

              </div>
            </ul>
        </div>
       
    )
}