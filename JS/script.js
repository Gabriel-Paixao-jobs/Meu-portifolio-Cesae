
// 1. Alternar Tema (Light/Dark)
function toggleMode() {
  const html = document.documentElement;
  html.classList.toggle('light');
}

const switchDiv = document.getElementById('switch');
if (switchDiv) {
  switchDiv.addEventListener('click', toggleMode);
}

// 2. Alterna imagem 
let banner = document.getElementById('banner');
let imgBtn = document.getElementById("imgBtn");

let images = [
    "./assets/images/nezuko.jpg",
    "./assets/images/zenitsu.jpg",
    "./assets/images/inosuke.jpg"
];

let currentIndex = 0;

function changeImg() {
    let photoUrl = document.getElementById("photo").value;
    if (photoUrl && !images.includes(photoUrl)) {
        images.push(photoUrl); 
        alert("Nova imagem adicionada!");
    }
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    banner.setAttribute('src', images[currentIndex]);

    document.getElementById("photo").value = '';
}

imgBtn.addEventListener('click', changeImg);



// 3. alternando background
let mybackground = document.getElementById('mybackground');
let myInput = document.getElementById('color');

function changeCardsColor() {
    let color = myInput.value + "42";

    let cards = document.querySelectorAll('.card');

    cards.forEach(function(card) {
        card.style.backgroundColor = color;
    });
}
mybackground.addEventListener('click', changeCardsColor);


// 4. adicionando hobbies
let hobbieBtn = document.getElementById("hobbyBtn");
let myList = document.getElementById("myList");

function addHobbie(){
    let newHobbie = prompt("Qual hobbie quer adicionar?");
    let newHobbieItem = document.createElement('li');
    newHobbieItem.innerText = newHobbie;

    myList.appendChild(newHobbieItem);
}
hobbieBtn.addEventListener('click', addHobbie);


// 5. adicionando nome, descrição e contador 
let myName = document.getElementById('myName');
let myDescription = document.getElementById('myDescription');
let counter = document.getElementById('counter');


let update = document.getElementById('update');

update.addEventListener('submit', function(event) {
    event.preventDefault();

    let data = new FormData(this);

    let nome  = data.get('nome');
    let frase = data.get('frase');
    let cor   = data.get('cor');
    let foto  = data.get('foto');

    myName.innerText = nome;
    myDescription.innerText = frase;
  
    
    if (foto) {
        banner.src = foto; 
    } else {
        banner.src = './assets/images/tanjiro.jpg';  
    }

    changeCardsColor()

    count = parseInt(localStorage.getItem('profileCount') || 0) + 1;
    localStorage.setItem('profileCount', count);
    counter.innerText = `Perfil atualizado ${count} repetidos`;
});

// 6. Apis de anime 

let animeBtn = document.getElementById("animeBtn");

animeBtn.addEventListener("click", function () {

    fetch("https://api.jikan.moe/v4/random/anime")
        .then((response) => response.json())
        .then((data) => {

            let container = document.getElementById("animeApi");
            container.innerHTML = "";

            const img = document.createElement("img");
            img.src = data.data.images.jpg.image_url;

            container.appendChild(img);
        })
});

// variavel do contador localstorage
let count = localStorage.getItem('profileCount') || 0;
counter.innerText = `Perfil atualizado ${count} vezes`;


// constante criada para reset 
const initialState = {
    name: myName.innerText,
    description: myDescription.innerHTML,
    image: banner.src,
    hobbies: myList.innerHTML
};

// 7. Botão de reset 
let resetBtn = document.getElementById('resetBtn');

resetBtn.addEventListener('click', function() {
    myName.innerText = initialState.name;
    myDescription.innerHTML = initialState.description;
    banner.src = initialState.image;
    myList.innerHTML = initialState.hobbies;

    document.querySelectorAll('.card').forEach(card => {
    card.style.backgroundColor = '';
});

    update.reset(); 

    localStorage.setItem('profileCount', 0);  
    count = 0;
    counter.innerText = 'Perfil atualizado 0 vezes'; 
});


// 8. Finalizando com alert de se esta tudo pronto
document.addEventListener('keydown', function(event){
    if(event.key == 'Enter'){
        alert('Já atualizaste tudo?');
    }
})