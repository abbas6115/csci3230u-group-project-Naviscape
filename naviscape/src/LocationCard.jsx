import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function LocationCard({location}){
    const [visited, setVisited] = useState(0);
    const [fav, setFav] = useState(false);



    return(
        <div className='card'>
            <Link to={`/location-details/${location.id}`}>
                <img src={location.image_link} alt={location.name} className='card-image'/>
            </Link>
            <div className="card-content">
                
                <h3 className="card-title">
                    {location.name}
                </h3>
                <p className="card-text">{location.address_line2}</p>
            
                <div className="card-actions">
                    <button type = "button" 
                            onClick={() => setFav(!fav)}>
                            {fav ? 'Favourited' : 'Favourite'}
                    </button>
                    <button type="button" onClick={() => setVisited((prev) => prev + 1)}>
                        Visited {visited} times
                    </button>
                </div>
            </div>
        </div>
    )
}