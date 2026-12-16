import { test, expect } from "vitest";
import { toLocation } from "../locations";


    // object format: id name address rating open_hours image_link types
    // api format: id, displayName.text, formattedAddress, rating, regularOpeningHours.weekdayDescriptions, photos, types
test("toLocation maps the API's fields to our object format", () => {
  const place = { 
    id: "ChIJMTmTe1cwV0AR58zX8LTvEhM", 
    displayName: {text:'Audley Recreation Centre'},
    formattedAddress: "1955 Audley Rd, Ajax, ON L1Z 0L2, Canada", 
    rating: 4.7,
    regularOpeningHours: {weekdayDescriptions:[
        "Monday: 6:00 AM – 10:00 PM", "Tuesday: 6:00 AM – 10:00 PM","Wednesday: 6:00 AM – 10:00 PM",
        "Thursday: 6:00 AM – 10:00 PM","Friday: 6:00 AM – 10:00 PM", "Saturday: 8:00 AM – 9:00 PM", "Sunday: 8:00 AM – 9:00 PM"
    ]}, 
    photos: "",
    types: [ "sports_activity_location", "point_of_interest", "establishment" ],
    location: {lat: 43.897591, lng: -79.007502}
    };
  expect(toLocation(place)).toEqual({
        id: "ChIJMTmTe1cwV0AR58zX8LTvEhM", 
        name: 'Audley Recreation Centre',
        address: "1955 Audley Rd, Ajax, ON L1Z 0L2, Canada", 
        rating: 4.7,
        open_hours: [
            "Monday: 6:00 AM – 10:00 PM", "Tuesday: 6:00 AM – 10:00 PM","Wednesday: 6:00 AM – 10:00 PM",
            "Thursday: 6:00 AM – 10:00 PM","Friday: 6:00 AM – 10:00 PM", "Saturday: 8:00 AM – 9:00 PM", "Sunday: 8:00 AM – 9:00 PM"
        ], 
        image_link: null,
        "reviews": [],
        types: [ "sports activity location", "point of interest", "establishment" ],
        categories: {
            "0": "sports activity location",
            "1": "point of interest",
            "2": "establishment",
        },
        coords: {lat: undefined, lng: undefined}
    });
});

