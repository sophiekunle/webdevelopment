const slider = document.getElementById("colourSlider");

let randomC = Math.floor(Math.random() * 360);

document.body.style.backgroundColor = `hsl(${randomC}, 60%, 60%)`;

slider.value = randomC;

slider.addEventListener("input", function () {
  let colour = slider.value;

  document.body.style.backgroundColor = `hsl(${colour}, 60%, 60%)`;
});

/* I made a colour slider which allows users to change the background colour of the website and also starts with a random colour. I had to make the slider in css, because there is no slider with a colour gradient. Also there were some problems with the word color/colour.
But im very happy it worked, so now people can change the background colour of the website.*/
