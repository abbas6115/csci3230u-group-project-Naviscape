import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useFavouriteStore, useIsFavourite } from './stores/favourites.js';

export default function LocationCard({location}){
    const [visited, setVisited] = useState(0);

    const isFavourite = useIsFavourite(location.id);
    const toggle = useFavouriteStore((state) => state.toggle);

    return(
        <motion.div 
            layout
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            whileHover={{ y: -4 }}
            className='card'
        >
            <Link to={`/location-details/${location.id}`}>
                <img src={location.image_link} alt={location.name} className='card-image' loading='lazy' decoding='async'/>
            </Link>
            <div className="card-content">
                
                <h3 className="card-title">
                    {location.name}
                </h3>
                <p className="card-text">{location.address}</p>
            
                <div className="card-actions">
                    <motion.button type = "button" className={isFavourite ? 'active' : ''}
                        aria-pressed={isFavourite}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        onClick={() => toggle(location)}>
                        {isFavourite ? 'Favourited' : 'Favourite'}
                    </motion.button>
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.15 }} 
                        type="button" onClick={() => setVisited((prev) => prev + 1)}
                    >
                        Visited {visited} times
                    </motion.button>
                </div>
            </div>
        </motion.div>
    )
}