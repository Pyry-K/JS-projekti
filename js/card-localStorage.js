const nykyinenKortti = localStorage.getItem("characterData");

if (nykyinenKortti) {
    const character = JSON.parse(nykyinenKortti);

    console.log(character.name);
    console.log(character.race);
    console.log(character.class);
}