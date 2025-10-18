export const productData = {
  categories: [
    {
      id: 1,
      name: "Laptops",
      description: "Premium laptops for work, gaming, and personal use",
      icon: "💻",
      subcategories: ["Gaming Laptops", "Business Laptops", "Ultrabooks", "2-in-1 Convertibles", "Budget Laptops"]
    },
    {
      id: 2,
      name: "Accessories",
      description: "Essential laptop accessories and add-ons",
      icon: "🎒",
      subcategories: ["Laptop Bags", "Chargers & Adapters", "Docks & Hubs", "Mice & Keyboards", "Replacement Parts"]
    }
  ],
  
  products: [
    {
      id: 1,
      name: "Dell XPS 13 Plus",
      category: "Laptops",
      subcategory: "Ultrabooks",
      price: 1299.99,
      originalPrice: 1499.99,
      discount: 13,
      rating: 4.5,
      reviews: 324,
      brand: "Dell",
      inStock: true,
      specs: {
        processor: "Intel Core i7-1260P",
        memory: "16GB LPDDR5",
        storage: "512GB SSD",
        display: "13.4\" OLED Touch",
        graphics: "Intel Iris Xe"
      }
    },
    {
      id: 2,
      name: "ASUS ROG Strix G15",
      category: "Laptops",
      subcategory: "Gaming Laptops",
      price: 1899.99,
      originalPrice: 2199.99,
      discount: 14,
      rating: 4.7,
      reviews: 156,
      brand: "ASUS",
      inStock: true,
      specs: {
        processor: "AMD Ryzen 9 6900HX",
        memory: "32GB DDR5",
        storage: "1TB SSD",
        display: "15.6\" 165Hz",
        graphics: "RTX 4070"
      }
    },
    {
      id: 3,
      name: "Lenovo ThinkPad Backpack",
      category: "Accessories",
      subcategory: "Laptop Bags",
      price: 79.99,
      originalPrice: 99.99,
      discount: 20,
      rating: 4.4,
      reviews: 128,
      brand: "Lenovo",
      inStock: true,
      specs: {
        capacity: "25L",
        laptopSize: "Up to 15.6\"",
        material: "Water-resistant nylon",
        pockets: "Multiple compartments",
        color: "Black"
      }
    },
    {
      id: 4,
      name: "HP Pavilion Gaming Laptop",
      category: "Laptops",
      subcategory: "Gaming Laptops",
      price: 899.99,
      originalPrice: 1099.99,
      discount: 18,
      rating: 4.3,
      reviews: 245,
      brand: "HP",
      inStock: true,
      specs: {
        processor: "Intel Core i5-11400H",
        memory: "16GB DDR4",
        storage: "512GB SSD",
        display: "15.6\" FHD 144Hz",
        graphics: "GTX 1650"
      }
    },
    {
      id: 5,
      name: "Logitech MX Master 3S Mouse",
      category: "Accessories",
      subcategory: "Mice & Keyboards",
      price: 99.99,
      originalPrice: 119.99,
      discount: 17,
      rating: 4.8,
      reviews: 1024,
      brand: "Logitech",
      inStock: true,
      specs: {
        connectivity: "Bluetooth/USB Receiver",
        dpi: "8K",
        battery: "USB-C Rechargeable",
        tracking: "Darkfield",
        color: "Graphite"
      }
    },
    {
      id: 6,
      name: "Anker 7-in-1 USB-C Hub",
      category: "Accessories",
      subcategory: "Docks & Hubs",
      price: 49.99,
      originalPrice: 59.99,
      discount: 17,
      rating: 4.6,
      reviews: 786,
      brand: "Anker",
      inStock: true,
      specs: {
        ports: "HDMI, 2x USB-A, SD, microSD, USB-C PD, USB-C",
        hdmi: "4K@30Hz",
        powerDelivery: "Up to 85W",
        cable: "Integrated",
        warranty: "18 Months"
      }
    }
  ],
  
  features: [
    {
      icon: "🚚",
      title: "Free Shipping",
      description: "Free shipping on orders over $99"
    },
    {
      icon: "🔒",
      title: "Secure Payment",
      description: "100% secure payment processing"
    },
    {
      icon: "↩️",
      title: "Easy Returns",
      description: "30-day hassle-free returns"
    },
    {
      icon: "🛠️",
      title: "Expert Support",
      description: "Professional technical support"
    }
  ]
}
