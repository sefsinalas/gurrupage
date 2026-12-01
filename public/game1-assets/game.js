const home = document.querySelector('#home');
const characters = document.querySelector('#characters');

function showCharacters() {
  home.classList.add('hidden');
  characters.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showHome() {
  characters.classList.add('hidden');
  home.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelector('#show-characters').addEventListener('click', showCharacters);
document.querySelector('#back-home').addEventListener('click', showHome);
