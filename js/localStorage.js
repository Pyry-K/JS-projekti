const characters = JSON.parse(localStorage.getItem("characters")) || [];

characters.forEach((character, index) => {
    console.log("Character " + index);
    console.log("Name: " + character[0]);
    console.log("Race: " + character[1]);
    console.log("Class: " + character[2]);
});