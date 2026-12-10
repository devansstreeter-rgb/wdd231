
const petsResponse = await fetch('data/vpets.json');
const petData = await petsResponse.json();


function getPetFrameHex (speciesIndex, frameIndex) {
    return petData.vpets[speciesIndex].frames[frameIndex];
}

function generatePetGraphic(hexString, destinationContext, destX=0, destY=0, scale=1) {
    const byteArray = Uint8Array.fromHex(hexString);
    let scanPixel = 0;
    byteArray.forEach(byte => {
        let comparisonByte = byte;
        for (let i=0; i<8; i++) {
            if (comparisonByte & 128) {
                destinationContext.fillStyle = "rgba(0, 0, 0, 0.8)";
                destinationContext.fillRect(( destX + ((scanPixel % 16) * scale) ), (destY + ((Math.trunc(scanPixel / 16) * scale))), scale, scale);
            }
            comparisonByte <<= 1;
            scanPixel++;
        }   
    });
}

function petAnimation (speciesIndex, frameIndexArray, targetContext, destX=0, destY=0, scale=1) {
    let i = 0;
    const frameCount = frameIndexArray.length;
    const interrupt = setInterval(() => {
        targetContext.clearRect(destX, destY, (16 * scale), (16 * scale));
        generatePetGraphic(getPetFrameHex(speciesIndex, frameIndexArray[i % frameCount]), targetContext,  destX, destY, scale);
        i++;
    }, 500);
    return interrupt;
}

// const petWindowTest = document.querySelector('#vpet-device');
// const context = petWindowTest.getContext('2d');


// const idleAnimInterrupt = petAnimation(2, [0,1], context, 150, 100, 4);
// console.log(idleAnimInterrupt);
// clearInterval(idleAnimInterrupt);

export {petData, generatePetGraphic, petAnimation};