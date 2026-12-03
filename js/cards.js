// Haetaan tallennetut hahmot localStoragesta
let characters = JSON.parse(localStorage.getItem("characters")) || [];

let currentIndex = 0;

// HTML-elementit
const characterName = document.querySelector("#characterName");
const characterRace = document.querySelector("#characterRace");
const characterClass = document.querySelector("#characterClass");

const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const removeButton = document.querySelector("#remove-Button");

const total = document.querySelector("#total");
const emptyMessage = document.querySelector("#bounce");

// Näytetään nykyinen hahmo
function showCharacter() {

    total.textContent = `Total characters: ${characters.length}`;

    if (characters.length === 0) {
        characterName.textContent = "";
        characterRace.textContent = "";
        characterClass.textContent = "";

        emptyMessage.hidden = false;
        previousButton.disabled = true;
        nextButton.disabled = true;
        removeButton.disabled = true;

        return;
    }

    emptyMessage.hidden = true;

    const character = characters[currentIndex];

    characterName.textContent = character[0];
    characterRace.textContent = character[1];
    characterClass.textContent = character[2];

    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === characters.length - 1;
    removeButton.disabled = false;
}

// Edellinen hahmo
previousButton.addEventListener("click", function() {
    if (currentIndex > 0) {
        currentIndex--;
        showCharacter();
    }
});

// Seuraava hahmo
nextButton.addEventListener("click", function() {
    if (currentIndex < characters.length - 1) {
        currentIndex++;
        showCharacter();
    }
});

// Poista nykyinen hahmo
removeButton.addEventListener("click", function() {

    characters.splice(currentIndex, 1);

    localStorage.setItem("characters", JSON.stringify(characters));

    if (currentIndex >= characters.length) {
        currentIndex = characters.length - 1;
    }

    showCharacter();
});

// Näytetään ensimmäinen hahmo sivun latautuessa
showCharacter();
