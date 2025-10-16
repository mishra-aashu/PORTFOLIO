# Aashutosh Kumar Mishra - Portfolio Website

A cinematic, professional portfolio website showcasing full-stack development and creative editing work. Built with vanilla HTML, CSS, and JavaScript, featuring modern design with dark/light theme support, smooth animations, and responsive layout.

## 🚀 Features

- **Modern Design**: Cinematic styling with gradients and smooth animations
- **Responsive Layout**: Mobile-first design that works on all devices
- **Theme Support**: Dark/light theme toggle with localStorage persistence
- **Project Management**: Dynamic project loading from JSON with filtering and search
- **Contact Integration**: Formspree integration with email fallback
- **GitHub Integration**: Live GitHub repository display with API integration
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Performance**: Optimized with lazy loading and efficient animations
- **SEO Ready**: Meta tags, structured data, and Open Graph support

## 📁 Project Structure

```
portfolio/
├── index.html              # Main HTML file
├── css/
│   └── style.css          # All styles with CSS variables
├── js/
│   └── script.js          # All JavaScript functionality
├── data/
│   └── projects.json      # Project data
├── assets/                # Images and media files
│   ├── profile.jpg       # Your profile photo
│   ├── favicon.ico       # Site favicon
│   └── og-image.jpg      # Open Graph image
└── README.md             # This file
```

## 🛠️ Setup Instructions

### 1. Personal Information

**Required replacements in `index.html`:**

```html
<!-- Replace these placeholders with your information -->
YOUR_NAME          → Your full name
SHORT_TAGLINE      → Brief description (e.g., "Full-Stack Developer & Designer")
BIO_PARAGRAPH      → Detailed about section paragraph
email@example.com  → Your email address
+91-XXXXXXXXXX     → Your phone number
Your City, Country → Your location
```

**Social media links in header:**
```html
<!-- Update these with your actual profiles -->
https://github.com/yourusername
https://linkedin.com/in/yourusername
https://youtube.com/@yourusername
https://instagram.com/yourusername
```

### 2. Assets Setup

**Required image files to add to `assets/` folder:**

1. **Profile Photo** (`assets/profile.jpg`)
   - Recommended: 512x512px or larger
   - Format: JPG or PNG
   - Should be a professional headshot

2. **Project Screenshots** (referenced in `data/projects.json`)
   - `assets/project1-screenshot.jpg`
   - `assets/project2-screenshot.jpg`
   - `assets/project3-screenshot.jpg`
   - `assets/project4-screenshot.jpg`
   - Recommended size: 800x600px or similar 4:3 ratio

3. **Additional project images** (optional)
   - `assets/project1-admin.jpg`
   - `assets/project1-mobile.jpg`
   - `assets/project2-forecast.jpg`
   - etc. (as referenced in projects.json)

4. **Meta images**
   - `assets/og-image.jpg` (1200x630px for social sharing)
   - `assets/favicon.ico` (32x32px)

**Note:** Profile image is now hosted externally at: `https://lagaowallpaper.com/wp-content/uploads/2025/08/Picsart_25-08-12_16-44-31-181-1-scaled.jpg`

### 3. Contact Form Setup

**Option A: Formspree (Recommended)**
1. Go to [formspree.io](https://formspree.io)
2. Sign up and create a new form
3. Replace `your-form-id` in `js/script.js`:
   ```javascript
   formspreeEndpoint: 'https://formspree.io/f/your-actual-form-id'
   ```

**Option B: Email Fallback**
- The form will automatically fall back to opening the user's email client
- No setup required, but less professional

### 4. GitHub Integration

**Update GitHub username in `js/script.js`:**
```javascript
githubUsername: 'your-actual-github-username'
```

**Note:** The GitHub API has rate limits. The site includes fallback to static sample data if the API is unavailable.

## 🚀 Deployment

### GitHub Pages (Recommended)

1. **Create a GitHub repository** named `aashutoshmishra.github.io`

2. **Push your code:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/aashutoshmishra/aashutoshmishra.github.io.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Select "Deploy from a branch"
   - Choose "main" branch
   - Click "Save"

4. **Access your site:** `https://aashutoshmishra.github.io`

### Other Hosting Platforms

Simply upload all files to your web server, ensuring:
- The `assets/` folder is included
- All file permissions are set correctly
- HTTPS is enabled for security

## 🎨 Customization

### Colors & Themes

Edit CSS variables in `css/style.css`:
```css
:root {
  --primary-color: #6366f1;    /* Main brand color */
  --secondary-color: #10b981;  /* Accent color */
  --accent-color: #f59e0b;     /* Highlight color */
}
```

### Project Data

Edit `data/projects.json` to add your projects:
```json
{
  "id": 1,
  "title": "Your Project Name",
  "description": "Brief description",
  "longDescription": "Detailed description",
  "tech": ["JavaScript", "React", "Node.js"],
  "screenshot": "assets/your-screenshot.jpg",
  "demo": "https://your-demo-link.com",
  "repo": "https://github.com/yourusername/your-repo",
  "tags": ["Web", "JavaScript"],
  "year": "2024",
  "featured": true
}
```

### Skills Section

Update skill bars in `index.html`:
```html
<div class="skill-item">
    <div class="skill-header">
        <span class="skill-name">Your Skill</span>
        <span class="skill-percentage">90%</span>
    </div>
    <div class="skill-bar">
        <div class="skill-progress" data-width="90%"></div>
    </div>
</div>
```

## 📱 Responsive Design

The portfolio is built mobile-first and includes:
- **Breakpoints:** 768px (tablet), 1024px (desktop)
- **Touch-friendly:** Large tap targets and gestures
- **Performance:** Optimized images and animations
- **Accessibility:** Screen reader and keyboard friendly

## 🔧 Development

### Local Development

1. **Clone and setup:**
   ```bash
   git clone https://github.com/yourusername/your-repo.git
   cd your-repo
   ```

2. **Serve locally** (using Python):
   ```bash
   python -m http.server 8000
   # Visit http://localhost:8000
   ```

3. **Or using Node.js:**
   ```bash
   npx serve .
   ```

### Browser Support

- **Modern browsers:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Features used:** CSS Grid, Flexbox, ES6+, Intersection Observer
- **Fallbacks:** Graceful degradation for older browsers

## 📋 Performance Checklist

- ✅ **Optimized images** with proper sizing and lazy loading
- ✅ **Minified CSS/JS** ready for production
- ✅ **Efficient animations** using transform/opacity
- ✅ **Debounced scroll handlers** for smooth performance
- ✅ **GitHub API caching** with 1-hour expiry
- ✅ **Reduced motion** support for accessibility

## ♿ Accessibility Features

- **Semantic HTML** with proper heading hierarchy
- **ARIA labels** and roles for screen readers
- **Keyboard navigation** for all interactive elements
- **Focus management** for modals and forms
- **High contrast** color support
- **Reduced motion** preferences respected
- **Skip links** for keyboard users

## 🔍 SEO Optimization

- **Meta tags** for title, description, and keywords
- **Open Graph** tags for social media sharing
- **Structured data** (JSON-LD) for search engines
- **Semantic HTML** for better content understanding
- **Fast loading** for better search rankings

## 📞 Support

For issues or questions:
1. Check browser console for errors
2. Ensure all placeholder content is replaced
3. Verify all asset files exist and paths are correct
4. Test on multiple devices and browsers

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using Vanilla JavaScript, CSS3, and HTML5**