import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { fetchMovies } from "../utils/Api";
import { useEffect, useState } from "react";
import MovieList from "../components/MovieList";
import PageNav from "../components/PageNav";


const Movies=()=>{
    const {category}=useParams()
    const [movies,setMovies]=useState([])
    const [clickedBtn,setClickedBtn]=useState(1)
    const [numOfPages,setNumOfPages]=useState(1)
    
    
    const getMovies =async()=>{
        var data=null;
        switch (category) {
            case "Now Playing":
                data=await fetchMovies(`/movie/now_playing?language=en-US&page=${clickedBtn}`)
                setMovies(data.results)
                break;
            case "Top Rated Movies":
                data=await fetchMovies(`/movie/top_rated?language=en-US&page=${clickedBtn}`)
                setMovies(data.results)
                break;
            case "Upcoming Movies":
                data=await fetchMovies(`/movie/upcoming?language=en-US&page=${clickedBtn}`)
                setMovies(data.results)
                break;
    
            default:
                break;
        }
        setNumOfPages(data.total_pages)
        
        
    }

    useEffect(()=>{
        getMovies();
    },[clickedBtn,category])

    return(
        <div className="bg-black w-screen h-screen overflow-x-hidden">
            <Navbar/>
            <p className="font-bold text-white text-2xl ml-4 py-3 pt-12">{category}</p>
            <MovieList movies={movies} searchTerm="playing" />
            <PageNav numOfPages={numOfPages} clickedBtn={clickedBtn} setClickedBtn={setClickedBtn} />
        </div>
        
    )
}

export default Movies;