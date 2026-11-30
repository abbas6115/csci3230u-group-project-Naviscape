import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFavouriteStore, useIsFavourite } from './stores/favourites.js';

export default function LocationCard({location}){
    const [visited, setVisited] = useState(0);


    const isFavourite = useIsFavourite(location.id);
    const toggle = useFavouriteStore((state) => state.toggle);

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
                    <button type = "button" className={isFavourite ? 'active' : ''}
                            onClick={() => toggle(location)}>
                            {isFavourite ? 'Favourited' : 'Favourite'}
                    </button>
                    <button type="button" onClick={() => setVisited((prev) => prev + 1)}>
                        Visited {visited} times
                    </button>
                </div>
            </div>
        </div>
    )
}