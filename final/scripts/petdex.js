import {petData, generatePetGraphic} from './pets.mjs';
console.log(petData.vpets);

const dexCardArea = document.querySelector('#dex-card-area');

petData.vpets.forEach(pet => {
    dexCardArea.innerHTML += `
    <div class="pet-card">
    <h2>${pet.species}</h2>
    <p>Stage: <span>${pet.stage + 1}</span></p>
    <p>${pet.entry}</p>
    </div>
    `;
    // const bioCanvas = document.querySelector(`#pet-image-${pet.species}`);
    // const context = bioCanvas.getContext('2d');
    // generatePetGraphic()
});