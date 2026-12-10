import {petData} from "./pets.mjs";

const params = new URLSearchParams(window.location.search);
params.set('adopted', new Date());

const petObject = {};

const petSummary = document.querySelector('#pet-summary');
const confirmationButton = document.querySelector('#confirm-pet-details');
const confirmPopup = document.querySelector('#popup');

for (const [key, value] of params) {
    petObject[key] = value;
}

document.querySelector('#confirm-name').textContent = petObject.petName;
document.querySelector('#confirm-species').textContent = petData.vpets[parseInt(petObject.petSpecies, 10)].species;
document.querySelector('#confirm-color').textContent = petObject.deviceColor;
document.querySelector('#confirm-backdrop').textContent = petObject.backdrop;
document.querySelector('#confirm-date').textContent = petObject.adopted;

confirmationButton.addEventListener('click', () => {
    window.localStorage.setItem('myPet', JSON.stringify(petObject));
    const meetLink = document.querySelector('#meet-link');
    meetLink.textContent = `Meet ${petObject.petName}`;
    const closeButton = document.querySelector('.close-popup');
    closeButton.addEventListener('click', () => {confirmPopup.close();});
    confirmPopup.showModal();
});


