
const button = document.querySelector('.mode-switch');
//const btnSpan = document.querySelector('#mode-icon');

const body = document.querySelector('body');
button.addEventListener('click', function (){
    /*if(btnSpan.innerText === '☼'){
        btnSpan.innerText = '☾'; 
    }else{
        btnSpan.innerText = '☼';
    }*/
    body.classList.toggle('dark-mode');
}) 

const heading = document.querySelector('h1');

heading.onclick = () => {
    alert('You clicked the heading!');
}

/*const btn = document.querySelector('.p1');
btn.addEventListener('click', function () {
    alert('This project is under process');
});*/

/*Loop through the selected links.
Attach a click event listener to each link.
Remove the open_menu class when any link is clicked.*/

const menu = document.querySelector('.menu');
const navLinks = document.querySelector('.links');
const allLinks = document.querySelectorAll('.links a');

menu.addEventListener('click', function () {
    navLinks.classList.toggle('open_menu');
});

for(const link of allLinks){
    link.addEventListener('click', function(){
        navLinks.classList.remove('open_menu');
    })
}

//Listen for the resize event on the window.
window.addEventListener('resize', function(){
    //Check whether the window width is greater than or equal to 768px.
    if(window.innerWidth >= 768){
        //If true, remove open_menu from navLinks.
        navLinks.classList.remove('open_menu');
    }
});




