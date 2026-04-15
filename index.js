const button = document.getElementById('button');
const image = document.getElementById('speech-bubble');
const chatContainer = document.getElementById('chat-container');
chatContainer.style.display = 'none';

button.addEventListener('click', () => {
  const currentImage = image.src.split('/').pop(); // Get only the file name
  if (currentImage === 'speech-bubble.png') {
    image.src = './close.png';
  } else {
    image.src = './speech-bubble.png';
  }
  if (chatContainer.style.display === 'none') {
    chatContainer.style.display = 'block';
  } else {
    chatContainer.style.display = 'none';
  }
});
