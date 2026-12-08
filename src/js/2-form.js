const form = document.querySelector('.feedback-form');
const email = document.querySelector('.feedback-form-email');
const message = document.querySelector('.feedback-form-message');


const formState = {
    email: "",
    message: ""
};
const savedState = localStorage.getItem('feedback-form-state');
if (savedState) {
    const parsedState = JSON.parse(savedState);
    formState.email = parsedState.email || '';
    formState.message = parsedState.message || '';

    email.value = formState.email;
    message.value = formState.message;

}

form.addEventListener('input', event => {
    const { name, value } = event.target;
    
    formState[name] = value.trim();
    localStorage.setItem(
        'feedback-form-state',
        JSON.stringify(formState)
    );
});
form.addEventListener('submit', event => {
    event.preventDefault();


    if (!formState.email || !formState.message) {
        alert('Fill please all fields');
        return;
    }
    console.log(formState);
    localStorage.removeItem('feedback-form-state');
    form.reset();
    formState.email = '';
    formState.message = '';
});