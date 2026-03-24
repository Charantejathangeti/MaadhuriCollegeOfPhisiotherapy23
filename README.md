````md
# Maadhuri College of Physiotherapy Website

A modern, responsive college website built for **Maadhuri College of Physiotherapy, Tirupati**.  
This project is designed to present the college professionally online with a clean admissions-focused layout, mobile responsiveness, and smooth user interaction.

---

## Project Overview

This website includes:

- Fixed top navigation bar
- Hero section with admission highlights
- About section
- Programs offered
- Admissions enquiry section
- Facilities section
- Contact section with map
- Responsive footer
- Smooth scrolling
- Mobile navigation menu
- Scroll animations
- Enquiry form alert handling

The design uses a light, elegant color palette with separate styling for the header, body, and footer.

---

## Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript**
- **Google Fonts**
  - Playfair Display
  - DM Sans
  - Cinzel

---

## Project Structure

```text
maadhuri-college-website/
├── index.html
├── styles.css
├── main.js
├── logo.png
├── hero-bg.png
└── README.md
````

If you use an assets folder, the structure can be:

```text
maadhuri-college-website/
├── index.html
├── styles.css
├── main.js
├── assets/
│   ├── logo.png
│   └── hero-bg.png
└── README.md
```

---

## File Details

### `index.html`

Contains the complete structure of the website including:

* Navbar
* Hero section
* About section
* Programs section
* Admissions section
* Facilities section
* Contact section
* Footer

### `styles.css`

Contains all visual styling for the website including:

* Root colors and fonts
* Header styling
* Section backgrounds
* Buttons
* Cards
* Forms
* Footer styling
* Responsive design
* Animations

### `main.js`

Handles all interactive functionality including:

* Navbar background change on scroll
* Mobile menu toggle
* Smooth scrolling between sections
* Enquiry form validation
* Animation on scroll with Intersection Observer
* Closing mobile menu when clicking outside

### `logo.png`

College logo image shown in the top header and branding areas.

### `hero-bg.png`

Background image used in the hero section.

---

## Features

### 1. Responsive Design

The website works across:

* Desktop
* Tablet
* Mobile devices

### 2. Fixed Navigation Bar

The top navigation remains visible while scrolling and changes style when the page is scrolled.

### 3. Hero Section

The home section highlights:

* Admissions open message
* Counselling code
* College name
* Tagline
* Call-to-action buttons

### 4. Admissions Enquiry

Users can enter:

* Full name
* Phone number
* Email
* Program
* Message

Basic validation is included in JavaScript.

### 5. Smooth User Experience

The website includes:

* Smooth scrolling
* Animated content reveal
* Modern card-based layout

### 6. Contact & Map

The contact section displays:

* Address
* Phone numbers
* Email
* Counselling code
* Embedded Google map

---

## How to Run the Project

### Method 1: Open directly

1. Download or clone the repository
2. Open the project folder
3. Double-click `index.html`

### Method 2: Use VS Code Live Server

1. Open the folder in **Visual Studio Code**
2. Install the **Live Server** extension
3. Right-click `index.html`
4. Click **Open with Live Server**

---

## GitHub Upload Steps

1. Create a new repository on GitHub
2. Name it something like:

```text
maadhuri-college-website
```

3. Add these files to your repository:

```text
index.html
styles.css
main.js
logo.png
hero-bg.png
README.md
```

4. Commit and push the files

Example commands:

```bash
git init
git add .
git commit -m "Initial commit - Maadhuri College website"
git branch -M main
git remote add origin https://github.com/your-username/maadhuri-college-website.git
git push -u origin main
```

---

## Important Notes

* Make sure the image file names exactly match the names used in your HTML and CSS.
* If you place images inside an `assets` folder, update the file paths correctly.
* Keep all files in the same folder if you want the simplest structure.
* Use lowercase file names to avoid path issues on hosting platforms.

---

## Example Image Paths

### If images are in the root folder

#### HTML

```html
<img src="logo.png" alt="Maadhuri College Logo" />
```

#### CSS

```css
.hero-bg {
  background: url("hero-bg.png") center/cover no-repeat;
}
```

### If images are inside `assets/`

#### HTML

```html
<img src="assets/logo.png" alt="Maadhuri College Logo" />
```

#### CSS

```css
.hero-bg {
  background: url("assets/hero-bg.png") center/cover no-repeat;
}
```

---

## Customization

You can easily customize:

* College name
* Address
* Phone numbers
* Email address
* Counselling code
* Programs
* Hero text
* Section colors
* Images
* Footer content

---

## Recommended Improvements

Future improvements you can add:

* Backend enquiry form submission
* Database integration
* Admin panel
* Gallery section
* Faculty section
* Testimonials
* News and announcements
* SEO improvements
* Hosting on GitHub Pages, Netlify, or Vercel

---

## Browser Support

This website works well on modern browsers such as:

* Google Chrome
* Microsoft Edge
* Mozilla Firefox
* Safari

---

## License

This project is for educational and institutional website use.

---

## Author

Developed for **Maadhuri College of Physiotherapy, Tirupati**.

```
```
