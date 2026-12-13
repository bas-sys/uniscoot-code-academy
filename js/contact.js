const form = document.getElementById('contact-form');
const msg = document.getElementById('form-message');
const coursesBox = document.getElementById('selected-courses-box');
const coursesPlaceholder = document.getElementById('selected-courses-placeholder');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');

function loadSelectedCourses() {
  try {
    const stored = localStorage.getItem('selectedCourses');
    if (!stored) return [];

    const courses = JSON.parse(stored);
    if (!Array.isArray(courses) || !courses.every(course =>
      course && typeof course.id === 'string' && typeof course.title === 'string'
    )) {
      throw new TypeError('Saved courses must be an array of courses with string IDs and titles.');
    }
    return courses;
  } catch (error) {
    console.error('Unable to load saved courses.', error);
    return [];
  }
}

const selected = loadSelectedCourses();

if (coursesBox && coursesPlaceholder) {
  if (selected.length > 0) {
    coursesPlaceholder.textContent = 'Courses: ' + selected.map(course => course.title).join(', ');
  } else {
    coursesPlaceholder.textContent = 'No courses selected yet.';
  }
}

function showMessage(text, type) {
  if (!msg) return;
  msg.textContent = text;
  msg.classList.remove('is-hidden', 'is-error', 'is-success');
  msg.classList.add(type === 'success' ? 'is-success' : 'is-error');
}

function clearMessage() {
  if (!msg) return;
  msg.textContent = '';
  msg.classList.add('is-hidden');
  msg.classList.remove('is-error', 'is-success');
}

function getErrEl(input) {
  if (input.nextElementSibling && input.nextElementSibling.classList.contains('field-error')) {
    return input.nextElementSibling;
  }
  const el = document.createElement('small');
  el.className = 'field-error';
  el.setAttribute('role', 'alert');
  input.parentElement.append(el);
  return el;
}

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const data = new FormData(form);
    const name = (data.get('name') || '').trim();
    const email = (data.get('email') || '').trim();
    const gender = (data.get('gender') || '').trim();

    const nameErr = getErrEl(nameInput);
    const emailErr = getErrEl(emailInput);
    nameErr.textContent = '';
    emailErr.textContent = '';
    clearMessage();

    if (selected.length === 0) {
      showMessage('Select at least one course first.', 'error');
      return;
    }

    if (!name) {
      nameErr.textContent = 'You have to type your name.';
      return;
    }

    if (!email || !emailInput.checkValidity()) {
      emailErr.textContent = 'Enter a valid email.';
      return;
    }

    if (!gender) {
      showMessage('Choose your gender.', 'error');
      return;
    }

    showMessage(`Thanks, ${name}! Your form passed validation, but no message was sent because submission is not configured.`, 'success');
    form.reset();
  });
}