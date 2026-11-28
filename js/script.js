/**
Features Implemented:
1. Dark/Light Theme Switcher 
2. Live Dynamic Countdown Timer (ticking pulse micro-animation)
3. Event Category Filter Buttons 
4. Resource Tab Switching & Filtering 
5. Interactive Bootstrap Modals (Events, Societies with Contact Info, Resources)
6. Contact & Proposal Form Validation (Email regex, future date check, success alert)
7. Page-by-Page Micro-Animations & Scroll Reveal via IntersectionObserver
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initCountdownTimer();
  initEventFiltering();
  initResourceFiltering();
  initProposalFormValidation();
  initEventModalData();
  initSocietyModalData();
  initResourceModalData();
  initScrollAnimations();
  initPageAnimations();
});

/* 1. Theme Switching (Dark Mode / Light Mode)  */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('nuces_vista_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Apply saved theme or system preference
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('nuces_vista_theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('nuces_vista_theme', 'dark');
      }
      
      // Micro-animation on theme switch button
      themeToggleBtn.style.transform = 'scale(0.92)';
      setTimeout(() => {
        themeToggleBtn.style.transform = '';
      }, 150);
    });
  }
}

/* 2. JavaScript Countdown Timer (Next Big Event) */
function initCountdownTimer() {
  const daysEl = document.getElementById('timerDays');
  const hoursEl = document.getElementById('timerHours');
  const minsEl = document.getElementById('timerMins');
  const secsEl = document.getElementById('timerSecs');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  // Target event date: NUCES Fest 2026 (Nov 20, 2026 09:00:00)
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 12);
  targetDate.setHours(targetDate.getHours() + 8);
  targetDate.setMinutes(targetDate.getMinutes() + 47);
  targetDate.setSeconds(targetDate.getSeconds() + 32);

  let lastSec = '';

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate.getTime() - now;

    if (distance < 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const formattedSecs = String(seconds).padStart(2, '0');

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(minutes).padStart(2, '0');
    secsEl.textContent = formattedSecs;

    // Small ticking animation on seconds change
    if (formattedSecs !== lastSec) {
      lastSec = formattedSecs;
      secsEl.classList.remove('pulse-tick');
      void secsEl.offsetWidth; // Trigger reflow for CSS animation
      secsEl.classList.add('pulse-tick');
    }
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* 3. JavaScript Category Filter Buttons (Upcoming Events Page) */
function initEventFiltering() {
  const filterButtons = document.querySelectorAll('.event-filter-btn');
  const eventCards = document.querySelectorAll('.event-item-col');

  if (!filterButtons.length || !eventCards.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle active button style
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const selectedCategory = button.getAttribute('data-filter').toLowerCase();

      eventCards.forEach((card, index) => {
        const cardCategory = (card.getAttribute('data-category') || '').toLowerCase();
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.style.display = 'block';
          card.style.animation = 'none';
          void card.offsetWidth; // Reflow
          card.style.animation = `fadeIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards ${index * 0.06}s`;
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* 4. JavaScript Tabbed & Category Filter (Resource Center Page) */
function initResourceFiltering() {
  const resourceButtons = document.querySelectorAll('.resource-filter-btn');
  const resourceItems = document.querySelectorAll('.resource-item-col');

  if (!resourceButtons.length || !resourceItems.length) return;

  resourceButtons.forEach(button => {
    button.addEventListener('click', () => {
      resourceButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.getAttribute('data-filter').toLowerCase();

      resourceItems.forEach((item, index) => {
        const category = (item.getAttribute('data-category') || '').toLowerCase();
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
          item.style.animation = 'none';
          void item.offsetWidth;
          item.style.animation = `fadeIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards ${index * 0.05}s`;
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* 5. Interactive Bootstrap Modals for Events */
const eventDataStore = {
  'music-night': {
    title: 'Music Night 2026',
    category: 'Cultural',
    badgeClass: 'badge-cultural',
    date: 'November 20, 2026 • 6:00 PM',
    venue: 'Main Auditorium, FAST-NUCES',
    image: 'images/event-music.jpg',
    organizer: 'NUCES Music & Cultural Society',
    description: 'Immerse yourself in a vibrant evening of live musical performances featuring student acoustic ensembles, indie rock bands, and guest artist appearances. Food stalls and photo booths will be active throughout the night.',
    guidelines: 'Student ID card required at entrance. Gates open at 5:30 PM. No outside food permitted inside the auditorium.'
  },
  'tech-summit': {
    title: 'Tech Summit 2026',
    category: 'Academic',
    badgeClass: 'badge-academic',
    date: 'November 22, 2026 • 10:00 AM',
    venue: 'CS Block & Software Labs',
    image: 'images/event-tech.jpg',
    organizer: 'ACM & IEEE Student Chapters',
    description: 'An interactive technology symposium with keynote talks by leading industry engineers on Artificial Intelligence, Cloud Architectures, and Web3, followed by a fast-paced student project showcase.',
    guidelines: 'Registration is free for all enrolled university students. Laptops recommended for the afternoon hands-on workshop.'
  },
  'sports-gala': {
    title: 'Sports Gala',
    category: 'Sports',
    badgeClass: 'badge-sports',
    date: 'November 25, 2026 • 5:00 PM',
    venue: 'Campus Sports Complex & Grounds',
    image: 'images/event-sports.jpg',
    organizer: 'NUCES Sports Society',
    description: 'The annual inter-departmental athletic showdown! Cheer on your batch in football finals, cricket knockouts, table tennis, badminton, and track events, culminating in the trophy ceremony.',
    guidelines: 'Athletes must wear standard sports attire and registered jersey numbers. Spectators are welcome on the bleachers.'
  },
  'career-fair': {
    title: 'Career Fair',
    category: 'Career',
    badgeClass: 'badge-career',
    date: 'November 28, 2026 • 9:00 AM',
    venue: 'Main Hall & Executive Concourse',
    image: 'images/event-career.jpg',
    organizer: 'Career Services & Placement Cell',
    description: 'Connect with top national and multinational employers. Over 40 software houses, banks, and analytics firms will be conducting on-spot CV evaluations, walk-in interviews, and internship recruitment.',
    guidelines: 'Formal business attire strictly required. Bring at least 5 printed copies of your updated resume and portfolio link.'
  }
};

function initEventModalData() {
  const modalEl = document.getElementById('eventDetailModal');
  if (!modalEl) return;

  const detailButtons = document.querySelectorAll('[data-event-id]');
  detailButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const eventId = btn.getAttribute('data-event-id');
      const data = eventDataStore[eventId];
      if (!data) return;

      document.getElementById('modalEventTitle').textContent = data.title;
      document.getElementById('modalEventDate').textContent = data.date;
      document.getElementById('modalEventVenue').textContent = data.venue;
      document.getElementById('modalEventOrganizer').textContent = data.organizer;
      document.getElementById('modalEventDesc').textContent = data.description;
      document.getElementById('modalEventRules').textContent = data.guidelines;
      
      const badge = document.getElementById('modalEventBadge');
      badge.textContent = data.category;
      badge.className = `badge ${data.badgeClass} px-3 py-2 rounded-pill`;

      const img = document.getElementById('modalEventImg');
      if (img) img.src = data.image;

      const bsModal = new bootstrap.Modal(modalEl);
      bsModal.show();
    });
  });
}

/* 6. Society Modal Info (With Contact Information as per Project Requirements) */
const societyData = {
  'tech': {
    title: 'Technical Society',
    tagline: 'Innovate. Build. Grow.',
    about: 'Dedicated to fostering computational innovation, competitive coding, hackathons, and AI research projects. Organizes the flagship annual TechFest and coding bootcamps.',
    lead: 'Dr. Zulfiqar Ali (Faculty Advisor) & Sarah Khan (President)',
    phone: '+92 300 1234567 ',
    email: 'tech.society@nu.edu.pk',
    meeting: 'Wednesdays at 4:00 PM, Lab 4, CS Block'
  },
  'arts': {
    title: 'Arts Society',
    tagline: 'Create. Express. Inspire.',
    about: 'Empowering students to express creativity across visual arts, theater, graphic design, calligraphy, and music. Hosts the annual Art Gala and short film festivals.',
    lead: 'Ms. Ayesha Siddiqui (Faculty Advisor) & Hamza Bilal (President)',
    phone: '+92 301 2345678 ',
    email: 'arts.society@nu.edu.pk',
    meeting: 'Tuesdays at 3:30 PM, Studio B, Student Center'
  },
  'sports': {
    title: 'Sports Society',
    tagline: 'Play. Compete. Unite.',
    about: 'Promoting physical wellness, teamwork, and athletic excellence. Coordinates university teams for football, cricket, basketball, badminton, table tennis, and chess.',
    lead: 'Coach Tariq Mehmood & Zainab Malik (President)',
    phone: '+92 302 3456789 ',
    email: 'sports.society@nu.edu.pk',
    meeting: 'Thursdays at 5:00 PM, Sports Complex Conference Room'
  },
  'welfare': {
    title: 'Social Welfare Society',
    tagline: 'Care. Support. Contribute.',
    about: 'Committed to humanitarian impact, charity fundraisers, blood donation camps, disaster relief efforts, and free tutoring initiatives for underprivileged communities.',
    lead: 'Mr. Usman Riaz (Faculty Advisor) & Daniyal Ahmed (President)',
    phone: '+92 303 4567890 ',
    email: 'welfare.society@nu.edu.pk',
    meeting: 'Mondays at 4:30 PM, Seminar Hall 2'
  }
};

function initSocietyModalData() {
  const modalEl = document.getElementById('societyDetailModal');
  if (!modalEl) return;

  const societyCards = document.querySelectorAll('[data-society-id]');
  societyCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Do not re-trigger if clicking directly on a phone/email link
      if (e.target.closest('a')) return;

      const id = card.getAttribute('data-society-id');
      const info = societyData[id];
      if (!info) return;

      document.getElementById('modalSocietyTitle').textContent = info.title;
      document.getElementById('modalSocietyTagline').textContent = info.tagline;
      document.getElementById('modalSocietyAbout').textContent = info.about;
      document.getElementById('modalSocietyLead').textContent = info.lead;
      
      const phoneEl = document.getElementById('modalSocietyPhone');
      if (phoneEl) phoneEl.textContent = info.phone;

      const emailEl = document.getElementById('modalSocietyEmail');
      if (emailEl) emailEl.textContent = info.email;

      document.getElementById('modalSocietyMeeting').textContent = info.meeting;

      const bsModal = new bootstrap.Modal(modalEl);
      bsModal.show();
    });
  });
}

/* 7. Resource Modal Info */
const resourceData = {
  'study': {
    title: 'Study Material & Course Resources',
    desc: 'Access lecture slides, past mid-term and final examination papers, official lab manuals, and tutorial sheets compiled by faculty and top-performing student teaching assistants.',
    file: 'Downloadable Pack: All Semester Handouts - 24MB'
  },
  'guidelines': {
    title: 'Campus Event Organization Guidelines',
    desc: 'Standard Operating Procedures (SOPs) for student societies. Includes steps for booking university auditoriums, requisition of sound/AV equipment, and faculty approval protocols.',
    file: 'Download SOP Manual - 2.1MB'
  },
  'forms': {
    title: 'Official Forms & Template Library',
    desc: 'Download required paperwork including Event Proposal Request Form, Society Budget Reimbursement Voucher, Guest Speaker Clearance Request, and Facility Reservation Form.',
    file: 'Download Editable Forms Bundle - 4.5MB'
  },
  'handbook': {
    title: 'Student Society Handbook 2026-2027',
    desc: 'The complete official rulebook on society governance, executive elections, code of conduct, sponsorship procurement policies, and brand identity guidelines.',
    file: 'Download Society Handbook - 5.8MB'
  },
  'map': {
    title: 'Interactive Campus Map & Hall Directory',
    desc: 'High-resolution diagram of the campus showing auditorium access points, seminar rooms, cafeteria, academic blocks, parking bays, and emergency exits.',
    file: 'Download Campus Map - 8.2MB'
  },
  'faqs': {
    title: 'Frequently Asked Questions (FAQs)',
    desc: 'Answers to the most common student inquiries regarding ticket registration, society membership recruitment schedules, certificates of participation, and volunteer hours.',
    file: 'Download FAQ Sheet - 1.1MB'
  }
};

function initResourceModalData() {
  const modalEl = document.getElementById('resourceDetailModal');
  if (!modalEl) return;

  const resourceTriggers = document.querySelectorAll('[data-resource-id]');
  resourceTriggers.forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const id = el.getAttribute('data-resource-id');
      const item = resourceData[id];
      if (!item) return;

      document.getElementById('modalResourceTitle').textContent = item.title;
      document.getElementById('modalResourceDesc').textContent = item.desc;
      document.getElementById('modalResourceFile').textContent = item.file;

      const bsModal = new bootstrap.Modal(modalEl);
      bsModal.show();
    });
  });
}

