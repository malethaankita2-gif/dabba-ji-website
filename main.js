/**
 * Dabba Ji – Homemade Food Delivery
 * Interactive UI, AI Meal Matcher Preview & Google Forms Integration
 */

/* ==========================================================================
   GOOGLE FORMS CONFIGURATION
   To connect the Enquiry & Feedback form directly to your Google Form:
   1. Open your Google Form -> "Get pre-filled link" -> fill dummy data -> Get link.
   2. Copy the form ID from the URL and use:
      https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse
   3. Replace each "entry.XXXXXXXXX" below with the matching entry ID from the link.
   4. Set enabled: true
   ========================================================================== */
const GOOGLE_FORM_CONFIG = {
  enabled: false,
  formActionUrl: 'https://docs.google.com/forms/d/e/YOUR_GOOGLE_FORM_ID/formResponse',
  entryIds: {
    customerName: 'entry.100000001',
    phoneNumber: 'entry.100000002',
    emailAddress: 'entry.100000003',
    preferredPlan: 'entry.100000004',
    foodPreferences: 'entry.100000005',
    deliveryLocation: 'entry.100000006',
    customerRating: 'entry.100000007',
    suggestions: 'entry.100000008',
  },
};

/* ==========================================================================
   AI Meal Matcher Preview Data (Illustrative)
   ========================================================================== */
const AI_RECOMMENDATIONS = {
  'student-comfort': {
    plan: 'Monthly Tiffin Subscription',
    menu: '4 Soft Ghee Phulkas + Yellow Dal Tadka + Aloo Matar Sabzi + Steamed Rice + Kachumber Salad',
    note: 'AI Insight: Balanced comfort meal timed around college lecture & hostel schedules.',
  },
  'student-healthy': {
    plan: 'Healthy Meal Options',
    menu: '3 Multigrain Rotis + Green Moong Dal + Lightly Sautéed Seasonal Veg + Sprout Salad + Chaas',
    note: 'AI Insight: Low-oil afternoon energy without post-lunch sluggishness during study sessions.',
  },
  'student-protein': {
    plan: 'Customised Meal Plans',
    menu: '4 Whole-Wheat Rotis + Homestyle Rajma / Chana Masala + Paneer Bhurji + Curd',
    note: 'AI Insight: Extra plant & dairy protein to support active campus and sports routines.',
  },
  'hostel-comfort': {
    plan: 'Monthly Tiffin Subscription',
    menu: '4 Tawa Rotis + Dal Makhani (Light) + Jeera Aloo + Jeera Rice + Homemade Pickle',
    note: 'AI Insight: Familiar home flavours with flexible weekend pause when travelling back home.',
  },
  'hostel-healthy': {
    plan: 'Healthy Meal Options',
    menu: '2 Multigrain Rotis + Lauki / Bhindi Sabzi + Masoor Dal + Brown/Jeera Rice + Cucumber Salad',
    note: 'AI Insight: Digestion-friendly homestyle nutrition to counter heavy hostel canteen snacks.',
  },
  'hostel-protein': {
    plan: 'Customised Meal Plans',
    menu: '3 Phulkas + Palak Paneer + Sprouted Moong Chaat + Thick Dal + Fresh Buttermilk',
    note: 'AI Insight: Nutrient-dense hostel dinner with custom roti count and zero excess oil.',
  },
  'professional-comfort': {
    plan: 'Daily Homemade Tiffin',
    menu: '4 Soft Phulkas + Toor Dal Fry + Bhindi Do Pyaza + Basmati Rice + Boondi Raita',
    note: 'AI Insight: Punctual desk-friendly tiffin that feels like a peaceful home lunch break.',
  },
  'professional-healthy': {
    plan: 'Healthy Meal Options',
    menu: '2 Multigrain Phulkas + Moong Dal Tadka + Mixed Greens Sabzi + Quinoa/Jeera Rice + Chaas',
    note: 'AI Insight: Calorie-conscious, clean eating tailored for long office hours in Solan.',
  },
  'professional-protein': {
    plan: 'Special Indian Thali',
    menu: 'Matar Paneer + Double Dal Tadka + 3 Butter Rotis + Veg Pulao + Raita + Sweet Treat',
    note: 'AI Insight: Wholesome celebratory mid-week or weekend meal when you want something special.',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initScrollSpy();
  initRevealAnimations();
  initAIMealMatcher();
  initPlanEnquiryButtons();
  initStarRatingHint();
  initEnquiryForm();
  initContactForm();
  initSocialPlaceholders();
  setFooterYear();
});

