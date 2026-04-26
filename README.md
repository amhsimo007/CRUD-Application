# La Bella Vista - Fine Dining Restaurant Website

A modern, elegant restaurant website built with React and Tailwind CSS. Features a complete reservation system, interactive menu, photo gallery, and responsive design.

![Restaurant Website Preview](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80)

## Live Demo

Visit the website: [https://labellavista-restaurant.netlify.app](https://labellavista-restaurant.netlify.app) *(Update with your deployed URL)*

## Features

### Core Sections
- **Hero Section** - Stunning full-screen landing with parallax effect and call-to-action buttons
- **About Section** - Restaurant story, chef background, awards, and animated statistics
- **Menu Section** - 4 categories (Appetizers, Mains, Desserts, Drinks) with 20+ items
- **Gallery Section** - Interactive photo gallery with lightbox and category filtering
- **Reservation System** - Complete booking form with date/time picker and validation
- **Footer** - Contact info, opening hours, social links, and newsletter signup

### Key Features
- Fully responsive design (mobile, tablet, desktop)
- Smooth scroll animations using Intersection Observer
- Scroll-aware navigation with dynamic styling
- Interactive menu with category filtering
- Photo gallery with keyboard navigation (arrow keys, escape)
- Form validation and submission feedback
- Modern UI with Tailwind CSS custom theming
- Professional typography with Google Fonts (Playfair Display + Inter)

## Tech Stack

- **Frontend:** React 18
- **Styling:** Tailwind CSS 3
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Build Tool:** Create React App
- **Deployment:** Ready for Netlify/Vercel

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/amhsimo007/la-bella-vista-restaurant.git
cd la-bella-vista-restaurant
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
restaurant-website/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Navigation with scroll-aware styling
│   │   ├── Hero.jsx         # Landing section with CTAs
│   │   ├── About.jsx        # Restaurant story and stats
│   │   ├── Menu.jsx         # Interactive menu with categories
│   │   ├── Gallery.jsx      # Photo gallery with lightbox
│   │   ├── Reservation.jsx  # Booking form system
│   │   ├── Footer.jsx       # Footer with links and newsletter
│   │   └── ScrollToTop.jsx  # Floating scroll-to-top button
│   ├── App.js               # Main app component
│   ├── index.css            # Tailwind imports and custom styles
│   └── index.js             # App entry point
├── tailwind.config.js       # Tailwind configuration with custom theme
├── postcss.config.js        # PostCSS configuration
├── netlify.toml            # Netlify deployment configuration
└── package.json
```

## Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
```javascript
colors: {
  primary: {
    500: '#a0522d',  // Your brand color
    600: '#8b4513',
    // ...
  },
  gold: {
    400: '#daa520',  // Accent color
    // ...
  }
}
```

### Menu Items
Edit `src/components/Menu.jsx` to update food and drink items:
```javascript
const menuItems = {
  appetizers: [
    {
      name: 'Your Dish Name',
      description: 'Description here',
      price: '$XX',
      tags: ['Vegetarian', 'GF'],
      image: 'image-url'
    },
    // ...
  ]
}
```

### Images
Replace the Unsplash URLs in each component with your own restaurant photos.

### Contact Information
Update contact details in:
- `src/components/Footer.jsx`
- `src/components/Reservation.jsx`
- `src/components/Navbar.jsx`

## Deployment

### Netlify (Recommended)
1. Connect your GitHub repo to Netlify
2. Build command: `npm run build`
3. Publish directory: `build`
4. Deploy!

### Vercel
```bash
npm install -g vercel
vercel
```

### GitHub Pages
```bash
npm install -g gh-pages
npm run build
gh-pages -d build
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images with lazy loading
- Minified CSS and JavaScript
- Efficient bundle splitting
- Mobile-first responsive design

## License

This project is open source and available under the [MIT License](LICENSE).

## Credits

- Images: [Unsplash](https://unsplash.com)
- Icons: [Lucide](https://lucide.dev)
- Fonts: [Google Fonts](https://fonts.google.com)

## Contact

For questions or support, please contact:
- Email: info@labellavista.com
- Phone: (555) 123-4567

---

**Enjoy your meal! 🍽️**
