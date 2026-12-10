import {petData, generatePetGraphic, petAnimation} from './pets.mjs';

let speciesIndex = 0;
const speciesField = document.querySelector('#pet-species');
const speciesText = document.querySelector('#species-text');
let interruptValue = 0;

const petPreview = document.querySelector('#pet-preview');
const context = petPreview.getContext('2d');

function swapPetSpecies() {
    const speciesName = petData.vpets[speciesIndex].species;
    speciesField.value = speciesIndex;
    speciesText.textContent = speciesName;
    clearInterval(interruptValue);
    interruptValue = petAnimation(speciesIndex, [0,1], context, 119, 68, 4);
}

const leftScrollButton = document.querySelector('#left-scroll-button');
const rightScrollButton = document.querySelector('#right-scroll-button');

leftScrollButton.addEventListener('click', () => {
    if (speciesIndex > 0) {
        speciesIndex--;
    }
    else {
        speciesIndex = (petData.vpets.length - 1);
    }
    swapPetSpecies();
});

rightScrollButton.addEventListener('click', () => {
    if (speciesIndex < (petData.vpets.length - 1)) {
        speciesIndex++;
        
    }
    else {
        speciesIndex = 0;
    }
    swapPetSpecies();
});

swapPetSpecies();

// const previewAnimation = petAnimation(2, [0,1], context, 150, 100, 4);


