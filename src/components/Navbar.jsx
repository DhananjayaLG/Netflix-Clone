import { Link, useNavigate} from "react-router-dom";
import netflix from "../assets/Netflix-logo.png"
import { useState, useEffect } from "react";


const Navbar=()=>{
    const navigate = useNavigate();
    const [scrolled,setScrolled]=useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > window.innerHeight/3*2);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return(
        <div className={`${scrolled ? "bg-black/50 w-screen" : ""} flex items-center h-10 fixed z-50 `}>
            <Link to="/">
                <img src={netflix} className="h-5 md:h-8 px-2 "/>
            </Link>
            <div className="hidden lg:flex lg-block">
                <Link to="/" ><p className="font-bold text-white px-4">Home</p></Link>
                <Link to="/movies/Now Playing" ><p className="font-bold text-white px-4">New Movies</p></Link>
                <Link to="/movies/Top Rated Movies" ><p className="font-bold text-white px-4">Top Rated</p></Link>
                <Link to="/movies/Upcoming Movies" ><p className="font-bold text-white px-4">Upcoming</p></Link>
            </div>
           
            <input type="text" placeholder="Search movies..." className="hidden md:block rounded-2xl px-2 border-2 border-white mx-24 text-white focus:outline-none" 
                onKeyDown={(e)=>{
                    if(e.key=="Enter" && e.target.value.trim()){
                        navigate(`/search?q=${e.target.value}`)
                    }
                }}/>
        </div>
    )
}
export default Navbar;