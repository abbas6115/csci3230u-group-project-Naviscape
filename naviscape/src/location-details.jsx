import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './styles/detailsPage.css'
import { PLACESAPI, toLocation, API_KEY } from './locations';
import { useFavouriteStore, useIsFavourite } from './stores/favourites.js';

export default function DetailsPage() {
    const { id } = useParams();
    const [location, setLocation] = useState(null);
    const [loadStatus, setLoadStatus] = useState('loading');

    const isFavourite = useIsFavourite(id);
    const toggle = useFavouriteStore((state) => state.toggle);

  useEffect(() => {
    setLoadStatus('loading');
    const controller = new AbortController();

    fetch(`${PLACESAPI}/${id}`, {
      signal: controller.signal,
      headers: {
        'X-Goog-Api-Key': API_KEY,
        'X-Goog-FieldMask': 'id,displayName,formattedAddress,rating,regularOpeningHours,photos,types',
      },
    })
      .then((response) => {
        if (response.status === 404 || response.status === 400) return null;
        if (!response.ok) throw new Error(`HTTP Response: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        setLocation(data ? toLocation(data) : null);
        setLoadStatus('ok');
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;

        console.error(error);
        setLoadStatus('error');
      });

    return () => controller.abort();
  }, [id]);

  if (loadStatus === 'loading') return <p>Loading location...</p>;
  if (loadStatus === 'error') return <p>Could not load the location. <Link to="/">Back</Link></p>;
  if (!location) return <p className="location-missing">No such location. <Link to="/">Back</Link></p>;

    return (
        <main>
            <div className="item-details-body">
                <Link className='back-button' to='/'>Back</Link>
                <section className="attraction-details">
                    {/* Name of Attraction  */}
                    <h1 className="attraction-name">{location.name}</h1>

                    {/* <!-- Image of Attraction --> */}
                    <img src={location.image_link} alt={location.name}></img>

                    <article className="location-details">
                        {/* <!-- Location address --> */}
                        <p>{location.address}</p>
                        {/* <!-- Additional information --> */}
                        <ul className='category-list'>
                            {location.types.map((key)=>(<li key={key}>{key}</li>))}
                        </ul>
                        <div className='open-hours'>
                            {location.open_hours.map((day)=>(<div key={day}>{day}</div>))}
                        </div>
                    </article>
                    <div >
                        <button className={isFavourite ? 'active' : ''}
                            onClick={() => toggle(location)}>
                            {isFavourite ? 'Favourited' : 'Favourite'}
                          </button>
                        <button className="review">Review</button>
                    </div>
                </section>
            </div>
        </main>
    )
}