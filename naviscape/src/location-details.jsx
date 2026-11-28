import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './styles/detailsPage.css'
import locations from './places.json'

export default function DetailsPage() {
    const { id } = useParams();
    const location = locations.find((r) => String(r.id) === id);
    const [fav, setFav] = useState(false);

    return (
        <main>
            <div className="item-detail-body">
                <section className="attraction-details">
                    {/* Name of Attraction  */}
                    <h1 className="attraction-name">{location.name}</h1>

                    {/* <!-- Image of Attraction --> */}
                    <img src={location.image_link} alt={location.name}></img>

                    <article className="location-details">
                        {/* <!-- Location address --> */}
                        <p>{location.address_line2}</p>
                        {/* <!-- Additional information --> */}
                        <p>{location.open_hours}</p>
                        <ul className='category-list'>
                            {Object.keys(location.categories).map((key)=>(<li key={key}>{location.categories[key]}</li>))}
                        </ul>
                    </article>
                    <div>
                        <button className="favourite-button" onClick={() => setFav(!fav)}>{fav ? 'Favourited' : 'Favourite'}</button>
                        <button className="review">Review</button>
                    </div>
                    
                </section>
            </div>
        </main>
    )
}