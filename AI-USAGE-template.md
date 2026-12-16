# AI-USAGE.md

This file logs every time an AI tool contributed to submitted code in this project.
Add an entry before you commit the AI-assisted code. (Using AI only to learn -
explanations, error messages, design talk - does not need an entry.) See the course AI
policy. Reminder: **milestones 1-2 (weeks 3, 6) must be AI-free** - this file should
be empty until the third milestone.

Also drop a marker where the code lives: `// AI-assisted - see AI-USAGE.md #<n>`.

---

## Entry template (copy for each use)

### #N - <short title>
- **Date:** YYYY-MM-DD
- **Member:** <your name>
- **Tool / model:** <e.g. free-tier assistant> (free models only)
- **Files:** `src/...`, `src/...`
- **Prompt (verbatim):**

  ```
  <paste the exact prompt you gave the AI>
  ```

- **What it produced & what I changed:** <1–3 sentences: did you keep it as-is, edit it,
  rewrite parts? why is it correct?>

---

## Log

<!-- Entries go below, newest last. Example: -->

### #1 - Generate a price-formatting helper
- **Date:** 2026-03-30
- **Member:** Jane Doe
- **Tool / model:** free-tier assistant
- **Files:** `src/utils/format.js`
- **Prompt (verbatim):**

  ```
  Write a JavaScript function formatPrice(cents) that returns a CAD string like "$12.50".
  ```

- **What it produced & what I changed:** Kept the logic; renamed the parameter to match
  our code and added a test. Verified the rounding on a few values.

  Getting photos from google api
- **Date:** 2026-11-26
- **Member:** Shan
- **Tool / model:** gemini 
- **Files:** `src/location.js`, 
- **Prompt (verbatim):**

  ```
  i want the photo that google shows first on place look ups from google api
  ```

- **What it produced & what I changed:** <1–3 sentences: did you keep it as-is, edit it,
  rewrite parts? why is it correct?>
Created a function called

`function getPhotoUrl(photoName, maxWidthPx = 800) { return `https://googleapis.com{photoName}/media?maxWidthPx=maxWidthPx&key={API_KEY}`; }``

I changed the name to match the object map, 

Photos load within react component


### Getting photos from google api
- **Date:** 2026-11-29
- **Member:** Shan
- **Tool / model:** gemini 
- **Files:** `src/tests/location-details.test.js`, 
- **Prompt (verbatim):**

Create  a test for rendering component following 
<!-- <div className="item-details-body">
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
                  <button className="favourite-button" onClick={() => setFav(!fav)}>{fav ? 'Favourited' : 'Favourite'}</button>
                  <button className="review">Review</button>
              </div>
          </section>
      </div> -->

- **What it produced & what I changed:** <1–3 sentences: did you keep it as-is, edit it,
  rewrite parts? why is it correct?>
It produced a test using vitest but also jest which wasn’t installed so i modified it to be vitest only

**Date:** 2026-12-14
- **Member:** Ethan
- **Tool / model:** Gemini
- **Files:** src/SearchFilterSortControls.jsx,src/App.jsx, src/styles/App.css
- **Prompt (verbatim):**

  ```
  <paste the exact prompt you gave the AI>
  How can I improve the look of the website?
  ```

- **What it produced & what I changed:** <1–3 sentences: did you keep it as-is, edit it,
  rewrite parts? why is it correct?>
  It provided me with many different changes that would be smart to implement, I used only three. The reset filter button, fixing some of the spacing with the cards and adding a little part for the screen reader for better accesibility. I didn't change a lot of the css it provided for the cards, just minor tweaks to the spacing and so on. For the reset button and screen reader css, I left the code as is.

