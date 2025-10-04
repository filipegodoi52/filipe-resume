# Filipe Godoi - Modern Resume Generator

A professional resume generator with modern design and PDF export functionality.

## Features

- 🎨 **Modern Design**: Clean, professional layout with gradient backgrounds
- 📱 **Responsive**: Optimized for desktop, tablet, and mobile devices
- 📄 **PDF Export**: Generate high-quality PDF versions of the resume
- 🖨️ **Print Optimized**: Looks great both on screen and when printed
- ⚡ **Fast Loading**: Optimized performance with minimal dependencies

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **PDF Generation**: Puppeteer
- **Styling**: Modern CSS with Flexbox/Grid, Google Fonts, Font Awesome icons

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   ```

3. **Open in Browser**
   Navigate to `http://localhost:3000`

4. **Generate PDF**
   Click the "Download PDF" button to generate and download the resume as PDF

## Project Structure

```
├── index.html          # Main resume template
├── styles.css          # Modern CSS styling
├── script.js           # Client-side functionality
├── server.js           # Express server with PDF generation
├── package.json        # Project dependencies and scripts
└── README.md           # Project documentation
```

## Customization

### Content
Edit the HTML content in `index.html` to update personal information, experience, education, and skills.

### Styling
Modify `styles.css` to change colors, fonts, layout, or add new design elements.

### PDF Options
Adjust PDF generation settings in `server.js` (margins, format, etc.).

## PDF Generation

The PDF is generated server-side using Puppeteer, which provides:
- High-quality rendering
- Consistent formatting across different systems
- Support for CSS print media queries
- Custom page margins and settings

## Browser Support

- ✅ Chrome/Chromium (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge

## Development

### Local Development
```bash
npm run dev
```

### Production Build
```bash
npm start
```

## License

This project is licensed under the ISC License.

## Author

**Filipe Godoi**
- Email: filipegodoi52@gmail.com
- Phone: (19) 99976-9750
