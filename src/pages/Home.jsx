import { useEffect, useState, useRef } from "react";
import hero from "../assets/captain.jpg"
import "./Home.css"
import MovieList from "../components/MovieList";
import Navbar from "../components/Navbar";
import { fetchMovies } from "../utils/Api";

const Home =()=>{
    const [movies,setMovies]=useState([])
    const [popularMovies,setPopularMovies]=useState([])
    const [upcomingMovies,setUpcomingMovies]=useState([])
    const [allMovies,setAllMovies]=useState([])
    const observerRef=useRef(null)
    const [page,setPage]=useState(1)
    const [loading, setLoading] = useState(false);

    const getAllMovies=async(currentPage)=>{
        if (loading) return; // Prevent multiple calls
        setLoading(true);
        const response=await fetchMovies(`/discover/movie?include_adult=false&include_video=false&language=en-US&page=${currentPage}&sort_by=popularity.desc`)
        setAllMovies((pre)=>[...pre,...response.results]) 
        console.log(page)
        setLoading(false);
    }

    useEffect(() => {
         getAllMovies(page);
    }, [page]);

    useEffect(() => {
        if (!observerRef.current) return;
        
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                setPage((prevPage) => prevPage + 1);
            }
        });

        observer.observe(observerRef.current);

        return () => observer.disconnect();
    }, [loading]);

    const getMovies =async()=>{
        setMovies((await fetchMovies("/movie/now_playing?language=en-US&page=1")).results)
        setPopularMovies((await fetchMovies("/movie/top_rated?language=en-US&page=1")).results)
        setUpcomingMovies((await fetchMovies("/movie/upcoming?language=en-US&page=1")).results)
        setAllMovies((await fetchMovies("/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc")).results)
    }

    useEffect(()=>{
        getMovies()
    },[])

    return(
        <>
            <Navbar/>
            <div className="flex flex-col bg-black max-w-screen overflow-x-hidden">
                <div className="w-screen h-2/3 relative  overflow-x-hidden max-w-screen">
                    <img src={hero} className="w-screen bg-cover bg-no-repeat h-2/3"/>
                    <div className="bg-black/50 absolute w-screen h-full inset-0 "></div>
                </div>

                <p className="font-bold text-white text-2xl ml-4 py-3">Now Playing</p>
                <MovieList movies={movies} title="Now Playing" searchTerm="" />

                <p className="font-bold text-white text-2xl ml-4 py-3">Top Rated Movies</p>
                <MovieList movies={popularMovies} title="Top Rated Movies" searchTerm="" />

                <p className="font-bold text-white text-2xl ml-4 py-3">Upcoming Movies</p>
                <MovieList movies={upcomingMovies} title="Upcoming Movies" searchTerm="" />

                <div className="bg-black">
                    <p className="font-bold text-white text-2xl ml-4 py-3">All Movies</p>
                    <MovieList movies={allMovies} searchTerm="all movies" />
                </div>
                <div ref={observerRef} className="h-10 bg-transparent"></div>
                {loading && <p className="text-center text-white font-bold">Loading...</p>}
            </div>
        </>
        
    )
}

export default Home;