/* Sticky header elevation on scroll */
function initStickyHeader() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 18);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* Mobile drawer toggle */
function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  const closeDrawer = () => {
    drawer.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    drawer.hidden = isExpanded;
    toggle.setAttribute('aria-expanded', String(!isExpanded));
  });

  drawer.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) closeDrawer();
  });
}

/* Highlight active nav link based on visible section */
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* Subtle intersection reveal animations */
function initRevealAnimations() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

/* Interactive AI Meal Matcher Preview */
function initAIMealMatcher() {
  const profileButtons = document.querySelectorAll('[data-profile]');
  const goalButtons = document.querySelectorAll('[data-goal]');
  const titleEl = document.getElementById('aiPlanTitle');
  const menuEl = document.getElementById('aiPlanMenu');
  const noteEl = document.getElementById('aiPlanNote');
  const enquireBtn = document.getElementById('aiEnquireBtn');

  if (!profileButtons.length || !goalButtons.length || !titleEl) return;

  let selectedProfile = 'student';
  let selectedGoal = 'comfort';

  const updateRecommendation = () => {
    const key = `${selectedProfile}-${selectedGoal}`;
    const rec = AI_RECOMMENDATIONS[key] || AI_RECOMMENDATIONS['student-comfort'];
    titleEl.textContent = rec.plan;
    menuEl.textContent = rec.menu;
    noteEl.textContent = rec.note;
    if (enquireBtn) {
      enquireBtn.dataset.plan = rec.plan;
    }
  };

  profileButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      profileButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedProfile = btn.dataset.profile;
      updateRecommendation();
    });
  });

  goalButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      goalButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedGoal = btn.dataset.goal;
      updateRecommendation();
    });
  });

  if (enquireBtn) {
    enquireBtn.addEventListener('click', () => {
      prefillPlanAndScroll(enquireBtn.dataset.plan || titleEl.textContent);
    });
  }
}

/* Meal Card "Enquire Now" buttons */
function initPlanEnquiryButtons() {
  document.querySelectorAll('.enquire-plan-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      prefillPlanAndScroll(btn.dataset.plan);
    });
  });
}

function prefillPlanAndScroll(planName) {
  const select = document.getElementById('preferredPlan');
  const enquirySection = document.getElementById('enquiry');
  const confirmation = document.getElementById('enquiryConfirmation');
  const form = document.getElementById('enquiryForm');

  if (form && confirmation && !confirmation.hidden) {
    confirmation.hidden = true;
    form.hidden = false;
  }

  if (select && planName) {
    const matchingOption = Array.from(select.options).find((opt) => opt.value === planName);
    if (matchingOption) {
      select.value = planName;
    }
  }

  if (enquirySection) {
    enquirySection.scrollIntoView({ behavior: 'smooth' });
    showToast(`Selected "${planName}" in the enquiry form below.`);
    setTimeout(() => {
      const nameInput = document.getElementById('customerName');
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 550);
  }
}

/* Star Rating Live Feedback Label */
function initStarRatingHint() {
  const hint = document.getElementById('ratingHint');
  const labels = {
    '5': '5/5 — Excited for Dabba Ji in Solan!',
    '4': '4/5 — Really like the concept',
    '3': '3/5 — Good, with a few suggestions',
    '2': '2/5 — Needs improvement',
    '1': '1/5 — Sharing critical feedback',
  };

  document.querySelectorAll('input[name="customerRating"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      if (hint) hint.textContent = labels[radio.value] || 'Rating selected';
    });
  });
}

