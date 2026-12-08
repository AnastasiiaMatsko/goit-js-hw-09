
const form = document.querySelector('.feedback-form');
const email = form.elements.email;
const message = form.elements.message;

const formData = {
  email: '',
  message: '',
};

const savedState = localStorage.getItem('feedback-form-state');

if (savedState) {
  const parsedState = JSON.parse(savedState);

  formData.email = parsedState.email || '';
  formData.message = parsedState.message || '';
}

email.value = formData.email;
message.value = formData.message;

form.addEventListener('input', event => {
  const { name, value } = event.target;

  if (name !== 'email' && name !== 'message') {
    return;
  }

  formData[name] = value.trim();

  localStorage.setItem(
    'feedback-form-state',
    JSON.stringify(formData)
  );
});

form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formData.email || !formData.message) {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);

  localStorage.removeItem('feedback-form-state');

  form.reset();

  formData.email = '';
  formData.message = '';
});
