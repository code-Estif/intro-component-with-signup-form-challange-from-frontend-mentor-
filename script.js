const form = document.getElementById('signup-form');
const fields = ['first-name', 'last-name', 'email', 'password'];

form.addEventListener('submit', (e) => {
  e.preventDefault();

  fields.forEach((id) => {
    const input = document.getElementById(id);
    const formGroup = input.parentElement;
    const errorIcon = formGroup.querySelector('.error-icon');
    const errorMsg = formGroup.querySelector('.error-msg');

    if (input.value.trim() === '') {
      input.classList.add('error');
      errorIcon.style.display = 'block';
      errorMsg.style.display = 'block';
    } else if (id === 'email' && !validateEmail(input.value)) {
      input.classList.add('error');
      errorIcon.style.display = 'block';
      errorMsg.textContent = 'Please enter a valid email';
      errorMsg.style.display = 'block';
    } else {
      input.classList.remove('error');
      errorIcon.style.display = 'none';
      errorMsg.style.display = 'none';
    }
  });
});

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