/* 8. JavaScript Form Validation (Contact & Event Proposal Page) */
function initProposalFormValidation() {
  const form = document.getElementById('proposalForm');
  if (!form) return;

  const successAlert = document.getElementById('formSuccessAlert');

  // Set min date to tomorrow
  const dateInput = document.getElementById('eventDate');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const nameInput = document.getElementById('userName');
    const emailInput = document.getElementById('userEmail');
    const titleInput = document.getElementById('eventTitle');
    const dateInput = document.getElementById('eventDate');
    const messageInput = document.getElementById('eventMessage');

    // Reset validations
    [nameInput, emailInput, titleInput, dateInput, messageInput].forEach(input => {
      if (input) {
        input.classList.remove('is-invalid');
        input.classList.remove('is-valid');
      }
    });

    // Validate Name
    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      nameInput.classList.add('is-invalid');
      isValid = false;
    } else {
      nameInput.classList.add('is-valid');
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
      emailInput.classList.add('is-invalid');
      isValid = false;
    } else {
      emailInput.classList.add('is-valid');
    }

    // Validate Title
    if (!titleInput.value.trim() || titleInput.value.trim().length < 3) {
      titleInput.classList.add('is-invalid');
      isValid = false;
    } else {
      titleInput.classList.add('is-valid');
    }

    // Validate Future Date
    if (!dateInput.value) {
      dateInput.classList.add('is-invalid');
      isValid = false;
    } else {
      const selectedDate = new Date(dateInput.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate <= today) {
        dateInput.classList.add('is-invalid');
        isValid = false;
      } else {
        dateInput.classList.add('is-valid');
      }
    }

    // Validate Message
    if (!messageInput.value.trim() || messageInput.value.trim().length < 5) {
      messageInput.classList.add('is-invalid');
      isValid = false;
    } else {
      messageInput.classList.add('is-valid');
    }

    if (isValid) {
      // Show success alert with entrance animation
      if (successAlert) {
        successAlert.classList.remove('d-none');
        successAlert.style.animation = 'fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards';
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      // Reset form fields
      form.reset();
      [nameInput, emailInput, titleInput, dateInput, messageInput].forEach(input => {
        if (input) input.classList.remove('is-valid');
      });

      // Hide success alert after 8 seconds
      setTimeout(() => {
        if (successAlert) {
          successAlert.classList.add('d-none');
        }
      }, 8000);
    }
  });
}

