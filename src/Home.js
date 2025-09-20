import { Link } from "react-router-dom";
import './Home.css'
function Home() {
  return (
    <div>
      <h1>Welcome to the Inclusive Art Gallery! Step into a world where art is not only seen, 
        but felt. Whether you're exploring curated artworks by theme, chatting freely with ArtGPT, 
        capturing your own artistic inspirations, or catching up on the latest in the art world, 
        this space is designed to make visual art accessible to everyone. Let your curiosity lead the way!
         Discover, listen, imagine.</h1> 
         <Link to="/artworks">
          <button>Start exploring!</button>
         </Link>
         <Link to="/chat">
  <button>Chat with ArtGPT</button>
</Link>

    </div>
  );
}

export default Home;