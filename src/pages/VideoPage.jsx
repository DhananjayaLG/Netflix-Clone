import { useParams } from "react-router-dom";

const VideoPage = () => {
  const {id}=useParams()
  
  return (
    
    <div>
      <iframe 
          width="90%" height="90%"
          className="absolute top-0 left-0 w-full h-full"
          src={`https://www.youtube.com/embed/${id}`}
          title="YouTube video player" 
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
         >
      </iframe>
</div>

  )
}

export default VideoPage;