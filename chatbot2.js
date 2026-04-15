import anime from 'https://cdn.jsdelivr.net/npm/animejs@3.2.2/lib/anime.es.js';

anime({
  targets: '.image_container>img',
  scale: [1, 2.0],
  duration: 800,
  direction: 'alternate',
  easing: 'easeInOutSine',
});

setTimeout(() => {
  document.querySelector('.image_container > img').src = 'static/icons8-instagram-logo-94.png';
}, 600);

setTimeout(() => {
  document.querySelector('.image_container').style.backgroundColor = "rgba(67, 83, 155, 0.47)";
}, 600);

setTimeout(() => {
 document.querySelector('.image_container').appendChild(div);
 document.querySelector('.image_container').appendChild(div2);
}, 1200);

