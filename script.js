// Utility: smooth scroll for buttons/links with data-scroll-target
function setupSmoothScroll() {
  document.querySelectorAll('[data-scroll-target]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const target = el.getAttribute('data-scroll-target');
      if (!target) return;
      const node = document.querySelector(target);
      if (!node) return;
      e.preventDefault();
      node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const node = document.querySelector(href);
      if (!node) return;
      e.preventDefault();
      node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

// Mobile nav toggle
function setupNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('show');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.addEventListener('click', (e) => {
    if (e.target instanceof HTMLElement && e.target.tagName === 'A') {
      links.classList.remove('show');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Helper: simple seeded "random" from string
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

// Zodiac calculation based on date of birth
function getZodiacSign(dateStr) {
  if (!dateStr) return null;
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return null;
  const month = date.getUTCMonth() + 1; // 1-12
  const day = date.getUTCDate();

  // Simple tropical zodiac date ranges (approximate)
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'Pisces';
  return null;
}

function getZodiacElement(sign) {
  if (!sign) return null;
  const fire = ['Aries', 'Leo', 'Sagittarius'];
  const earth = ['Taurus', 'Virgo', 'Capricorn'];
  const air = ['Gemini', 'Libra', 'Aquarius'];
  const water = ['Cancer', 'Scorpio', 'Pisces'];
  if (fire.includes(sign)) return 'Fire';
  if (earth.includes(sign)) return 'Earth';
  if (air.includes(sign)) return 'Air';
  if (water.includes(sign)) return 'Water';
  return null;
}

const focusLabels = {
  career: 'Career & Purpose',
  health: 'Health & Vitality',
  relationships: 'Relationships & Connection',
  finance: 'Finance & Resources',
  education: 'Education & Learning',
  spiritual: 'Spiritual Growth & Inner Life',
};

// Placeholder, but structured prediction generation
function generatePrediction({ name, dateOfBirth, timeOfBirth, placeOfBirth, focusArea }) {
  const sign = getZodiacSign(dateOfBirth);
  const element = getZodiacElement(sign);
  const focusLabel = focusLabels[focusArea] || 'Life Path';

  const key = `${name}|${dateOfBirth}|${timeOfBirth}|${placeOfBirth}|${focusArea}`;
  const seed = hashString(key);

  const planetaryThemes = [
    'Saturn highlights discipline and long-term commitment, asking you to build slowly and steadily.',
    'Jupiter brings growth and expansion, opening doors where you are willing to take a thoughtful risk.',
    'Venus emphasizes harmony and alignment with what feels genuinely beautiful and nourishing to you.',
    'Mars energizes your ambitions, but reminds you to act with clarity rather than urgency.',
    'Mercury sharpens your thinking, inviting honest conversations and clearer planning.',
    'The Moon heightens your intuition, guiding you through subtle emotional cues.',
  ];

  const guidanceLines = {
    career: [
      'This is a powerful chapter for clarifying what success means to you personally, beyond titles or external approval.',
      'Align daily work with your deeper values; small, consistent steps now ripple into major shifts over the next 6–12 months.',
      'Collaborations that honor your integrity will move you further than solitary effort built on doubt.',
    ],
    health: [
      'Your body is asking for a gentler rhythm—prioritize rest, hydration, and simple routines you can sustain.',
      'Stress regulation is central now; practices like breathwork, stretching, or walks under the sky are especially effective.',
      'Subtle shifts in nutrition and sleep will have outsized impact on your energy and resilience.',
    ],
    relationships: [
      'Old relational patterns may resurface so they can be seen with more compassion and released.',
      'Honest dialogue—spoken from the heart rather than defense—recalibrates your connections.',
      'You are learning to balance your needs with those of others without abandoning yourself.',
    ],
    finance: [
      'This is a key time to ground your resources with clearer structure—budgets, savings, and mindful investments.',
      'Opportunities to increase income appear as you value your time, skills, and boundaries more intentionally.',
      'Slow, sustainable choices now offer more stability than sudden, high-risk moves.',
    ],
    education: [
      'Curiosity is your compass; follow topics that keep you awake with interest rather than obligation.',
      'Mentors, courses, or books appear at the right moment if you commit to being a dedicated learner.',
      'Your mind is ready to integrate complex ideas—take notes, reflect often, and allow your perspective to evolve.',
    ],
    spiritual: [
      'You are being gently called inward to reconnect with your intuition and inner quiet.',
      'Synchronicities and symbolic dreams may increase—treat them as invitations to deeper self-inquiry.',
      'Regular ritual, even simple ones, can anchor a sense of meaning and trust in your path.',
    ],
  };

  const generalClosers = [
    'Trust that what is leaving your life is making room for a more authentic alignment.',
    'Move at the speed of clarity, not the speed of pressure.',
    'Each small, conscious choice you make now becomes a constellation of support for your future self.',
    'The more you honor your boundaries, the more life meets you with opportunities that truly fit.',
  ];

  const themesIndex = seed % planetaryThemes.length;
  const guidanceArr = guidanceLines[focusArea] || guidanceLines.career;
  const guidanceIndex = seed % guidanceArr.length;
  const closerIndex = seed % generalClosers.length;

  const introParts = [];
  if (name) introParts.push(name.trim().split(' ')[0]);
  if (sign) introParts.push(`your path is colored strongly by ${sign} energy`);
  const intro =
    introParts.length > 0
      ? `${introParts.join(', ')} — the current sky highlights your ${focusLabel.toLowerCase()}.`
      : `The current sky highlights your ${focusLabel.toLowerCase()}.`;

  const influencePieces = [];
  if (sign && element) {
    influencePieces.push(
      `${sign} as a ${element.toLowerCase()} sign amplifies your natural way of responding to this area of life.`
    );
  }
  influencePieces.push(planetaryThemes[themesIndex]);

  const main = `${influencePieces.join(' ')} ${guidanceArr[guidanceIndex]}`;

  const footer = generalClosers[closerIndex];

  return {
    sign,
    element,
    intro,
    main,
    footer,
  };
}

function validateRequiredField(field, errorEl, message) {
  if (!field) return false;
  const value = field.value ? field.value.trim() : '';
  if (!value) {
    if (errorEl) errorEl.textContent = message;
    field.closest('.field')?.classList.add('invalid');
    return false;
  }
  field.closest('.field')?.classList.remove('invalid');
  if (errorEl) errorEl.textContent = '';
  return true;
}

function validateEmailField(field, errorEl, message) {
  if (!field) return false;
  const value = field.value.trim();
  const basicEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!value) {
    if (errorEl) errorEl.textContent = message;
    field.closest('.field')?.classList.add('invalid');
    return false;
  }
  if (!basicEmail.test(value)) {
    if (errorEl) errorEl.textContent = 'Please enter a valid email address.';
    field.closest('.field')?.classList.add('invalid');
    return false;
  }
  field.closest('.field')?.classList.remove('invalid');
  if (errorEl) errorEl.textContent = '';
  return true;
}

function setupAstroForm() {
  const form = document.getElementById('astro-form');
  if (!form) return;

  const predictionPlaceholder = document.querySelector('.prediction-placeholder');
  const predictionCard = document.querySelector('.prediction-card');
  const introEl = document.getElementById('prediction-intro');
  const mainEl = document.getElementById('prediction-main');
  const footerEl = document.getElementById('prediction-footer');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = form.elements.namedItem('fullName');
    const dateOfBirth = form.elements.namedItem('dateOfBirth');
    const timeOfBirth = form.elements.namedItem('timeOfBirth');
    const placeOfBirth = form.elements.namedItem('placeOfBirth');
    const focusArea = form.elements.namedItem('focusArea');

    const genderInputs = form.querySelectorAll('input[name="gender"]');
    const genderError = document.querySelector('[data-error-for="gender"]');

    const validName = validateRequiredField(
      fullName,
      document.querySelector('[data-error-for="fullName"]'),
      'Please enter your full name.'
    );
    const validDob = validateRequiredField(
      dateOfBirth,
      document.querySelector('[data-error-for="dateOfBirth"]'),
      'Please select your date of birth.'
    );
    const validTime = validateRequiredField(
      timeOfBirth,
      document.querySelector('[data-error-for="timeOfBirth"]'),
      'Please select your time of birth.'
    );
    const validPlace = validateRequiredField(
      placeOfBirth,
      document.querySelector('[data-error-for="placeOfBirth"]'),
      'Please enter your place of birth.'
    );
    const validFocus = validateRequiredField(
      focusArea,
      document.querySelector('[data-error-for="focusArea"]'),
      'Please choose an area of focus.'
    );

    let genderSelected = false;
    genderInputs.forEach((input) => {
      if (input instanceof HTMLInputElement && input.checked) {
        genderSelected = true;
      }
    });
    if (!genderSelected) {
      if (genderError) genderError.textContent = 'Please select a gender option.';
      const fs = form.querySelector('fieldset.field-inline');
      fs?.classList.add('invalid');
    } else {
      if (genderError) genderError.textContent = '';
      const fs = form.querySelector('fieldset.field-inline');
      fs?.classList.remove('invalid');
    }

    if (!(validName && validDob && validTime && validPlace && validFocus && genderSelected)) {
      return;
    }

    const focusValue = focusArea && focusArea.value ? focusArea.value : 'career';
    const values = {
      name: fullName.value,
      dateOfBirth: dateOfBirth.value,
      timeOfBirth: timeOfBirth.value,
      placeOfBirth: placeOfBirth.value,
      focusArea: focusValue,
    };

    const prediction = generatePrediction(values);
    if (!prediction) return;

    if (predictionPlaceholder) {
      predictionPlaceholder.hidden = true;
    }
    if (predictionCard instanceof HTMLElement) {
      predictionCard.hidden = false;
      predictionCard.style.opacity = '0';
      predictionCard.style.transform = 'translateY(6px)';
      requestAnimationFrame(() => {
        predictionCard.style.transition = 'opacity 260ms ease-out, transform 260ms ease-out';
        predictionCard.style.opacity = '1';
        predictionCard.style.transform = 'translateY(0)';
      });
    }

    const pieces = [];
    if (prediction.sign) pieces.push(`Zodiac influence: ${prediction.sign}.`);
    if (prediction.element) pieces.push(`Element: ${prediction.element}.`);
    introEl.textContent = `${prediction.intro} ${pieces.join(' ')}`.trim();
    mainEl.textContent = prediction.main;
    footerEl.textContent = prediction.footer;
  });
}

function setupContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-status');
  if (!form || !statusEl) return;

  const modal = document.getElementById('webhook-response-modal');
  const modalBody = document.getElementById('webhook-response-body');

  function showWebhookResponseModal(text) {
    if (!modal || !modalBody) return;
    modalBody.textContent = text;
    modal.hidden = false;

    const firstFocusable = modal.querySelector('button, [data-close-modal]');
    if (firstFocusable instanceof HTMLElement) {
      firstFocusable.focus();
    }
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.dataset.closeModal !== undefined) {
        modal.hidden = true;
      }
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameField = form.elements.namedItem('contactName');
    const emailField = form.elements.namedItem('contactEmail');
    const messageField = form.elements.namedItem('contactMessage');

    const nameValid = validateRequiredField(
      nameField,
      document.querySelector('[data-error-for="contactName"]'),
      'Please enter your name.'
    );
    const emailValid = validateEmailField(
      emailField,
      document.querySelector('[data-error-for="contactEmail"]'),
      'Please enter your email address.'
    );
    const messageValid = validateRequiredField(
      messageField,
      document.querySelector('[data-error-for="contactMessage"]'),
      'Please enter a message.'
    );

    if (!(nameValid && emailValid && messageValid)) {
      statusEl.textContent = 'Please correct the highlighted fields before sending.';
      statusEl.style.color = '#f97373';
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn && submitBtn.textContent ? submitBtn.textContent : '';

    if (submitBtn instanceof HTMLButtonElement) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    statusEl.textContent = 'Sending your message...';
    statusEl.style.color = '#a5b4fc';

    try {
      const payload = {
        name: nameField.value.trim(),
        email: emailField.value.trim(),
        message: messageField.value.trim(),
      };

      const response = await fetch(
        'https://abhishek1269.app.n8n.cloud/webhook-test/f04b320b-bc48-435b-b074-cd7c80a063cd',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      let bodyText = '';
      try {
        const data = await response.json();
        bodyText = JSON.stringify(data, null, 2);
      } catch {
        bodyText = await response.text();
      }

      statusEl.textContent = 'Thank you for reaching out. Your message has been sent successfully.';
      statusEl.style.color = '#a5b4fc';
      if (bodyText) {
        showWebhookResponseModal(bodyText);
      }
      form.reset();
    } catch (err) {
      console.error(err);
      statusEl.textContent = 'Something went wrong while sending your message. Please try again in a moment.';
      statusEl.style.color = '#f97373';
    } finally {
      if (submitBtn instanceof HTMLButtonElement) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText || 'Send Message';
      }
    }
  });
}

function setCurrentYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setupSmoothScroll();
  setupNavToggle();
  setupAstroForm();
  setupContactForm();
  setCurrentYear();
});

