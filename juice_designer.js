const body = document.getElementsByTagName('body')[0];
const imgs = document.getElementsByClassName('image_container');
let image_rotation=document.querySelector('.right_container img');

const rightcolor = [
  'rgb(120,14,13)',
  'rgb(36, 13, 236)',
  'rgb(244, 91, 20)',
  'rgb(14, 212, 205)'
];

const leftcolor = [
  'rgba(120, 15, 13, 0.73)',
  'rgba(35, 13, 236, 0.6)',
  'rgba(244, 91, 20, 0.59)',
  'rgba(14, 212, 205, 0.6)'
];

const huecolor = [0, 270, 90, 180];

for (let i = 0; i < imgs.length; i++) {

  imgs[i].addEventListener('click', () => {
    body.style.background = `linear-gradient(to right, ${rightcolor[i]}, ${leftcolor[i]})`;
    image_rotation.style.filter = `hue-rotate(${huecolor[i]}deg)`;
  });

}

