const form = document.querySelector('#interest-form');
const note = document.querySelector('#form-note');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  note.textContent = `Thanks — we'll keep ${form.email.value} in the loop.`;
  form.reset();
});
