import {petData, petAnimation} from "./pets.mjs";

const myPetWindow = document.querySelector('#vpet-device');
const context = myPetWindow.getContext('2d');

const myPetData = window.localStorage.getItem('myPet');
const myPetObject = JSON.parse(myPetData);

function updatePetStorage() {
    window.localStorage.setItem('myPet', JSON.stringify(myPetObject));
}

if (myPetData) {
    console.log(myPetObject);
    const idleAnimInterrupt = petAnimation(parseInt(myPetObject.petSpecies, 10), [0,1], context, 119, 68, 4);

    document.querySelector('#mypet-name').textContent = myPetObject.petName;
    document.querySelector('#mypet-species').textContent = petData.vpets[parseInt(myPetObject.petSpecies, 10)].species;
    document.querySelector('#mypet-adopted').textContent = myPetObject.adopted;

}