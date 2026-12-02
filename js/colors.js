// localStorage haut

const savedBoxColor = localStorage.getItem("boxColor");
const savedTextColor = localStorage.getItem("textColor");
const savedBackgroundColor = localStorage.getItem("backgroundColor");

if (savedBoxColor) {
    document.documentElement.style.setProperty("--color-box", savedBoxColor);
}
if (savedTextColor) {
    document.documentElement.style.setProperty("--color-text", savedTextColor);
}
if (savedBackgroundColor) {
    document.documentElement.style.setProperty("--color-background", savedBackgroundColor);
}