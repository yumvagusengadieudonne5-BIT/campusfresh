# CampusFresh

CampusFresh is a student-focused laundry service website for the University of Rwanda's Huye campus. The project is a responsive, single-page application built with semantic HTML, CSS, and vanilla JavaScript.

## Run locally

From the project directory, start a local web server:

```powershell
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser.

## Website features

- Landing page with services, pricing, FAQs, and About Us
- Booking, order confirmation, and order tracking views
- Partner inquiry and confirmation views
- Operations dashboard with Orders, Customers, and Payments tabs
- English, French, and Kinyarwanda language options, plus light and dark themes
- FreshBot chat demo with local customer-service responses

The Operations view is available from the homepage footer's **Operations** link. Demo bookings and admin changes are stored in the browser's `localStorage`; they are not shared across devices or connected to a live backend. FreshBot is also a local demo and does not call an AI provider.

## Project files

- `index.html` — application shell
- `styles.css` — layout, visual design, and responsive styles
- `app.js` — views, interactions, translations, and local demo data
- `assets/campusfresh-washer.png` — CampusFresh logo
