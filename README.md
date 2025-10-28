# TechPro - E-Commerce Web App
A modern, responsive e-commerce application built with Vue.js 3 and an Express API. The shop focuses on laptops and accessories with cart, wishlist, comparison, filtering, checkout, and a lightweight SQLite (sql.js) backend.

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
- **Backend**: Express (Node 20), sql.js (SQLite in-process)
- **Dev Proxy**: Vite → Express at `/api`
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

3. **Seed local database**
   ```bash
   npm run db:seed
   ```

4. **Start development (API + client)**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

Notes:
- Dev runs Express on `http://localhost:4000` and Vite on `http://localhost:3000` with proxy `/api → 4000`.
- The local DB file is stored at `server/data.sqlite`.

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
├── data/               # Initial seed data (source-of-truth for seeding)
│   └── products.js
├── server/             # Express API and database
│   ├── index.js        # API routes and static serving
│   ├── db.js           # sql.js database bootstrap/persistence
│   └── seed.js         # Seeds DB from src/data/products.js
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
- **Categories**: `/laptops`, `/accessories`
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

- `npm run dev` - Start dev (API + Vite client)
- `npm run dev:server` - Start only Express API
- `npm run dev:client` - Start only Vite client
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run db:seed` - Seed local SQLite file from `src/data/products.js`
- `npm start` - Start API in production mode (serves `dist` + API)

### API Endpoints (dev/prod)
- `GET /api/categories`
- `GET /api/features`
- `GET /api/products?category=laptops|accessories&q=term&page=1&limit=12&sort=name|price-low|price-high|rating|newest`
- `GET /api/products/:id`
- `POST /api/orders` (body: `{ customer_name, customer_email, shipping_address, items, total, payment_method }`)
- `GET /api/orders/:orderNumber`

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

## 🐳 Docker

Build and run locally:
```bash
docker build -t techpro:local .
docker run -p 4000:4000 techpro:local
```
The container serves both the SPA (`dist`) and API on port 4000.

## 🧩 CI/CD

GitHub Actions are included:
- `.github/workflows/ci.yml` — install, seed DB, build, start API, smoke-test endpoints. Runs on every push/PR.
- `.github/workflows/cd.yml` — builds/pushes Docker image to GHCR and triggers a Render deploy on pushes to `main`.

To enable CD via Render:
1. Create a new Render Web Service (Docker), set Port `4000`, Health Check `/api/categories`.
2. In GitHub repo settings → Actions secrets, add:
   - `RENDER_API_KEY`
   - `RENDER_SERVICE_ID`
3. Push to `main`; Actions will publish and trigger deploy.

## 🔮 Future Enhancements

- User authentication and accounts
- Product reviews and ratings
- User authentication and accounts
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
