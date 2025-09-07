# LayoutMaster AI

**Optimize your builds, slash waste, and accelerate construction with AI-powered layout intelligence.**

LayoutMaster AI is a comprehensive web application that helps architects and builders optimize material layouts to reduce waste and speed up construction using advanced AI algorithms.

## 🚀 Features

### Core Features
- **Automated Layout Optimization**: Upload architectural plans and get AI-generated optimized cutting and placement layouts
- **Construction Sequence Suggestion**: Receive recommended assembly sequences to streamline construction processes
- **Code Compliance Check**: Basic building code and accessibility standards validation
- **Multi-format Export**: Export results to PDF, CSV, DXF, JSON, and more
- **Real-time Progress Tracking**: Monitor AI optimization progress with detailed insights

### Advanced Features
- **Subscription Management**: Tiered pricing with Free, Pro, and Enterprise plans
- **File Upload & Management**: Support for multiple file formats (PDF, DXF, DWG, Excel, etc.)
- **Cost Savings Calculator**: Estimate material and labor cost savings
- **3D Visualization**: Advanced layout visualization capabilities
- **Team Collaboration**: Share projects and collaborate with team members

## 🛠 Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS
- **AI Integration**: OpenAI GPT-4 for optimization algorithms
- **Backend**: Supabase (Database, Authentication, Storage)
- **Payments**: Stripe for subscription management
- **File Processing**: React Dropzone, jsPDF, html2canvas
- **Charts**: Recharts for data visualization
- **Notifications**: React Hot Toast

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- OpenAI API key
- Supabase project
- Stripe account (for billing features)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/vistara-apps/this-is-a-0569.git
cd this-is-a-0569
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
```bash
cp .env.example .env
```

Edit `.env` with your actual API keys:
```env
VITE_OPENAI_API_KEY=sk-your-openai-api-key-here
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key-here
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-key-here
```

### 4. Database Setup (Supabase)

Create the following tables in your Supabase project:

```sql
-- Users table
CREATE TABLE users (
  userId UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  subscriptionTier TEXT DEFAULT 'free',
  stripeCustomerId TEXT,
  monthlyProjectCount INTEGER DEFAULT 0,
  monthlyAiOptimizations INTEGER DEFAULT 0,
  createdAt TIMESTAMP DEFAULT NOW()
);

-- Projects table
CREATE TABLE projects (
  projectId UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  userId UUID REFERENCES users(userId),
  projectName TEXT NOT NULL,
  status TEXT DEFAULT 'draft',
  materials TEXT[],
  inputData JSONB,
  optimizationSettings JSONB,
  generatedLayouts JSONB,
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);

-- Layouts table
CREATE TABLE layouts (
  layoutId UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  projectId UUID REFERENCES projects(projectId),
  layoutData JSONB,
  wastePercentage DECIMAL,
  estimatedTimeSavings DECIMAL,
  complianceStatus TEXT,
  createdAt TIMESTAMP DEFAULT NOW()
);
```

### 5. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5173` to see the application.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.jsx    # Main dashboard
│   ├── ProjectDetail.jsx # Project details view
│   ├── Settings.jsx     # User settings
│   ├── Billing.jsx      # Subscription management
│   ├── FileDropzone.jsx # File upload component
│   └── AIOptimizationEngine.jsx # AI processing component
├── contexts/            # React contexts
│   └── UserContext.jsx  # User state management
├── lib/                 # Utility libraries
│   ├── supabase.js      # Database operations
│   ├── stripe.js        # Payment processing
│   ├── openai.js        # AI integration
│   └── export.js        # Export utilities
├── App.jsx              # Main app component
├── App.css              # Global styles
└── main.jsx             # App entry point
```

## 🔧 Configuration

### Subscription Tiers

The application supports three subscription tiers:

- **Free**: 3 projects/month, basic optimization, PDF export
- **Pro ($29/month)**: Unlimited projects, advanced AI, all export formats
- **Enterprise**: Custom pricing, dedicated support, API access

### File Upload Limits

- **Free**: 10MB per file
- **Pro**: 100MB per file  
- **Enterprise**: 1GB per file

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🔌 API Integration

### OpenAI Integration
The app uses OpenAI's GPT-4 model for:
- Layout optimization analysis
- Construction sequence generation
- Building code compliance checking

### Supabase Integration
- User authentication and management
- Project and layout data storage
- File storage for uploaded documents

### Stripe Integration
- Subscription management
- Payment processing
- Usage tracking and billing

## 📊 Features Overview

### AI Optimization Engine
- Analyzes architectural plans and material specifications
- Generates optimized cutting patterns
- Calculates waste reduction percentages
- Provides construction sequence recommendations
- Validates basic building code compliance

### Export Capabilities
- **PDF**: Comprehensive optimization reports
- **CSV**: Structured data for spreadsheet analysis
- **JSON**: Raw data for API integration
- **DXF**: CAD-compatible layout files
- **PNG**: Visual layout exports

### User Management
- Role-based access control
- Subscription tier management
- Usage tracking and limits
- Team collaboration features

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.layoutmaster.ai](https://docs.layoutmaster.ai)
- **Email Support**: support@layoutmaster.ai
- **Community**: [Discord](https://discord.gg/layoutmaster)

## 🗺 Roadmap

- [ ] Mobile app development
- [ ] Advanced 3D visualization
- [ ] Real-time collaboration
- [ ] API for third-party integrations
- [ ] Machine learning model improvements
- [ ] Multi-language support
- [ ] Advanced reporting and analytics

## 🙏 Acknowledgments

- OpenAI for providing the AI capabilities
- Supabase for the backend infrastructure
- Stripe for payment processing
- The React and Vite communities

---

**Built with ❤️ by the LayoutMaster AI team**
