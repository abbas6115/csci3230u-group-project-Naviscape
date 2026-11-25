import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function LocationCard({id, image_link, name, address_line2}){
    const[fav, setFav] = useState(false);
    const [visited, setVisited] = useState(0);

    return(
        <div className='card'>
            <Link to={`/location-details/${id}`}>
                <img src={image_link} alt={name} className='card-image'/>
            </Link>
            <div className="card-content">
                
                <h3 className="card-title">
                    {name}
                </h3>
                <p className="card-text">{address_line2}</p>
            
                <div className="card-actions">
                    <button type="button" onClick={() => setFav(!fav)}>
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