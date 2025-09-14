# React Portfolio Application

A comprehensive React.js application that combines three major components:

1. **Personal Portfolio Website** - Showcase skills and projects
2. **Todo Application** - Task management with local storage persistence
3. **Product Listing Page** - Interactive catalog with filtering and sorting

## Features

### 🎨 Portfolio Website
- **Home Page**: Hero section with call-to-action buttons
- **About Page**: Personal information, skills, and experience timeline
- **Projects Page**: Showcase of portfolio projects with technology tags
- **Contact Page**: Contact form with validation and contact information

### ✅ Todo Application
- Add, edit, delete, and mark tasks as complete
- Filter tasks by status (All, Active, Completed)
- Bulk actions (Check All, Clear Completed)
- **Local Storage Persistence**: Tasks are automatically saved and restored
- Responsive design with mobile-friendly interface

### 🛍️ Product Listing Page
- **Advanced Filtering**: By category, price range, and rating
- **Sorting Options**: By name, price, rating, and review count
- **Search Functionality**: Real-time search across product names and descriptions
- **View Modes**: Grid and list view options
- **Responsive Design**: Optimized for all screen sizes

## Technologies Used

- **React 18** - Modern React with hooks
- **React Router DOM** - Client-side routing
- **CSS3** - Custom styling with responsive design
- **Local Storage API** - Data persistence for todo app
- **Modern JavaScript (ES6+)** - Arrow functions, destructuring, etc.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation component
│   └── Navbar.css
├── pages/
│   ├── Home.js            # Landing page
│   ├── Home.css
│   ├── About.js           # About page
│   ├── About.css
│   ├── Projects.js        # Projects showcase
│   ├── Projects.css
│   ├── Contact.js         # Contact form
│   ├── Contact.css
│   ├── TodoApp.js         # Todo application
│   ├── TodoApp.css
│   ├── ProductListing.js  # Product catalog
│   └── ProductListing.css
├── App.js                 # Main app component with routing
├── App.css               # Global app styles
├── index.js              # React entry point
└── index.css             # Global styles
```

## Key Features Explained

### Local Storage Integration
The Todo App automatically saves all tasks to the browser's local storage, ensuring data persistence across sessions. Tasks are restored when the page is reloaded.

### Responsive Design
All components are built with mobile-first approach and include:
- Flexible grid layouts
- Responsive typography
- Touch-friendly interfaces
- Optimized for various screen sizes

### Modern React Patterns
- Functional components with hooks
- State management with useState and useEffect
- Event handling and form validation
- Component composition and reusability

## Customization

### Adding New Products
Edit the `sampleProducts` array in `ProductListing.js` to add new products with the following structure:
```javascript
{
  id: uniqueId,
  name: "Product Name",
  category: "Category",
  price: 99.99,
  rating: 4.5,
  image: "🎧",
  description: "Product description",
  inStock: true,
  reviews: 128
}
```

### Styling Customization
- Modify CSS variables in `index.css` for global color scheme
- Update component-specific styles in individual CSS files
- All components use consistent design tokens

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

For questions or suggestions, please open an issue or contact the developer.

---

**Happy Coding! 🚀**
