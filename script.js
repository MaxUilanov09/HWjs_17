// 1
const button = document.querySelector('#button');
const input = document.querySelector('#input');

function updateButton() {
    button.textContent = (input.value === '') ? 'No input' : input.value;
}

setInterval(updateButton, 1);


// 2

let secondSrc = 'https://images.pexels.com/photos/13733057/pexels-photo-13733057.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1';
const buttonImage = document.querySelector('#buttonImage');
const image = document.querySelector('#image');

function updateImage() {
    [image.src, secondSrc] = [secondSrc, image.src];
}

buttonImage.addEventListener('click', () => updateImage());


// 3

let secondLinkSrc = 'https://images.pexels.com/photos/13733057/pexels-photo-13733057.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1';
const link = document.querySelector('#link');
const imageLink = document.querySelector('#imageLink');

link.href = secondLinkSrc;
imageLink.alt = 'link photo';


// 4

const list = document.querySelector('#list');

list.firstElementChild.textContent = 'How are you?';