/* 9. Scroll Reveal Animations via Intersection Observer */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.scroll-reveal');
  if (!revealElements.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if browser lacks IntersectionObserver
    revealElements.forEach(el => el.classList.add('revealed'));
  }
}

/* 10. Page-Specific Micro-Animations */
function initPageAnimations() {
  // A. Page 2 (News): Carousel slide listener to re-animate slide captions
  const newsCarousel = document.getElementById('newsCarousel');
  if (newsCarousel) {
    newsCarousel.addEventListener('slide.bs.carousel', (e) => {
      const nextSlide = e.relatedTarget;
      const overlay = nextSlide.querySelector('.news-carousel-overlay');
      if (overlay) {
        overlay.style.animation = 'none';
        void overlay.offsetWidth;
        overlay.style.animation = 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards';
      }
    });
  }

  // B. Page 4 (Clubs): Subtle 3D tilt micro-animation on society cards
  const societyCards = document.querySelectorAll('.society-card');
  societyCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const tiltX = (y / (rect.height / 2)) * -4;
      const tiltY = (x / (rect.width / 2)) * 4;
      card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // C. Interactive Button Micro-Bounce
  const actionButtons = document.querySelectorAll('.btn-pill-tan, .btn-pill-pine, .btn-card-action');
  actionButtons.forEach(btn => {
    btn.addEventListener('mousedown', () => {
      btn.style.transform = 'scale(0.96)';
    });
    btn.addEventListener('mouseup', () => {
      btn.style.transform = '';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // D. Contact Form Inputs: Focus glow micro-animation
  const formControls = document.querySelectorAll('.form-control');
  formControls.forEach(input => {
    input.addEventListener('focus', () => {
      input.style.transform = 'translateY(-1px)';
    });
    input.addEventListener('blur', () => {
      input.style.transform = '';
    });
  });
}
