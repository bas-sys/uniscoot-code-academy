const search = document.getElementById('course-search-input');
const grid = document.getElementById('courses-grid');
const list = document.getElementById('selected-courses-list');
const badge = document.getElementById('selected-courses-count');
const emptyMessage = document.getElementById('selected-courses-empty');
const itemTemplate = document.getElementById('selected-course-item-template');
const courseCount = document.getElementById('course-count');
const showAllButton = document.getElementById('show-all-courses-button');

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

function saveSelectedCourses() {
  try {
    localStorage.setItem('selectedCourses', JSON.stringify(selected));
  } catch (error) {
    console.error('Unable to save selected courses.', error);
  }
}

let selected = loadSelectedCourses();

function updateCourseCount() {
  if (!courseCount || !grid) return;
  const visibleCount = Array.from(grid.querySelectorAll('[data-course-column]'))
    .filter(column => column.style.display !== 'none').length;
  courseCount.textContent = `${visibleCount} course${visibleCount === 1 ? '' : 's'}`;
}

function render() {
  if (!list || !itemTemplate) return;

  list.innerHTML = '';
  const frag = document.createDocumentFragment();

  selected.forEach(course => {
    const item = itemTemplate.content.firstElementChild.cloneNode(true);
    item.dataset.courseId = course.id;
    item.querySelector('[data-selected-course-title]').textContent = course.title;
    item.querySelector('[data-action="remove-course"]').dataset.courseId = course.id;
    frag.append(item);
  });

  list.append(frag);
  if (emptyMessage) emptyMessage.classList.toggle('is-hidden', selected.length > 0);

  document.querySelectorAll('.course-card').forEach(card => {
    const picked = selected.some(course => course.id === card.dataset.courseId);
    card.classList.toggle('is-selected', picked);
  });

  if (badge) badge.textContent = String(selected.length);
  saveSelectedCourses();
}

if (search) {
  search.addEventListener('input', () => {
    const term = search.value.trim().toLowerCase();
    grid.querySelectorAll('[data-course-column]').forEach(col => {
      const card = col.querySelector('.course-card');
      const title = card.querySelector('.card-title').textContent.toLowerCase();
      const description = card.querySelector('.card-text').textContent.toLowerCase();
      const show = title.includes(term) || description.includes(term);
      col.style.display = show ? '' : 'none';
    });
    updateCourseCount();
  });

  search.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      search.value = '';
      grid.querySelectorAll('[data-course-column]').forEach(column => {
        column.style.display = '';
      });
      updateCourseCount();
    }
  });
}

if (showAllButton && search && grid) {
  showAllButton.addEventListener('click', () => {
    search.value = '';
    grid.querySelectorAll('[data-course-column]').forEach(column => {
      column.style.display = '';
    });
    updateCourseCount();
  });
}

if (grid) {
  grid.addEventListener('click', e => {
    const addButton = e.target.closest('[data-action="add-course"]');
    if (!addButton) return;

    const card = addButton.closest('[data-course-card]');
    if (!card) return;
    const id = addButton.dataset.courseId;
    const title = card.dataset.courseTitle || card.querySelector('.card-title').textContent.trim();

    if (!selected.some(course => course.id === id)) {
      selected.push({ id, title });
      render();
    }
  });
}

if (list) {
  list.addEventListener('click', e => {
    const removeButton = e.target.closest('[data-action="remove-course"]');
    if (removeButton) {
      const id = removeButton.dataset.courseId;
      selected = selected.filter(course => course.id !== id);
      render();
      return;
    }

    const item = e.target.closest('[data-selected-course-item]');
    if (item) item.classList.toggle('is-highlighted');
  });
}

render();
updateCourseCount();