

/*const allLinks = document.querySelectorAll('a');

for (let link of allLinks) {
    link.style.color = 'rgb(176, 177, 177)';
    link.style.textDecorationColor = 'magenta';
    link.style.textDecorationStyle = 'wavy';
} */

const container = document.querySelector('.container');
const baseURL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';
   
//Create five Pokemon div elements using a loop.
//The loop controls how many Pokemon we create, and declaring pokemon and label inside the loop ensures that every iteration creates new, independent HTML elements.
for(let i = 1; i <= 5; i++){
    const pokemon = document.createElement('div');
    //Assign the pokemon class to each div.
    pokemon.classList.add('pokemon'); 
    //Create a span inside each div.
    const label = document.createElement('span');
    //Display the corresponding number using a template literal.
    label.innerText = `#${i}`;
    //Create a new image element during each iteration.
    const newImg = document.createElement('img');
    //Dynamically assign its image source using the template literal.
    newImg.src = `${baseUrl}${i}.jpg`;
    
    //Append each Pokemon div to the container.
    pokemon.appendChild(newImg)
    pokemon.appendChild(label);
    container.appendChild(pokemon);
}

//Select the heading directly without declaring a variable.
document.querySelector('h1').onclick() = () => {
    alert('You clicked the h1');
}
