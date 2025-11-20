# Ravi Arora - Portfolio Website

A modern, responsive portfolio website showcasing professional experience, skills, and featured projects.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Interactive Elements**: 
  - Smooth scrolling navigation
  - Modal popups for project details
  - Form validation and submission
  - Mobile-friendly hamburger menu
- **Sections**:
  - Hero section with profile image
  - About section with key statistics
  - Professional experience timeline
  - Featured projects showcase
  - Technical skills display
  - Education & certifications
  - Contact form

## File Structure

```
portfolio/
├── index.html      # Main HTML structure
├── styles.css      # All styling and layout
├── script.js       # JavaScript for interactivity
├── profile-image.png  # Profile picture
└── README.md       # This file
```

## How to Use

1. **Open the Portfolio**: Simply open `index.html` in a web browser
   - Double-click the file, or
   - Right-click → Open with → Your preferred browser

2. **Local Development Server** (Recommended):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   
   # Then navigate to http://localhost:8000
   ```

3. **Deploy to Web**: Upload all files to any web hosting service:
   - GitHub Pages
   - Netlify
   - Vercel
   - Any traditional web hosting

## Customization

### Update Profile Image
Replace `profile-image.png` with your own image (recommended size: 400x400px or larger, square format).

### Modify Content
Edit `index.html` to update:
- Personal information
- Experience details
- Project descriptions
- Skills and certifications
- Contact information

### Change Styling
Edit `styles.css` to customize:
- Colors (update CSS variables in `:root`)
- Fonts
- Layout and spacing
- Animations

### Add Interactivity
Edit `script.js` to add:
- Additional button click handlers
- Form submission to backend
- Analytics tracking
- Other interactive features

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- The contact form currently shows an alert on submission. To make it functional, you'll need to:
  1. Set up a backend service (e.g., Node.js, Python Flask)
  2. Update the form submission handler in `script.js`
  3. Add proper error handling and validation

- The resume download button shows an alert. To enable downloads:
  1. Add a PDF file named `resume.pdf` to the portfolio folder
  2. Update the `resumeBtn` click handler in `script.js` to link to the PDF

## License

This portfolio template is created for personal use.

