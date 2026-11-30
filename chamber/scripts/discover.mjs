import {places} from "../data/places.mjs";

const discoverMain = document.querySelector('#discover-main');


places.forEach(place => {
    discoverMain.innerHTML += `
    <div class="place-card">
    <h2>${place.name}</h2>
    <figure>
    <img src="${place.img}" width="300" height="200" alt="${place.name}" loading="lazy">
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
visitMessageSection.innerHTML = visitMessageText;
localStorage.setItem("last-visited", timestamp);