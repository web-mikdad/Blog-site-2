import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Logo } from "./Logo";
import { Navbar } from "./Navbar";
import { ModeToggle } from "../Mode-toggle/Mode-toggle";
import { Link } from "react-router";

  
export const Header = () => {
  return (
    <div className=" mt-4 px-6">
      <nav className=" fixed top-0 left-0 w-[100%] z-1000 h-16 bg-background border dark:border-slate-700/70 max-w-(--breakpoint-xl) mx-auto rounded-full">
        <div className="h-full flex items-center justify-between mx-auto px-4">
          <div className="flex items-center gap-2 md:gap-6">
            <div className="relative hidden md:block">
              <Logo/>
            </div>
          </div>
          <Navbar/>

          <div className="flex items-center gap-2">
            <Button
              size="icon"
              className="bg-muted text-foreground hover:bg-accent shadow-none rounded-full md:hidden"
            >
              <Search className="h-5! w-5!" />
            </Button>
           <Button
              variant="outline"
              className="hidden sm:inline-flex rounded-full"
>
              <Link to={"/singup"}> Sign Up</Link>
            </Button>
            
            <ModeToggle/>
            <Button className="rounded-full">Get Started</Button>
          </div>
        </div>
      </nav>
    </div>
  );
};


