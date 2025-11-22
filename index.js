const resultDiv = document.getElementById("diceResult");
const imageDiv = document.getElementById("diceImages");
const submit = document.getElementById("submit");
const input = document.getElementById("input");

let result = [];
let image = [];

input.addEventListener("keydown",function(event){
    if(event.key==="Enter"){
        submit.click();
    }
})

submit.onclick = function () {
  rep = Number(input.value);
  for (let i = 0; i < rep; i++) {
    let value = Math.floor(Math.random() * 6 + 1);
    result.push(value);
    image.push(`<img src="image/${value}.svg" alt="the result was ${value}">`);
  }

  resultDiv.textContent = result.join(", ");
  imageDiv.innerHTML = image.join(" ");
  result = [];
  image = [];
};
