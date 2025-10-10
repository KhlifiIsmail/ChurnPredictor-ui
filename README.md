# 🚀 ChurnPredictor - AI-Powered Customer Analytics Platform

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?style=for-the-badge&logo=fastapi)

**Premium AI-powered customer churn prediction with real-time analytics**

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Tech Stack](#-tech-stack) • [API](#-api-documentation)

</div>

---

## ✨ Features

### 🎯 **Churn Prediction Engine**

- **ML-Powered Analysis** - Random Forest model with 85%+ accuracy
- **Real-time Predictions** - Instant churn probability calculation
- **Risk Assessment** - Automated customer risk classification
- **Preset Examples** - Pre-configured scenarios for testing

### 📊 **Analytics Dashboard**

- **Interactive Visualizations** - Metabase embedded analytics
- **Customer Insights** - Demographics, behavior, and trends
- **Real-time Data** - Live dashboard updates
- **Custom Filters** - Dynamic data exploration

### 🎨 **Premium UI/UX**

- **Glassmorphism Design** - Modern blur effects and transparency
- **Animated Backgrounds** - Gradient orbs with smooth motion
- **Micro-interactions** - Hover effects and transitions
- **Responsive Layout** - Mobile, tablet, and desktop optimized
- **Dark Mode** - Eye-friendly dark theme

---

## 🎥 Demo

![ChurnPredictor Dashboard](https://via.placeholder.com/800x400?text=Add+Your+Screenshot+Here)

### Live Features:

- 📈 **Analytics Page** - Metabase dashboard with customer insights
- 🤖 **Prediction Page** - AI-powered churn risk assessment
- ⚡ **Real-time Results** - Instant prediction with probability score
- 🎨 **Premium Animations** - Smooth transitions and effects

---

## 🛠️ Tech Stack

### Frontend

- **Framework:** Next.js 15.5 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3.4
- **Animations:** Framer Motion
- **Icons:** Lucide React

### Backend

- **API:** FastAPI (Python)
- **ML Model:** scikit-learn Random Forest
- **Model Serving:** joblib
- **Data Processing:** pandas, numpy

### Analytics

- **Platform:** Metabase OSS
- **Embedding:** Public/Static embedding
- **Database:** PostgreSQL (optional)

---

## 📦 Installation

### Prerequisites

- Node.js 18+
- Python 3.9+
- Metabase (running on port 3000)

### 1️⃣ Clone Repository

```bash
git clone https://github.com/KhlifiIsmail/ChurnPredictor.git
cd ChurnPredictor
```

### 2️⃣ Install Frontend Dependencies

```bash
npm install
```

### 3️⃣ Setup Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_METABASE_URL=http://localhost:3000/public/dashboard/YOUR_DASHBOARD_ID
FASTAPI_URL=http://localhost:8000
```

### 4️⃣ Setup FastAPI Backend

```bash
# Navigate to your FastAPI directory
cd /path/to/fastapi

# Install Python dependencies
pip install -r requirements.txt

# Place your trained model
# Make sure best_random_forest.joblib is in the directory

# Run FastAPI
uvicorn app:app --reload --port 8000
```

### 5️⃣ Setup Metabase

```bash
# Make sure Metabase is running on port 3000
# Create a dashboard and enable public embedding
# Copy the public URL to .env.local
```

### 6️⃣ Run Next.js Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🚀

---

## 📁 Project Structure

```
ChurnPredictor/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Analytics dashboard
│   │   ├── predict/page.tsx         # Prediction interface
│   │   ├── layout.tsx               # Root layout
│   │   ├── globals.css              # Global styles
│   │   ├── loading.tsx              # Loading state
│   │   ├── not-found.tsx            # 404 page
│   │   └── api/
│   │       ├── predict/route.ts     # Prediction API proxy
│   │       └── health/route.ts      # Health check
│   ├── components/
│   │   ├── Navigation.tsx           # Animated navbar
│   │   ├── MetabaseEmbed.tsx        # Dashboard embed
│   │   ├── PredictionForm.tsx       # Prediction form
│   │   └── AnimatedBackground.tsx   # Gradient background
│   ├── types/
│   │   └── prediction.ts            # TypeScript types
│   └── lib/
│       └── utils.ts                 # Utility functions
├── public/
├── .env.local                       # Environment variables
├── tailwind.config.js               # Tailwind configuration
├── postcss.config.js                # PostCSS configuration
└── package.json
```

---

## 🔌 API Documentation

### Prediction Endpoint

**POST** `/api/predict`

Request body:

```json
{
  "CreditScore": 600,
  "Geography": "France",
  "Gender": "Female",
  "Age": 40,
  "Tenure": 5,
  "Balance": 120000.0,
  "NumOfProducts": 2,
  "HasCrCard": true,
  "IsActiveMember": true,
  "EstimatedSalary": 70000.0
}
```

Response:

```json
{
  "probability": 0.23,
  "prediction": 0,
  "inputs": { ... }
}
```

### Health Check

**GET** `/api/health`

Response:

```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00Z",
  "services": {
    "nextjs": "healthy",
    "fastapi": "healthy",
    "metabase": "check manually"
  }
}
```

---

## 🎨 Design Features

### Glassmorphism Effects

- Backdrop blur with transparency
- Layered card designs
- Smooth shadow transitions

### Animations

- **Page Transitions** - Smooth route changes
- **Hover Effects** - Interactive elements
- **Loading States** - Spinner animations
- **Result Reveals** - 3D flip animations
- **Background Orbs** - Floating gradients

### Color Palette

```css
Primary: Purple (#A855F7) → Cyan (#06B6D4)
Background: Slate-950 (#020617)
Cards: Slate-900/40 with blur
Text: Slate-300 (#CBD5E1)
Accents: Pink, Orange, Green gradients
```

---

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy FastAPI

```bash
# Using Docker
docker build -t churn-api .
docker run -p 8000:8000 churn-api

# Or using a cloud provider (Railway, Render, etc.)
```

### Environment Variables (Production)

- `NEXT_PUBLIC_METABASE_URL` - Your Metabase dashboard URL
- `FASTAPI_URL` - Your deployed FastAPI endpoint

---

## 📊 Model Information

### Features Used

- Credit Score (0-1000)
- Geography (France, Germany, Spain)
- Gender (Male, Female)
- Age (18-120)
- Tenure (0-50 years)
- Balance (0+)
- Number of Products (0-10)
- Has Credit Card (boolean)
- Is Active Member (boolean)
- Estimated Salary (0+)

### Model Performance

- **Algorithm:** Random Forest Classifier
- **Accuracy:** 85%+
- **Training Data:** 10,000 customers
- **Features:** 11 input variables
- **Output:** Churn probability (0-1) and binary prediction

---

## 🎯 Usage Examples

### Test with Low Risk Customer

```typescript
{
  CreditScore: 750,
  Geography: "Germany",
  Gender: "Female",
  Age: 35,
  Tenure: 8,
  Balance: 150000,
  NumOfProducts: 3,
  HasCrCard: true,
  IsActiveMember: true,
  EstimatedSalary: 85000
}
// Expected: Low churn probability (~10-20%)
```

### Test with High Risk Customer

```typescript
{
  CreditScore: 450,
  Geography: "France",
  Gender: "Male",
  Age: 55,
  Tenure: 1,
  Balance: 0,
  NumOfProducts: 1,
  HasCrCard: false,
  IsActiveMember: false,
  EstimatedSalary: 35000
}
// Expected: High churn probability (~70-90%)
```

---

## 🔧 Configuration

### Metabase URL Parameters

Customize the embedded dashboard appearance:

```env
# Hide borders and title, use dark theme
NEXT_PUBLIC_METABASE_URL=http://localhost:3000/public/dashboard/ID#bordered=false&titled=false&theme=night

# Available parameters:
# - bordered=true/false
# - titled=true/false
# - theme=night
# - hide_parameters=true/false
```

### FastAPI Configuration

Edit `app.py` to customize:

- Model path
- CORS settings
- Input validation
- Response format

---

## 🐛 Troubleshooting

### Metabase not loading?

- Check if Metabase is running on port 3000
- Verify dashboard ID in `.env.local`
- Enable public sharing in Metabase settings

### FastAPI connection error?

- Ensure FastAPI is running on port 8000
- Check `FASTAPI_URL` in `.env.local`
- Verify model file `best_random_forest.joblib` exists

### Styles not loading?

```bash
rm -rf .next
rm -rf node_modules/.cache
npm run dev
```

### TypeScript errors?

```bash
npm install --save-dev @types/react @types/node
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Use Tailwind utility classes
- Add animations with Framer Motion
- Write clean, documented code
- Test on multiple screen sizes

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Metabase** - Open-source analytics platform
- **FastAPI** - Modern Python web framework
- **Next.js** - React framework by Vercel
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready animation library
- **Lucide** - Beautiful open-source icons

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Metabase Embedding Guide](https://www.metabase.com/docs/latest/embedding/introduction)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)

---

## 🔮 Roadmap

- [ ] Add more ML models (XGBoost, Neural Network)
- [ ] Implement A/B testing for predictions
- [ ] Add user authentication
- [ ] Create admin dashboard
- [ ] Add prediction history tracking
- [ ] Implement batch predictions
- [ ] Add email notifications for high-risk customers
- [ ] Create mobile app version
- [ ] Add multi-language support
- [ ] Integrate with CRM systems

---

## 📧 Contact

**Ismail Khlifi** - [@KhlifiIsmail](https://github.com/KhlifiIsmail)

Project Link: [https://github.com/KhlifiIsmail/ChurnPredictor](https://github.com/KhlifiIsmail/ChurnPredictor)

---

<div align="center">

**⭐ Star this repo if you found it helpful!**

Built with ❤️ using Next.js, FastAPI, and Metabase

</div>
