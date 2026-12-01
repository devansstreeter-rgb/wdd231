import {places} from "../data/places.mjs";

const discoverPlaces = document.querySelector('#discover-places');

let cardCount = 0;
const belowFold = 8;
places.forEach(place => {
    cardCount++;
    let loadType = "fetchpriority=high";
    if (cardCount > belowFold) {
        loadType = "loading=lazy";
    }
    discoverPlaces.innerHTML += `
    <div class="place-card">
    <h3>${place.name}</h3>
    <figure>
    <img src="${place.img}" width="300" height="200" alt="${place.name}" ${loadType}>
    <figcaption>
    <address>${place.address}</address>
    <p>${place.description}</p>
    <button title="learn more">Learn More</button>
    </figcaption>
    </figure>
    </div>
    `;
});

/* "Last Visit" functionality via LocalStorage */
const visitMessageSection = document.querySelector('#last-visit-message');
const timestamp = Date.now();
const lastVisited = localStorage.getItem("last-visited") || timestamp;
let visitMessageText = 'Welcome! Let us know if you have any questions!';
if (lastVisited != timestamp) {
    const daysLastVisited = Math.trunc((timestamp - lastVisited) / 86400000);
    if (daysLastVisited < 1) {
        visitMessageText = 'Back so soon! Awesome!';
    } else if (daysLastVisited == 1) {
        visitMessageText = 'You last visited 1 day ago.'
    } else {
        visitMessageText = `You last visited ${daysLastVisited} days ago.`;
    }

}
visitMessageSection.innerHTML += visitMessageText;
localStorage.setItem("last-visited", timestamp);