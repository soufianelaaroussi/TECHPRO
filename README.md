# TechTools Pro - Vue.js E-Commerce Application

A modern, responsive e-commerce application built with Vue.js 3, featuring laptops and accessories. This project demonstrates a complete e-commerce solution with shopping cart, product filtering, and checkout functionality.

## 🚀 Features

### Core Features
- **Modern Vue.js 3** with Composition API
- **Vue Router** for client-side routing
- **Pinia** for state management
- **Responsive Design** with mobile-first approach
- **Shopping Cart** with real-time updates
- **Product Filtering** and sorting
- **Search Functionality**
- **Checkout Process** with form validation
- **Order Confirmation**
- **Dark/Light Mode** support (system preference)

### Advanced Features
- **Toast Notifications** with success, error, warning, and info types
- **Wishlist/Favorites** system with heart icon and dedicated page
- **Product Comparison** (up to 4 products) with detailed comparison table
- **Real-time UI Updates** with reactive state management
- **Enhanced User Experience** with smooth animations and transitions
- **Mobile-Optimized** interactions and layouts

## 🛠️ Tech Stack

- **Frontend**: Vue.js 3, Vue Router 4, Pinia
- **Build Tool**: Vite
- **Styling**: CSS Custom Properties, CSS Grid, Flexbox
- **Icons**: Font Awesome 6
- **Development**: Hot Module Replacement (HMR)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd techtools-pro-vue
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable Vue components
│   ├── AppHeader.vue   # Navigation header
│   ├── AppFooter.vue   # Site footer
│   ├── CartSidebar.vue # Shopping cart sidebar
│   ├── ProductCard.vue # Product display card
│   ├── StarRating.vue  # Star rating component
│   ├── WishlistButton.vue # Wishlist toggle button
│   ├── ComparisonButton.vue # Product comparison button
│   └── NotificationContainer.vue # Toast notifications
├── views/              # Page components
│   ├── Home.vue        # Homepage
│   ├── ProductList.vue # Product listing page
│   ├── ProductDetail.vue # Product detail page
│   ├── Checkout.vue    # Checkout page
│   ├── Confirmation.vue # Order confirmation
│   ├── Wishlist.vue    # Wishlist page
│   └── Comparison.vue  # Product comparison page
├── stores/             # Pinia stores
│   ├── cart.js         # Shopping cart state
│   ├── products.js     # Product data management
│   ├── wishlist.js     # Wishlist state management
│   └── comparison.js   # Product comparison state
├── composables/        # Vue composables
│   └── useNotifications.js # Toast notification system
├── router/             # Vue Router configuration
│   └── index.js        # Route definitions
├── data/               # Static data
│   └── products.js     # Product and category data
├── assets/             # Static assets
│   └── style.css       # Global styles
└── main.js             # Application entry point
```

## 🎯 Key Components

### State Management (Pinia)

- **Cart Store**: Manages shopping cart state, items, and totals
- **Products Store**: Handles product data, filtering, and search
- **Wishlist Store**: Manages wishlist/favorites functionality
- **Comparison Store**: Handles product comparison (up to 4 products)

### Routing (Vue Router)

- **Home**: `/` - Landing page with featured products
- **Categories**: `/laptops`, `/power-tools`, `/hand-tools`, `/accessories`
- **Product Detail**: `/product/:id` - Individual product page
- **Wishlist**: `/wishlist` - User's favorite products
- **Comparison**: `/comparison` - Product comparison table
- **Checkout**: `/checkout` - Order completion
- **Confirmation**: `/confirmation` - Order confirmation

### Components

- **AppHeader**: Navigation with search, cart, wishlist, and comparison
- **ProductCard**: Reusable product display component with wishlist/comparison buttons
- **CartSidebar**: Shopping cart with item management
- **WishlistButton**: Heart icon for adding/removing favorites
- **ComparisonButton**: Scale icon for product comparison
- **StarRating**: Rating display component
- **NotificationContainer**: Toast notification system

## 🎨 Design System

The application uses a comprehensive design system with:

- **CSS Custom Properties** for consistent theming
- **Responsive Grid System** with CSS Grid and Flexbox
- **Component-based Styling** with scoped CSS
- **Accessibility Features** with proper ARIA labels
- **Smooth Animations** and transitions

## 🛒 E-commerce Features

- **Product Browsing**: Category-based navigation
- **Search**: Real-time product search
- **Filtering**: Price, brand, and rating filters
- **Sorting**: Multiple sorting options
- **Shopping Cart**: Add, remove, and update quantities
- **Wishlist**: Save favorite products for later
- **Product Comparison**: Compare up to 4 products side-by-side
- **Toast Notifications**: Real-time user feedback
- **Checkout**: Complete order process
- **Responsive Design**: Works on all devices

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Code Style

- **Vue 3 Composition API** for component logic
- **Scoped CSS** for component styling
- **ES6+ JavaScript** features
- **Consistent naming conventions**

## 📱 Responsive Design

The application is fully responsive with:

- **Mobile-first approach**
- **Breakpoints**: 480px, 768px, 1024px, 1280px
- **Touch-friendly interactions**
- **Optimized for all screen sizes**

## 🚀 Performance

- **Vite** for fast development and building
- **Code splitting** with Vue Router
- **Optimized bundle size**
- **Lazy loading** capabilities
- **Efficient state management**

## 🔮 Future Enhancements

- User authentication and accounts
- Product reviews and ratings
- Wishlist functionality
- Advanced search with filters
- Payment integration
- Order tracking
- Admin dashboard
- Multi-language support

## 📄 License

MIT License - feel free to use this project for learning and development purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---
