document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('.current-year').forEach((year) => {
    year.textContent = new Date().getFullYear();
  });

  const filterForm = document.querySelector('#car-filters');
  const carList = document.querySelector('#car-list');

  if (filterForm && carList) {
    const cars = Array.from(carList.querySelectorAll('.car-card'));
    const resultCount = document.querySelector('#result-count');
    const emptyState = document.querySelector('#empty-state');

    const filterCars = () => {
      const searchValue = filterForm.elements.search.value.trim().toLowerCase();
      const brandValue = filterForm.elements.brand.value;
      const fuelValue = filterForm.elements.fuel.value;
      const priceValue = Number(filterForm.elements.price.value) || Infinity;
      let visibleCars = 0;

      cars.forEach((car) => {
        const matchesSearch = car.dataset.name.toLowerCase().includes(searchValue);
        const matchesBrand = !brandValue || car.dataset.brand === brandValue;
        const matchesFuel = !fuelValue || car.dataset.fuel === fuelValue;
        const matchesPrice = Number(car.dataset.price) <= priceValue;
        const isVisible = matchesSearch && matchesBrand && matchesFuel && matchesPrice;

        car.hidden = !isVisible;
        if (isVisible) visibleCars += 1;
      });

      resultCount.textContent = `${visibleCars} ${visibleCars === 1 ? 'veture' : 'vetura'}`;
      emptyState.hidden = visibleCars !== 0;
    };

    filterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      filterCars();
    });

    filterForm.addEventListener('input', filterCars);
    filterForm.addEventListener('change', filterCars);
    filterForm.addEventListener('reset', () => {
      window.setTimeout(filterCars, 0);
    });
  }

  const loginForm = document.querySelector('#login-form');

  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const message = document.querySelector('#login-message');
      message.classList.remove('error');
      message.textContent = 'Formulari u plotesua me sukses.';
    });
  }

  const registerForm = document.querySelector('#register-form');

  if (registerForm) {
    registerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const password = registerForm.elements.password.value;
      const confirmPassword = registerForm.elements.confirmPassword.value;
      const message = document.querySelector('#register-message');

      if (password !== confirmPassword) {
        message.textContent = 'Fjalekalimet nuk perputhen.';
        message.classList.add('error');
        registerForm.elements.confirmPassword.focus();
        return;
      }

      message.classList.remove('error');
      message.textContent = 'Regjistrimi u plotesua me sukses.';
    });
  }
});