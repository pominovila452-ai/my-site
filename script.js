const moreButton = document.querySelector('#showMore');
const moreText = document.querySelector('#moreText');

if (moreButton && moreText) {
  moreButton.addEventListener('click', () => {
    const isHidden = moreText.classList.toggle('d-none');
    moreButton.textContent = isHidden ? 'Подробнее' : 'Скрыть';
    moreButton.setAttribute('aria-expanded', String(!isHidden));
  });
}

const themeButton = document.querySelector('#themeToggle');

if (themeButton) {
  const savedTheme = localStorage.getItem('site-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark-theme');
  themeButton.setAttribute('aria-pressed', String(document.body.classList.contains('dark-theme')));
  themeButton.textContent = document.body.classList.contains('dark-theme') ? 'Светлая тема' : 'Тёмная тема';

  themeButton.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-theme');
    themeButton.setAttribute('aria-pressed', String(isDark));
    themeButton.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
    localStorage.setItem('site-theme', isDark ? 'dark' : 'light');
  });
}

const projectsContainer = document.querySelector('#projects');
const projectsMessage = document.querySelector('#projectsMessage');

if (projectsContainer) {
  fetch('./data/projects.json')
    .then((response) => {
      if (!response.ok) throw new Error('Не удалось загрузить список проектов.');
      return response.json();
    })
    .then((projects) => {
      if (!Array.isArray(projects)) throw new Error('Файл с проектами имеет неверный формат.');

      projectsContainer.replaceChildren();
      projects.forEach((project) => {
        const column = document.createElement('div');
        column.className = 'col-md-6 col-lg-4';

        const card = document.createElement('article');
        card.className = 'card project-card h-100 p-4';

        const title = document.createElement('h3');
        title.className = 'h5';
        title.textContent = project.title;

        const description = document.createElement('p');
        description.className = 'mb-3';
        description.textContent = project.description;

        const technology = document.createElement('p');
        technology.className = 'project-technology mb-0';
        technology.textContent = project.technology;

        card.append(title, description, technology);
        column.append(card);
        projectsContainer.append(column);
      });
      if (projectsMessage) projectsMessage.textContent = `${projects.length} проекта загружено из JSON.`;
    })
    .catch(() => {
      projectsContainer.replaceChildren();
      const error = document.createElement('p');
      error.className = 'text-danger';
      error.textContent = 'Не удалось загрузить проекты. Попробуйте обновить страницу.';
      projectsContainer.append(error);
    });
}

const contactForm = document.querySelector('#contactForm');

if (contactForm) {
  const formMessage = document.querySelector('#formMessage');
  const nameInput = document.querySelector('#name');
  const emailInput = document.querySelector('#email');
  const commentInput = document.querySelector('#comment');

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    [nameInput, emailInput, commentInput].forEach((input) => {
      input.value = input.value.trim();
      input.classList.toggle('is-invalid', !input.checkValidity());
    });

    if (!contactForm.checkValidity()) {
      contactForm.classList.add('was-validated');
      formMessage.textContent = 'Проверьте поля, отмеченные красным.';
      formMessage.className = 'mt-3 mb-0 text-danger';
      return;
    }

    formMessage.textContent = `Спасибо, ${nameInput.value}! Форма заполнена корректно. В учебной версии сообщение не отправляется.`;
    formMessage.className = 'mt-3 mb-0 text-success';
    contactForm.reset();
    contactForm.classList.remove('was-validated');
    [nameInput, emailInput, commentInput].forEach((input) => input.classList.remove('is-invalid'));
  });

  contactForm.addEventListener('input', (event) => {
    if (event.target.matches('input, textarea')) {
      event.target.classList.toggle('is-invalid', !event.target.checkValidity());
    }
    formMessage.textContent = '';
  });
}
