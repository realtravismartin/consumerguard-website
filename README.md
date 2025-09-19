# ConsumerGuard - Customer Protection Service

A professional customer protection service website that helps consumers resolve complaints against businesses. Built with React, Vite, and Vercel serverless functions.

## 🚀 Features

- **Complaint Submission**: Multi-step form for detailed complaint submission
- **Client Dashboard**: Secure area for clients to track complaint progress
- **Authentication System**: User registration and login functionality
- **Payment Processing**: Stripe integration for success-based fee collection
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Real-time Updates**: Dynamic status tracking for complaints

## 💰 Pricing Model

- **Success-Based Fee**: 10% of amount recovered or $397 maximum, whichever is less
- **No Win, No Fee**: Clients only pay when we successfully resolve their complaint
- **Transparent Pricing**: Clear fee structure with no hidden costs

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Framer Motion
- **Backend**: Vercel Serverless Functions (Node.js)
- **Payment**: Stripe API integration
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📁 Project Structure

```
├── api/                    # Vercel serverless functions
│   ├── auth.js            # Authentication endpoints
│   ├── complaints.js      # Complaint management
│   └── payment.js         # Payment processing
├── src/
│   ├── components/        # Reusable React components
│   ├── contexts/          # React contexts (Auth)
│   ├── pages/             # Main application pages
│   └── utils/             # Utility functions
├── public/                # Static assets
└── vercel.json           # Vercel configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm
- Stripe account (for payment processing)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mobile-landing-template-project
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Create .env.local file
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📋 API Endpoints

### Authentication (`/api/auth`)
- `POST` - User login and registration
- `GET` - Token verification

### Complaints (`/api/complaints`)
- `POST` - Submit new complaint
- `GET` - Retrieve user complaints

### Payment (`/api/payment`)
- `POST` - Create payment intent/link
- `GET` - Check payment status

## 🎨 Key Components

### Home Page
- Hero section with clear value proposition
- How it works explanation
- Transparent pricing display
- Success statistics

### Complaint Form
- Multi-step form with validation
- Personal and business information collection
- Detailed complaint description
- Terms acceptance

### Client Dashboard
- Complaint status tracking
- Payment management for resolved cases
- User profile information
- Quick actions and support

### Payment System
- Stripe-powered secure payments
- Fee calculation (10% or $397 max)
- Payment confirmation flow
- Success/failure handling

## 🔐 Security Features

- Input validation and sanitization
- CORS protection
- Secure authentication tokens
- Payment data encryption (via Stripe)

## 📱 Responsive Design

- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interfaces
- Accessible navigation

## 🚀 Deployment

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables

Required environment variables for production:
- `STRIPE_SECRET_KEY`
- `STRIPE_PUBLISHABLE_KEY`

## 🧪 Testing

The application includes demo functionality:
- Mock authentication (any email/password works)
- Sample complaint data
- Simulated payment processing

## 📞 Support

For technical support or questions:
- Email: support@consumerguard.com
- Phone: (555) 123-4567

## 📄 License

This project is proprietary software. All rights reserved.

## 🤝 Contributing

This is a private project. For collaboration inquiries, please contact the development team.

---

**Built with ❤️ for consumer protection**