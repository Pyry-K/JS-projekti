// TÄNNE ON KERÄTTY HYÖDYLLISET SCRIPTIT


const kortit = [];

//kortti = käyttäjän lähettämä form
const korttiForm = document.querySelector("#korttiForm");
const korttiInput = document.querySelector("#korttiInput");
const total = document.querySelector("#total");
const nykyinenKortti = document.querySelector("#nykyinenKortti");

kortit.push(kortti);
korttiInput.value = "";
const korttienMaara = kortit.length;
total.textContent = "Total items in list: " + korttienMaara;


// poista nappi nykyiselle kortille
const removeButton = document.querySelector("#removeButton");
removeButton.addEventListener("click", function(){
  index = kortit.indexOf(nykyinenKortti.textContent);
  if (index === -1) {
    alert("Nothing to remove! Roll again."); 
    return;
  }
  // poistaa nykyisen kortin listasta ja päivittää listan yhteensä luvun
  kortit.splice(index, 1);
  total.textContent = "Total items in list: " + kortit.length;
});

// nappien mouseover effekit päälle/pois
removeButton.addEventListener("mouseover", function(){
  removeButton.style.backgroundColor = 'red'
});

removeButton.addEventListener("mouseleave", function(){
  removeButton.style.backgroundColor = ''
});

const submitBtn = document.querySelector("#submitBtn");

submitBtn.addEventListener("mouseover", function(){
  submitBtn.style.backgroundColor = 'green'
})

submitBtn.addEventListener("mouseleave", function(){
  submitBtn.style.backgroundColor = ''
})
const myHeaders = new Headers();
myHeaders.append("Accept", "application/json");


const requestOptions = {
  method: "GET",
  headers: myHeaders,
  redirect: "follow"
};

// hahmon tiedot tulevat tänne. Taulukon indekseissä on seuraavat tiedot: 0 = name, 1 = race, 2 = class
const characterData = []

const nameInput = document.querySelector("#nameInput");
const nameButton = document.querySelector("#nameButton");
nameButton.addEventListener("click", function() {
    const name = nameInput.value;
    characterData[0] = name;

    if (name === "") {
        alert("Please enter a name for your character.");
        return;
    }
    else {
    nameInput.disabled = true;
    nameButton.disabled = true;
    }
});

// hahmon rodun valinta osio. Hakee tiedot dnd5eapi.co sivustolta ja lisää ne select elementtiin.
const RaceButton = document.querySelector("#RaceButton");
const RaceSelect = document.querySelector("#RaceSelect");

RaceButton.addEventListener("click", function() {
    RaceSelect.hidden = false;
    fetch("https://www.dnd5eapi.co/api/2024/species")
    .then(res => {
        return res.json();
    })
    .then(data => {
        data.results.forEach(race => {
            const speciesName = `<option>${race.name}</option>`;
            document.querySelector("#outputApi").insertAdjacentHTML("beforeend", speciesName);
        });
    })
    RaceButton.disabled = true; 
});

// confirm nappi rodulle. Tämä lisää rodun characterData taulukkoon ja estää valinnan muuttamisen
const selectRace = document.querySelector("#selectRace");
selectRace.addEventListener("click", function() {
    const outputApi = document.querySelector("#outputApi");
    const selectedRace = outputApi.value;
    characterData[1] = selectedRace;
    selectRace.disabled = true;
    outputApi.disabled = true;
});

// overview osio johon tulee hahmon tiedot characterData taulukosta
const overviewButton = document.querySelector("#overviewButton");
const overviewOutput = document.querySelector("#overviewOutput");

// overview painike, joka tarkistaa onko characterData taulukossa kaikki tiedot ja jos on, se näyttää ne overviewOutput elementissä.
overviewButton.addEventListener("click", function() {
    if (characterData[0] === undefined || characterData[1] === undefined || characterData[2] === undefined) {
        alert("Please make sure to select a name, race, and class for your character before viewing the overview.");
        return;
    }
    overviewOutput.textContent = `${characterData[0]}, go forth brave ${characterData[1]}, for thy are a ${characterData[2]}!`;
});

// hahmon luokan valinta osio.
const ClassButton = document.querySelector("#selectClass");
const ClassSelect = document.querySelector("#ClassSelect");
const classGrid = document.querySelector("#classGrid");

// painike, joka näyttää luokkavalinnan.
ClassButton.addEventListener("click", function() {
    ClassSelect.hidden = false;
    classGrid.hidden = false;
});

// hahmon luokan valinta osio, jossa on 12 eri luokkaa. Kun käyttäjä valitsee luokan, se lisätään characterData taulukkoon ja estetään muiden luokkien valinta.
const classOptions = document.querySelectorAll(".classOption");
classOptions.forEach(option => {
    option.addEventListener("click", function() {
        const selectedClass = option.textContent;
        characterData[2] = selectedClass;
        classOptions.forEach(opt => opt.disabled = true);
        overviewButton.hidden = false;
    });
});

nykyinenKortti.textContent = `${characterData[0]} the ${characterData[2]}${characterData[1]} !`
// localStorage.setItem("characterData", JSON.stringify(characterData));

const character = {
    name: "Aatrox",
    race: "Darkin",
    class: "Fighter",
};

localStorage.setItem("characterData", JSON.stringify(character));