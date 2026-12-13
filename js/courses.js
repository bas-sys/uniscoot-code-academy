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
    const data = JSON.parse(localStorage.getItem('selectedCourses'));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveSelectedCourses() {
  localStorage.setItem('selectedCourses', JSON.stringify(selected));
}

let selected = loadSelectedCourses();

function updateCourseCount() {
  if (!courseCount || !grid) return;
  const visibleCount = Array.from(grid.querySelectorAll('[data-course-column]'))
    .filter(col => col.style.display !== 'none').length;
  courseCount.textContent = `${visibleCount} course${visibleCount === 1 ? '' : 's'}`;
}

function render() {
  if (!list || !itemTemplate) return;

  list.innerHTML = '';

  selected.forEach(course => {
    const item = itemTemplate.content.firstElementChild.cloneNode(true);
    item.dataset.courseId = course.id;
    item.querySelector('[data-selected-course-title]').textContent = course.title;
    item.querySelector('[data-action="remove-course"]').dataset.courseId = course.id;
    list.append(item);
  });

  if (emptyMessage) {
    emptyMessage.classList.toggle('is-hidden', selected.length > 0);
  }

  document.querySelectorAll('.course-card').forEach(card => {
    const picked = selected.some(course => course.id === card.dataset.courseId);
    card.classList.toggle('is-selected', picked);
  });

  if (badge) badge.textContent = String(selected.length);
  saveSelectedCourses();
}

function showAllCourses() {
  if (search) search.value = '';
  grid.querySelectorAll('[data-course-column]').forEach(col => {
    col.style.display = '';
  });
  updateCourseCount();
}

if (search && grid) {
  search.addEventListener('input', () => {
    const term = search.value.trim().toLowerCase();
    grid.querySelectorAll('[data-course-column]').forEach(col => {
      const title = col.querySelector('.card-title').textContent.toLowerCase();
      const text = col.querySelector('.card-text').textContent.toLowerCase();
      const show = title.includes(term) || text.includes(term);
      col.style.display = show ? '' : 'none';
    });
    updateCourseCount();
  });

  search.addEventListener('keydown', e => {
    if (e.key === 'Escape') showAllCourses();
  });
}

if (showAllButton && grid) {
  showAllButton.addEventListener('click', showAllCourses);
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