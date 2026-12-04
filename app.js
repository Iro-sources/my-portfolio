

const allLinks = document.querySelectorAll('a');

for (let link of allLinks) {
    link.style.color = 'rgb(14, 15, 15)';
    link.style.textDecorationColor = 'magenta';
    link.style.textDecorationStyle = 'wavy';
} 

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

const btn = document.querySelector('.p1');
btn.addEventListener('click', function () {
    alert('This project is under process');
});

//const menuButton = document.querySelector('button');
const menu = document.querySelector('.menu');

menu.addEventListener('click', function(){
    alert('you clicked the menu');
});
