# Gojjo Market E-commerce Website

A modern, fully-featured e-commerce website built with React, TypeScript, and Tailwind CSS.

## Features

### Customer Features
- **Animated Homepage**: Hero slider, category cards, product carousels
- **Product Catalog**: Search, filter, and sort products
- **Shopping Cart**: Add/remove items, quantity management
- **Order System**: Place orders without registration
- **Bilingual Support**: English and Amharic languages
- **Responsive Design**: Works on desktop, tablet, and mobile

### Admin Features
- **Secure Login**: Protected admin panel
- **Product Management**: Add, edit, delete products with image upload
- **Order Management**: View all customer orders with details
- **Dashboard**: Statistics and overview
- **Sign Out**: Secure session management

### Technical Features
- **Modern UI**: Smooth animations and transitions
- **Local Storage**: Data persistence between sessions
- **Image Upload**: File upload with preview
- **Database Ready**: Complete SQL schema included

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gojjo-market
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Set up database** (for production)
   - Import `database/.sql` igojjo_marketnto phpMyAdmin
   - Create `uploads` folder with proper permissions
   - Configure your PHP backend (not included in this React version)

## Usage

### Customer Interface
1. **Browse Products**: Visit the homepage to see featured products
2. **Shop by Category**: Click on category cards or use the Products page
3. **Add to Cart**: Select color and quantity, then add items to cart
4. **Place Order**: Fill out the order form (no registration required)
5. **Language Switch**: Use the globe icon to switch between English/Amharic

### Admin Interface
1. **Access Admin Panel**: Go to `/admin/login`
2. **Login Credentials**:
   - Username: `admin`
   - Password: `gojjo2025`
3. **Manage Products**: Add, edit, or delete products with image upload
4. **View Orders**: See all customer orders with full details
5. **Sign Out**: Use the sign out button to end admin session

## Database Schema

The complete database schema is provided in `database/gojjo_market.sql`:

### Tables
- **products**: Product information and inventory
- **orders**: Customer order details
- **order_items**: Individual items in each order
- **admin_users**: Admin login credentials
- **product_audit**: Audit trail for product changes

### Features
- **Views**: Pre-built queries for order summaries and inventory
- **Stored Procedures**: Automated order processing
- **Triggers**: Audit logging for product changes
- **Indexes**: Optimized for performance

## File Structure

```
src/
├── components/          # Reusable UI components
├── context/            # React context for state management
├── hooks/              # Custom React hooks
├── pages/              # Page components
│   ├── admin/          # Admin panel pages
│   └── ...             # Customer pages
├── types/              # TypeScript type definitions
└── ...

database/
└── gojjo_market.sql    # Complete database schema

uploads/
├── products/           # Product images directory
└── .gitkeep           # Directory placeholder
```

## Customization

### Brand Colors
The website uses purple and yellow as primary brand colors:
- Primary Purple: `#8B5CF6`
- Primary Yellow: `#FBBF24`
- Additional shades are automatically generated

### Adding New Languages
1. Update the `translations` object in `src/hooks/useTranslation.ts`
2. Add new language option in the header component
3. Update the `Language` type in `src/types/index.ts`

### Product Categories
To add new categories:
1. Update the `category` type in `src/types/index.ts`
2. Add translations in `useTranslation.ts`
3. Update the database enum in the SQL schema

## Production Deployment

### Frontend (React)
1. Build the application: `npm run build`
2. Deploy the `dist` folder to your web server
3. Configure routing for single-page application

### Backend (PHP - Not Included)
1. Set up PHP server with MySQL
2. Import the database schema
3. Create API endpoints for:
   - Product CRUD operations
   - Order processing
   - Image upload handling
   - Admin authentication

### File Uploads
1. Create `uploads` directory with proper permissions
2. Configure PHP `upload_max_filesize` and `post_max_size`
3. Implement server-side image processing and validation

## Security Considerations

- **Admin Authentication**: Implement proper session management
- **File Uploads**: Validate file types and sizes
- **SQL Injection**: Use prepared statements
- **XSS Protection**: Sanitize user inputs
- **HTTPS**: Use SSL certificates in production

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Email: support@gojjomarket.com
- Phone: +251 911 123 456

---

**Gojjo Market** - Quality Products for Your Home