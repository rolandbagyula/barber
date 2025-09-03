# Elite Cuts - Modern Barber Shop Website

A sleek, responsive barber shop website with a bold black and orange theme. Built with HTML5, CSS3, and vanilla JavaScript.

## Features

- **Fully Responsive** - Works on all devices (desktops, tablets, and mobile phones)
- **Modern UI/UX** - Clean and professional design with smooth animations
- **Interactive Booking Form** - Easy appointment scheduling with form validation
- **Image Gallery** - Showcase of barber shop work with hover effects
- **Testimonials** - Customer reviews with star ratings
- **Contact Information** - Google Maps integration and contact details
- **SEO Optimized** - Built with semantic HTML and meta tags

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, Animations)
- JavaScript (ES6+)
- PHP (for form handling)
- Google Fonts (Poppins)
- Font Awesome Icons
- Google Maps API

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone [your-repository-url]
   cd barber-shop-website
   ```

2. **Set up a local server**
   - You can use XAMPP, WAMP, MAMP, or any other local server solution
   - Place the project folder in your server's root directory (e.g., `htdocs` for XAMPP)

3. **Configure the booking form**
   - Open `process_booking.php`
   - Replace `your-email@example.com` with your actual email address
   - Update the `From` email address in the confirmation email section

4. **Test the website**
   - Open your browser and navigate to `http://localhost/barber-shop-website`
   - Test the booking form to ensure emails are being sent correctly

## File Structure

```
barber-shop-website/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Main stylesheet
├── js/
│   └── script.js       # Main JavaScript file
├── process_booking.php # PHP script for handling form submissions
└── README.md           # Project documentation
```

## Customization

### Colors
You can easily customize the color scheme by updating the CSS variables in the `:root` selector in `css/style.css`:

```css
:root {
    --primary-color: #000000;
    --secondary-color: #FF6600;
    --accent-color: #FF8533;
    --text-color: #FFFFFF;
    --text-secondary: #CCCCCC;
    --bg-dark: #121212;
    --bg-light: #1E1E1E;
}
```

### Images
To update the hero image or gallery images, replace the image URLs in the respective sections of the HTML and JavaScript files.

### Fonts
To change the font, update the Google Fonts import link in the `<head>` section of `index.html`.

## Form Submission

The booking form sends data to `process_booking.php` via AJAX. For this to work:

1. Your server must have PHP installed and configured
2. The PHP `mail()` function must be properly configured on your server
3. You may need to set up SMTP for more reliable email delivery in a production environment

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (latest versions of Chrome, Safari, and Firefox)

## License
This project is open source and available under the [MIT License](LICENSE).

## Credits
- Images: [Unsplash](https://unsplash.com/)
- Icons: [Font Awesome](https://fontawesome.com/)
- Fonts: [Google Fonts](https://fonts.google.com/)