/* Customer Enquiry & Feedback Form Submission (Google Forms Ready) */
function initEnquiryForm() {
  const form = document.getElementById('enquiryForm');
  const errorBox = document.getElementById('enquiryError');
  const confirmation = document.getElementById('enquiryConfirmation');
  const summaryEl = document.getElementById('confirmationSummary');
  const statusNoteEl = document.getElementById('googleFormStatusNote');
  const resetBtn = document.getElementById('resetEnquiryBtn');
  const submitBtn = document.getElementById('enquirySubmitBtn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorBox.hidden = true;

    const data = {
      customerName: form.customerName.value.trim(),
      phoneNumber: form.phoneNumber.value.trim(),
      emailAddress: form.emailAddress.value.trim(),
      preferredPlan: form.preferredPlan.value,
      foodPreferences: form.foodPreferences.value,
      deliveryLocation: form.deliveryLocation.value.trim(),
      customerRating: form.customerRating.value,
      suggestions: form.suggestions.value.trim(),
    };

    const validationError = validateEnquiry(data);
    if (validationError) {
      errorBox.textContent = validationError;
      errorBox.hidden = false;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    let submittedToGoogleForms = false;
    if (
      GOOGLE_FORM_CONFIG.enabled &&
      GOOGLE_FORM_CONFIG.formActionUrl &&
      !GOOGLE_FORM_CONFIG.formActionUrl.includes('YOUR_GOOGLE_FORM_ID')
    ) {
      submittedToGoogleForms = await submitToGoogleForm(data);
    }

    form.hidden = true;
    confirmation.hidden = false;
    summaryEl.textContent = `Thank you, ${data.customerName}! We noted your interest in "${data.preferredPlan}" (${data.foodPreferences}) for ${data.deliveryLocation} and your ${data.customerRating}/5 rating.`;

    if (submittedToGoogleForms) {
      statusNoteEl.textContent =
        'Your response has been sent to our Google Forms feedback sheet. Note: Live orders begin only after official launch in Solan.';
    } else {
      statusNoteEl.textContent =
        'Pre-launch preview recorded locally. Once connected with your Google Form ID in scripts/main.js, responses sync directly to Google Forms. Live orders are not active yet.';
    }

    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Enquiry & Feedback';
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      const hint = document.getElementById('ratingHint');
      if (hint) hint.textContent = 'Tap a star to select your rating (1–5)';
      confirmation.hidden = true;
      form.hidden = false;
    });
  }
}

function validateEnquiry(data) {
  if (!data.customerName) return 'Please enter your name.';
  if (!data.phoneNumber || data.phoneNumber.replace(/\D/g, '').length < 7) {
    return 'Please enter a valid phone number.';
  }
  if (!data.emailAddress || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.emailAddress)) {
    return 'Please enter a valid email address.';
  }
  if (!data.preferredPlan) return 'Please select your preferred meal plan.';
  if (!data.foodPreferences) return 'Please choose your food preference.';
  if (!data.deliveryLocation) return 'Please enter your delivery location in Solan.';
  if (!data.customerRating) return 'Please select a star rating from 1 to 5.';
  return null;
}

async function submitToGoogleForm(data) {
  const payload = new URLSearchParams();
  const entries = GOOGLE_FORM_CONFIG.entryIds;

  payload.append(entries.customerName, data.customerName);
  payload.append(entries.phoneNumber, data.phoneNumber);
  payload.append(entries.emailAddress, data.emailAddress);
  payload.append(entries.preferredPlan, data.preferredPlan);
  payload.append(entries.foodPreferences, data.foodPreferences);
  payload.append(entries.deliveryLocation, data.deliveryLocation);
  payload.append(entries.customerRating, data.customerRating);
  payload.append(entries.suggestions, data.suggestions || 'No additional comments');

  try {
    await fetch(GOOGLE_FORM_CONFIG.formActionUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: payload.toString(),
    });
    return true;
  } catch (err) {
    console.warn('Google Form submission fallback:', err);
    return false;
  }
}

/* Contact Us Quick Form */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const errorBox = document.getElementById('contactError');
  const confirmation = document.getElementById('contactConfirmation');
  const resetBtn = document.getElementById('resetContactBtn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorBox.hidden = true;

    const name = form.contactName.value.trim();
    const contact = form.contactEmail.value.trim();
    const message = form.contactMessage.value.trim();

    if (!name || !contact || !message) {
      errorBox.textContent = 'Please fill in your name, email or phone, and message.';
      errorBox.hidden = false;
      return;
    }

    form.hidden = true;
    confirmation.hidden = false;
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      confirmation.hidden = true;
      form.hidden = false;
    });
  }
}

/* Social Placeholder Links Feedback */
function initSocialPlaceholders() {
  document.querySelectorAll('.social-chip').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const platform = link.dataset.social || 'Social';
      showToast(`${platform} link placeholder — update href with your live profile URL before launch.`);
    });
  });
}

function setFooterYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3600);
}
