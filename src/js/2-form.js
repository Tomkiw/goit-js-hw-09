const formData = {
  email: '',
  message: '',
};

const STORAGE_KEY = 'feedback-form-state';

const form = document.querySelector('.feedback-form');

const emailEl = form.querySelector('[name="email"]');
const messageEl = form.querySelector('[name="message"]');

// Значення з local Storage
const dataLocalSorage = JSON.parse(localStorage.getItem(STORAGE_KEY));

if (dataLocalSorage !== null) {
  emailEl.value = dataLocalSorage.email;
  messageEl.value = dataLocalSorage.message;

  formData.email = dataLocalSorage.email;
  formData.message = dataLocalSorage.message;
}

form.addEventListener('input', onForInput);
form.addEventListener('submit', onForSumbit);

function onForInput(event) {
  formData.email = emailEl.value.trim();
  formData.message = messageEl.value.trim();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
}

function onForSumbit(event) {
  event.preventDefault();
  //перевіряємо поля на заповнення
  if (formData.email === '' || formData.message === '') {
    alert('Fill please all fields');
    return; //якщо буде не заповнена вся форма, тоді поверне для продовження введення
  }

  console.log('FORM_DATA:', formData);
  //Видаляємо дані з локального сховища
  localStorage.removeItem(STORAGE_KEY);
  formData.email = '';
  formData.message = '';

  form.reset();
}
