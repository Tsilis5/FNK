# Modern Architecture & Construction Website 🏗️

A stunning, interactive website for architecture and construction offices built with **pure HTML, CSS, and JavaScript** - no frameworks needed!

## ✨ Features

### Modern UI/UX Trends (2024)
- **Glassmorphism Effects** - Frosted glass-style navigation and cards
- **Dark/Light Mode** - Smooth theme switching with localStorage persistence
- **Smooth Parallax Scrolling** - Dynamic hero section with floating elements
- **Scroll-Triggered Animations** - Elements fade in as you scroll using Intersection Observer
- **3D Card Tilt Effects** - Interactive hover effects on service cards
- **Magnetic Buttons** - Buttons that react to cursor movement
- **Interactive Project Filtering** - Smooth category filtering with animations
- **Animated Statistics Counter** - Numbers count up when scrolled into view
- **Custom Cursor** - Premium cursor follow effect
- **Scroll Progress Bar** - Visual indicator at the top of the page
- **Form Validation** - Real-time input validation with visual feedback
- **Micro-interactions** - Subtle animations throughout
- **Responsive Design** - Perfect on all devices (mobile, tablet, desktop)

### Sections Included
1. **Hero Section** - Eye-catching introduction with floating cards and statistics
2. **Projects Portfolio** - Filterable gallery with hover effects
3. **Services** - 6 service cards with interactive hover states
4. **About Us** - Company information with image grid
5. **Contact Form** - Fully functional form with validation
6. **Footer** - Complete footer with newsletter signup

## 🚀 Getting Started

### Option 1: Open Directly
Simply open `index.html` in your browser - that's it! No build process needed.

### Option 2: Local Server (Recommended)
For best results, use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open: `http://localhost:8000`

## 📁 Project Structure

```
architect-website/
│
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles with CSS variables
├── js/
│   └── main.js         # All interactive features
├── images/             # Place your images here
└── README.md           # This file
```

## 🎨 Customization Guide

### 1. Change Colors
Edit the CSS variables in `css/style.css`:

```css
:root {
    --primary: #2563eb;        /* Main brand color */
    --secondary: #8b5cf6;      /* Secondary color */
    --accent: #f59e0b;         /* Accent color */
}
```

### 2. Update Content
- **Company Name**: Search for "ARCHITEKTON" in `index.html`
- **Contact Info**: Update email, phone, address in the contact section
- **Statistics**: Modify `data-count` attributes on stat numbers
- **Projects**: Replace image URLs with your own images
- **Services**: Edit service cards in the services section

### 3. Replace Images
Current images use Unsplash placeholders. Replace these URLs with your own:

```html
<!-- Example -->
<img src="https://images.unsplash.com/..." alt="Project">
<!-- Replace with -->
<img src="images/your-image.jpg" alt="Project">
```

### 4. Add Your Logo
Replace the text logo with an image:

```html
<!-- Current -->
<span class="logo-text">ARCHITEKTON</span>

<!-- Replace with -->
<img src="images/logo.png" alt="Your Company" class="logo-image">
```

## 🎯 Key Features Explained

### Smooth Scrolling
Automatically enabled for all anchor links (`#home`, `#projects`, etc.)

### Dark Mode
- Click the sun/moon icon in the navigation
- Preference is saved in localStorage
- Automatically applies on return visits

### Project Filtering
Click filter buttons to show/hide projects by category:
- All Projects
- Residential
- Commercial
- Interior
- Industrial

### Form Handling
The contact form includes:
- Real-time validation
- Loading states
- Success messages
- Error handling (borders turn red/green)

**Note**: Currently shows a success message without sending. To connect to a backend:

```javascript
// In js/main.js, replace the form submission section
const formData = new FormData(contactForm);

await fetch('your-api-endpoint.com/contact', {
    method: 'POST',
    body: formData
});
```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1024px
- **Mobile**: Below 768px

## ⚡ Performance Features

- **Debounced Scroll Events** - Optimized scroll performance
- **Intersection Observer** - Efficient element visibility detection
- **CSS Transitions** - Hardware-accelerated animations
- **Lazy Loading Ready** - Add `data-src` for lazy image loading

## 🎭 Interactive Features

### Parallax Effect
Hero section elements move at different speeds when scrolling

### 3D Tilt Cards
Service cards tilt based on mouse position

### Magnetic Buttons
Primary buttons slightly move toward cursor

### Counter Animation
Statistics count up when scrolled into view

### Scroll Progress
Top bar shows reading progress

## 🔧 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Modern mobile browsers

## 🌟 Pro Tips

1. **Use High-Quality Images**: Replace placeholder images with professional photography
2. **Optimize Images**: Compress images before uploading (use TinyPNG or similar)
3. **Customize Colors**: Match your brand colors by updating CSS variables
4. **Test on Mobile**: Always check responsiveness on actual devices
5. **Add Real Content**: Replace Lorem Ipsum with your actual services and projects

## 📊 SEO Optimization

Add these meta tags in `<head>`:

```html
<meta name="description" content="Your description here">
<meta name="keywords" content="architecture, construction, design">
<meta property="og:title" content="Your Company Name">
<meta property="og:image" content="images/og-image.jpg">
```

## 🚀 Deployment

### Option 1: Netlify (Free)
1. Drag and drop the folder to Netlify.com
2. Done!

### Option 2: GitHub Pages
1. Create a GitHub repository
2. Push your code
3. Enable GitHub Pages in settings

### Option 3: Traditional Hosting
Upload all files via FTP to your web host

## 📞 Form Backend Options

To make the contact form functional:

1. **Formspree**: formspree.io (easiest)
2. **EmailJS**: emailjs.com
3. **Custom Backend**: PHP, Node.js, or your server
4. **Services**: Netlify Forms, Google Forms

Example with Formspree:
```html
<form action="https://formspree.io/f/your-id" method="POST">
```

## 🎨 Color Schemes

### Current (Purple/Blue)
```css
--primary: #2563eb;
--secondary: #8b5cf6;
```

### Alternative: Green/Teal
```css
--primary: #10b981;
--secondary: #14b8a6;
```

### Alternative: Orange/Red
```css
--primary: #f59e0b;
--secondary: #ef4444;
```

## 🐛 Troubleshooting

**Issue**: Dark mode not persisting
- **Solution**: Check browser localStorage permissions

**Issue**: Images not loading
- **Solution**: Verify image paths are correct (relative paths)

**Issue**: Animations not smooth on mobile
- **Solution**: Reduce animation complexity or disable on mobile

## 📝 License

Free to use for commercial and personal projects. Attribution appreciated but not required.

## 🤝 Credits

- Fonts: Google Fonts (Inter, Playfair Display)
- Icons: Custom SVG icons
- Images: Unsplash (replace with your own)

---

**Built with ❤️ using Vanilla HTML, CSS, and JavaScript**

No frameworks. No build tools. Just pure web technologies.
