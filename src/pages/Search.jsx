import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { fetchMovies } from "../utils/Api";
import { useEffect, useState } from "react";
import MovieList from "../components/MovieList";
import PageNav from "../components/PageNav";

const Search = () => {
    const [searchParams]=useSearchParams();
    const searchTerm = searchParams.get("q");
    const [movies,setMovies]=useState([])
    const [clickedBtn,setClickedBtn]=useState(1)
    const [numOfPages,setNumOfPages]=useState(1)
    
    const getMovies=async()=>{
        const data= await fetchMovies(`/search/movie?query=${searchTerm}&include_adult=false&language=en-US&page=${clickedBtn}`)
        setMovies(data.results)
        setNumOfPages(data.total_pages)
    }

    useEffect(()=>{
        getMovies()
    },[searchTerm,clickedBtn])

    useEffect(()=>setClickedBtn(1),[searchTerm])


    return (
        <div className="bg-black h-screen max-w-screen ">
            <div className="bg-white">
                <Navbar/>
            </div>
            
            <p className="font-bold text-white text-2xl ml-4 pt-12">Search Results...</p>
            <MovieList movies={movies} searchTerm={searchTerm} />
            <PageNav numOfPages={numOfPages} clickedBtn={clickedBtn} setClickedBtn={setClickedBtn} />
        </div>
    )
}

export default Search;