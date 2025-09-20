import React, { useEffect, useState} from "react";
import './Artwork.css'

const Artworks = () => {
    const [artworks, setArtworks] = useState([]);
    
    useEffect(() => {
        // we fetched our descriptions
        fetch("http://127.0.0.1:5000/descriptions")
// the descriptions need to be turned from json to javascript
        .then((result) => result.json())
        .then((res) => {
            // here we use setArtworks to update the artwork state with the fetched data
            console.log("Fetched artworks:", res);
            setArtworks(res);
        })
        // catch error just in case
        .catch((err) => console.error("Error getting the descriptions:", err));
    }, []);
    return (
        // return to render on the page 
        // this is JSX, it looks like HTML but its javascript 
        <div>
          <h3>Artworks</h3>
          {artworks.map((art, index) => (
            <div key={index} style={{ marginBottom: "40px" }}>
              <h3 id="info">
                {art.title} by {art.artist}
              </h3>
              <img src={art.ImageURL} alt={art.title}  />
              <p>{art.description || "Description not available."}</p>
            </div>
          ))}
        </div>
      );
    };

export default Artworks;

