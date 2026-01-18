import { useNavigate } from "react-router-dom";
import MovieCard from "./MovieCard";
import { fetchMovies } from "../utils/Api";

const MovieList=({movies,title,searchTerm})=>{
    const navigate=useNavigate()
    const getId=async(movie_id)=>{
        const key = (await fetchMovies(`/movie/${movie_id}/videos?language=en-US`)).results[0].key;
        return key;
    }
    const handleClick = async (movie_id) => {
        const key = await getId(movie_id); 
        if (key) {
            navigate(`/video/${key}`);
        } else {
            console.error("No video key found");
        }
    };
    return(
        <div className="bg-black">  
            <div className={`${searchTerm=="" ? "flex flex-col sm:flex-row overflow-x-scroll card-list items-center " : "flex flex-col sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 space-x-2 xl:grid-cols-5 justify-center" }`}>
                {movies.map((movie,index)=>(
                    <div key={index} className="mt-2" onClick={()=>handleClick(movie.id)}>
                        <MovieCard photo={movie.backdrop_path} name={movie.title || movie.name} year={movie.release_date}/>
                    </div>
                ))}
                {searchTerm==""? 
                <button onClick={()=>navigate(`/movies/${title}`)} className={`${searchTerm=="" ? "hidden" : "visible"}text-white bg-red-800 border-red-800 shadow-md shadow-gray-600 font-bold px-2 mr-5 ml-2 py-1 my-4 sm:my-0 cursor-pointer border-2 rounded-full hover:scale-110 transition duration-300 ease-in-out`}>Show more</button> 
                : 
                <div></div>
                }
                
            </div>
            
        </div>
    )
}

export default MovieList;