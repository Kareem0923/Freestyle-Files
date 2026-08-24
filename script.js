//Select Elements for DOM

const button = document.getElementById("Colorbtn");
const Heading = document.getElementById("Heading");

//Array of colors to cycle through
const colors = ["blue", "yellow", "red", "green", "purple", "orange"];

//Event Listener to heading of color when the button is clicked

button.addEventListener("click", () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    Heading.style.color = randomColor;
});

