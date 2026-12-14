/* PetCare MVP 1.0 - proyecto académico. No conecta con clínicas ni procesa datos reales. */
'use strict';

(() => {
  const PETS_KEY = 'petcare_mvp_pets_v1';
  const BOOKINGS_KEY = 'petcare_mvp_bookings_v1';
  const DEMO_PETS = [
    { id:'demo-luna', name:'Luna', species:'Perro', age:5 },
    { id:'demo-max', name:'Max', species:'Gato', age:3 }
  ];
  const $ = (selector) => document.querySelector(selector);

  const petList = $('#pet-list');
  const bookingList = $('#booking-list');
  const petForm = $('#pet-form');
  const bookingForm = $('#booking-form');
  const petSelect = $('#booking-pet');
  const serviceSelect = $('#booking-service');
  const dateInput = $('#booking-date');
  const timeSelect = $('#booking-time');
  const centerSelect = $('#booking-center');
  const petFeedback = $('#pet-feedback');
  const bookingFeedback = $('#booking-feedback');
  const confirmationSection = $('#confirmacion');

  /** Local storage must work for the user to count a reservation as saved. */
  function readData(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return structuredClone(fallback);
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : structuredClone(fallback);
    } catch (_error) { return structuredClone(fallback); }
  }
  function persist(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (_error) { return false; }
  }
  let pets = readData(PETS_KEY, DEMO_PETS);
  let bookings = readData(BOOKINGS_KEY, []);

  function newId() {
    return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
  function safeText(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  }
  function localISODate(date = new Date()) {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0,10);
  }
  function formatDate(dateString) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateString))) return 'Fecha desconocida';
    const [year,month,day] = dateString.split('-').map(Number);
    return new Intl.DateTimeFormat('es-CO', {day:'numeric',month:'long',year:'numeric'}).format(new Date(year,month-1,day));
  }
  function formatTime(timeString) {
    if (!/^\d\d:\d\d$/.test(String(timeString))) return String(timeString ?? '');
    const [hours,minutes] = timeString.split(':').map(Number);
    const hours12 = hours % 12 || 12;
    return `${hours12}:${String(minutes).padStart(2,'0')} ${hours < 12 ? 'a. m.' : 'p. m.'}`;
  }
  function feedback(element, message, type) {
    element.textContent = message;
    element.classList.remove('error', 'success');
    if (type) element.classList.add(type);
  }
  function isPast(date, time) {
    const [year,month,day] = date.split('-').map(Number);
    const [hours,minutes] = time.split(':').map(Number);
    return new Date(year,month-1,day,hours,minutes).getTime() <= Date.now();
  }
  function petName(petId) {
    const pet = pets.find((entry) => entry.id === petId);
    return pet ? pet.name : 'Mascota no disponible';
  }
  function renderPets() {
    const emojiFor = {Perro:'🐶',Gato:'🐱',Conejo:'🐰',Otro:'🐾'};
    if (!pets.length) petList.innerHTML = '<div class="empty-state">Todavía no hay mascotas. Registra la primera para poder reservar.</div>';
    else petList.innerHTML = pets.map((pet) => `
      <article class="card">
        <div class="pet-avatar" aria-hidden="true">${emojiFor[pet.species] || '🐾'}</div>
        <h3>${safeText(pet.name)}</h3>
        <p>${safeText(pet.species)} · ${pet.age === null || pet.age === '' || pet.age === undefined ? 'Edad no registrada' : `${safeText(pet.age)} año(s)`}</p>
        <span class="status">Registrada</span>
      </article>`).join('');
    const selection = petSelect.value;
    petSelect.innerHTML = '<option value="">Selecciona una mascota</option>' + pets.map((pet) => `<option value="${safeText(pet.id)}">${safeText(pet.name)} · ${safeText(pet.species)}</option>`).join('');
    if (pets.some(pet => pet.id === selection)) petSelect.value = selection;
    $('#total-pets').textContent = String(pets.length);
  }
  function renderBookings() {
    const active = bookings.filter((booking) => booking.status === 'Activa');
    $('#total-bookings').textContent = String(active.length);
    if (!bookings.length) {
      bookingList.innerHTML = '<div class="empty-state"><strong>No tienes reservas registradas.</strong><br>Cuando guardes una solicitud, aparecerá aquí incluso después de recargar la página.</div>';
      return;
    }
    const ordered = [...bookings].sort((a,b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
    bookingList.innerHTML = ordered.map((booking) => `
      <article class="booking-item" data-booking="${safeText(booking.id)}">
        <div>
          <span class="status ${booking.status === 'Cancelada' ? 'pending' : ''}">${safeText(booking.status)}</span>
          <h3 style="margin-top:12px">${safeText(booking.service)} · ${safeText(booking.petName)}</h3>
          <div class="booking-meta">📅 ${safeText(formatDate(booking.date))} · ${safeText(formatTime(booking.time))}</div>
          <div class="booking-meta">📍 ${safeText(booking.center)}</div>
          <div class="helper">Solicitud de demostración · Sin confirmación con clínica</div>
        </div>
        ${booking.status === 'Activa' ? `<button type="button" class="btn btn-outline-danger" data-cancel="${safeText(booking.id)}" aria-label="Cancelar reserva de ${safeText(booking.petName)} del ${safeText(formatDate(booking.date))}">Cancelar cita</button>` : ''}
      </article>`).join('');
  }

  petForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = $('#pet-name').value.trim().replace(/\s+/g,' ');
    const species = $('#pet-species').value;
    const ageRaw = $('#pet-age').value;
    const age = ageRaw === '' ? null : Number(ageRaw);
    if (!name || name.length > 40 || !['Perro','Gato','Conejo','Otro'].includes(species) ||
        (age !== null && (!Number.isInteger(age) || age < 0 || age > 40))) {
      feedback(petFeedback,'Revisa nombre, especie y edad de la mascota.','error');
      return;
    }
    if (pets.length >= 30) {
      feedback(petFeedback,'Límite de 30 mascotas en esta demostración.','error');
      return;
    }
    const candidate = [...pets, {id:newId(),name,species,age}];
    if (!persist(PETS_KEY,candidate)) {
      feedback(petFeedback,'No se pudo guardar. Revisa que el navegador permita almacenamiento local.','error');
      return;
    }
    pets = candidate;
    petForm.reset();
    renderPets();
    feedback(petFeedback,`Mascota ${name} guardada correctamente en este navegador.`, 'success');
  });

  function showConfirmation(booking) {
    $('#confirmation-details').innerHTML = `
      <div><dt>Mascota</dt><dd>${safeText(booking.petName)}</dd></div>
      <div><dt>Servicio</dt><dd>${safeText(booking.service)}</dd></div>
      <div><dt>Fecha</dt><dd>${safeText(formatDate(booking.date))}</dd></div>
      <div><dt>Hora</dt><dd>${safeText(formatTime(booking.time))}</dd></div>
      <div><dt>Centro ilustrativo</dt><dd>${safeText(booking.center)}</dd></div>
      <div><dt>Estado</dt><dd>Solicitud registrada</dd></div>`;
    confirmationSection.hidden = false;
    window.location.hash = '#confirmacion';
  }

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const pet = pets.find((p) => p.id === petSelect.value);
    const service = serviceSelect.value;
    const date = dateInput.value;
    const time = timeSelect.value;
    const center = centerSelect.value;
    if (!pet || !['Consulta veterinaria','Vacunación','Baño y peluquería','Desparasitación','Corte de uñas'].includes(service) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time) ||
        !['Centro de demostración Norte','Centro de demostración Centro'].includes(center)) {
      feedback(bookingFeedback,'Completa todos los campos obligatorios.','error');
      return;
    }
    if (isPast(date,time)) {
      feedback(bookingFeedback,'Selecciona una fecha y hora futuras.','error');
      return;
    }
    if (bookings.some((entry) => entry.status === 'Activa' && entry.petId === pet.id && entry.date === date && entry.time === time)) {
      feedback(bookingFeedback,'Esta mascota ya tiene una cita registrada en la fecha y hora seleccionadas.','error');
      return;
    }
    if (bookings.length >= 100) {
      feedback(bookingFeedback,'Se alcanzó el límite de 100 registros de demostración.','error');
      return;
    }
    const booking = {
      id:newId(), petId:pet.id, petName:pet.name, service, date, time, center,
      status:'Activa',createdAt:new Date().toISOString()
    };
    const candidate = [...bookings,booking];
    if (!persist(BOOKINGS_KEY,candidate)) {
      feedback(bookingFeedback,'No fue posible guardar la reserva. Habilita el almacenamiento del navegador.','error');
      return;
    }
    bookings = candidate;
    renderBookings();
    feedback(bookingFeedback,'Solicitud guardada en el navegador.','success');
    bookingForm.reset();
    showConfirmation(booking);
  });

  bookingList.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-cancel]');
    if (!button) return;
    const id = button.dataset.cancel;
    const index = bookings.findIndex((booking) => booking.id === id && booking.status === 'Activa');
    if (index < 0) return;
    if (!window.confirm('¿Cancelar esta solicitud de cita?')) return;
    const updated = bookings.map((booking, i) => i === index ? {...booking,status:'Cancelada'} : booking);
    if (!persist(BOOKINGS_KEY,updated)) {
      window.alert('No se pudo guardar la cancelación.');
      return;
    }
    bookings = updated;
    renderBookings();
  });

  document.querySelectorAll('button[data-service]').forEach((button) => {
    button.addEventListener('click', () => {
      serviceSelect.value = button.dataset.service;
      window.location.hash = '#citas';
      serviceSelect.focus({preventScroll:true});
    });
  });

  const today = localISODate();
  dateInput.min = today;
  dateInput.value = today;
  dateInput.addEventListener('focus', () => {dateInput.min = localISODate();});
  renderPets();
  renderBookings();
})();
// Control de accesibilidad visual
const accessibilityToggle =
    document.getElementById('accessibility-toggle');

if (accessibilityToggle) {
    accessibilityToggle.addEventListener('click', () => {
        const active = document.documentElement
            .classList.toggle('large-text');

        accessibilityToggle.textContent = active ? 'A−' : 'A+';

        accessibilityToggle.setAttribute(
            'aria-pressed', String(active)
        );

        accessibilityToggle.setAttribute(
            'aria-label',
            active ? 'Restaurar tamaño del texto'
                   : 'Aumentar tamaño del texto'
        );
    });
}
