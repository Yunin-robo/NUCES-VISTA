# NUCES Vista 🎓

> **Discover. Participate. Belong.**

NUCES Vista is a responsive, multi-page campus portal for **University**. It brings upcoming events, student societies, department news, and useful resources into one place, and gives students a simple way to propose new events to the Event Department.
Visit the website here: [NUCES-VISTA]([https://yunin-robo.github.io/NUCES-VISTA.github.io/](https://yunin-robo.github.io/NUCES-VISTA/))

Built as the **CL-1000 IICT Project — Fall 2026**.

---

## Table of Contents

- [Features](#features)
- [Pages](#pages)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Customization](#customization)
- [Contact](#contact)
- [Credits](#credits)

---

## Features

- **Live countdown timer** to the next big event (NUCES Fest 2026) on the home page.
- **Upcoming Highlights** on the home page, showing featured events across four categories.
- **Event filtering** by category: Academic, Cultural, Sports, and Career.
- **Event detail pop-ups** (Bootstrap modals) with organizer, date, venue, description, and guidelines, plus hover-to-expand quick info on each card.
- **Event proposal form** with client-side validation (name, email, title, future date, message) and a success confirmation banner.
- **Dark / light theme toggle** in the navbar.
- **Scroll-reveal animations** and subtle hover effects for a polished feel.
- **Fully responsive layout** with a collapsible mobile navigation menu.
- **Embedded Google Map** of the FAST-NUCES Islamabad campus on the contact page.

## Pages

| Page | File | Description |
| --- | --- | --- |
| Home | `index.html` | Hero section, next-event countdown, quick-action cards, and upcoming highlights |
| News | `news.html` | Department news and announcements |
| Events | `events.html` | Filterable list of upcoming events with detail pop-ups |
| Clubs | `clubs.html` | Student clubs and societies |
| Resources | `resources.html` | Resource center for students |
| Contact | `contact.html` | Campus contact details, map, and the event proposal form |

## Tech Stack

- **HTML5**: semantic page structure
- **CSS3**: custom styling and theming in `css/style.css`
- **Vanilla JavaScript**: countdown, filtering, modals, theme toggle, form validation, and scroll animations in `js/script.js`
- **[Bootstrap 5.3.3](https://getbootstrap.com/)**: layout, navbar, modals, and form styling (via CDN)
- **[Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/)**: iconography (via CDN)
- **[Google Fonts](https://fonts.google.com/)**: Playfair Display and Plus Jakarta Sans

No build step, framework, or package manager is required.

## Project Structure

```
NUCES-VISTA/
├── css/
│   └── style.css        # Custom styles and theme variables
├── js/
│   └── script.js        # Interactivity (countdown, filters, modal, form, theme)
├── images/              # Logo, campus hero image, and event banners
├── index.html           # Home
├── news.html            # News
├── events.html          # Events
├── clubs.html           # Clubs & societies
├── resources.html       # Resource center
├── contact.html         # Contact & event proposal
└── README.md
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Edge, Firefox, Safari)
- An internet connection (Bootstrap, Bootstrap Icons, Google Fonts, and the map load from CDNs)

### Run locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/Yunin-robo/NUCES-VISTA.git
   cd NUCES-VISTA
   ```

2. **Open the site**

   Simply open `index.html` in your browser, or serve it with a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   ```
   Then visit **http://localhost:8000**.

   > Tip: if you use VS Code, the *Live Server* extension also works well.


## Customization

- **Add or edit an event:** duplicate an event card in `events.html` and set its `data-category` (`academic`, `cultural`, `sports`, or `career`) and `data-event-id`. Add matching details for the pop-up in `js/script.js`.
- **Change the featured event:** update the "Next Big Event" title and target date for the countdown on the home page and in `js/script.js`.
- **Swap images:** replace files in `images/` while keeping the same filenames, or update the `src` paths in the HTML.
- **Adjust colors and theme:** edit the CSS variables in `css/style.css`.

## Contact

**Event Department, FAST-NUCES Islamabad**
- 📍 A.K. Brohi Road, Sector H-11/4, Islamabad
- ✉️ fasihurrehman302@gmail.com
- 🕒 Mon – Fri, 8:30 AM – 5:00 PM

## Credits

- Developed by **[Yunin-robo](https://github.com/Yunin-robo)** *Fasih Ur Rehman, Muhammad Ahmad*
- Built with [Bootstrap](https://getbootstrap.com/), [Bootstrap Icons](https://icons.getbootstrap.com/), and [Google Fonts](https://fonts.google.com/)

---

<p align="center">© 2026 NUCES Vista. University of Computer & Emerging Sciences.</p>
