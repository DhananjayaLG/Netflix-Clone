
const MovieCard =({photo,name,year})=>{
    return(
        <div className="bg-gray-900 p-2 rounded-md text-white font-bold max-w-[94vw] w-fit sm:w-[45vw] md:w-[31vw] lg:w-[24vw] xl:w-[19vw] mx-2 hover:scale-100 transition-transform overflow-y-hidden relative z-10">
            <div className="absolute hover:bg-black/30 inset-0"></div>
            <img src={`https://image.tmdb.org/t/p/w500/${photo}`} />
            <p className="truncate">{name}</p>
            <p>{year.split("-")[0]}</p>
        </div>
    )
}

export default MovieCard;