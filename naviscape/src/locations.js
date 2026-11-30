
export const PLACESAPI = "https://places.googleapis.com/v1/places"
export const API_KEY = import.meta.env.VITE_api_key

function getImageLink(photoName, maxWidthPx = 800) {
  return `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=${maxWidthPx}&key=${encodeURIComponent(API_KEY)}`;
}

export function toLocation(place){
    console.log(place)
    const primaryImage = place.photos?.[0];
    console.log(place.types)
    const editType = place.types?.map((type)=>type.replaceAll('_',' '))
    const reviews = place.reviews?.map((review) => ({
        author: review.authorAttribution?.displayName ?? 'Anonymous',
        authorPhoto: review.authorAttribution?.photoUri ?? null,
        rating: review.rating ?? null,
        text: review.text?.text ?? '',
        time: review.relativePublishTimeDescription ?? '',
    })) ?? []

    return{
        id: place.id,
        name: place.displayName?.text ?? 'Unknown Place',
        address: place.formattedAddress ?? '',
        rating: place.rating ?? null,
        open_hours: place.regularOpeningHours?.weekdayDescriptions ?? [],
        image_link: primaryImage ? getImageLink(primaryImage.name, 800) : null,
        types: editType ?? [],
        reviews,
    }
}