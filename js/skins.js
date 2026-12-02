// # Kosmetiikat menu
// scriptit veivät niin paljon tilaa, että ne tehdään erikseen täälä

// Menun näyttämisen nappi ja menu
const customizationToggle = document.querySelector("#customizationToggle");
const customizationMenu = document.querySelector("#customizationMenu");
customizationMenu.hidden = true;
customizationToggle.addEventListener("click", function () {
    if (customizationMenu.hidden) {
        customizationMenu.hidden = false;
        customizationMenu.classList.add(
            "animate__animated",
            "animate__fadeIn"
        );
    } else {
        customizationMenu.classList.remove("animate__fadeIn");
        customizationMenu.classList.add("animate__fadeOut");

        customizationMenu.addEventListener("animationend", function () {
            customizationMenu.hidden = true;
            customizationMenu.classList.remove("animate__animated", "animate__fadeOut");
        }, { once: true });
    }
});
// taustan, nopan, boksien, tekstin ja nopan polygonien nimeäminen
const backgroundColor = document.querySelector("#backgroundColor");
const boxColor = document.querySelector("#boxColor");
const textColor = document.querySelector("#textColor");
const polygons = document.querySelectorAll(".dice svg polygon");

// CSS muuttujien muokkaus

// tausta
backgroundColor.addEventListener("change", function () {
  document.documentElement.style.setProperty("--color-background", backgroundColor.value);
  localStorage.setItem("backgroundColor", backgroundColor.value);
  // Jos taustan muuttaa valkoiseksi, se pakottaa tekstin samaan teemaan, jotta se näkyy
  if (backgroundColor.value === "#EDEDED") {
      textColor.value = "#BD262B";
      document.documentElement.style.setProperty("--color-text",
      textColor.value,
    );
  }
});

// boksit
boxColor.addEventListener("change", function () {
  document.documentElement.style.setProperty("--color-box", boxColor.value);
  localStorage.setItem("boxColor", boxColor.value);
});

// teksti
textColor.addEventListener("change", function () {
  document.documentElement.style.setProperty("--color-text", textColor.value);
  localStorage.setItem("textColor", textColor.value);
});


