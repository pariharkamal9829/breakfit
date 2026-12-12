#!/bin/bash

# BreakFit Quick Setup Script
# Run this after cloning the repo

echo "🚀 BreakFit Setup Script"
echo "========================"
echo ""

# Check Node.js version
echo "📦 Checking Node.js version..."
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
  echo "❌ Error: Node.js 18+ required. You have: $(node -v)"
  exit 1
fi
echo "✅ Node.js version OK: $(node -v)"
echo ""

# Install dependencies
echo "📥 Installing dependencies..."
npm install
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
  echo "⚠️  .env.local not found. Creating from example..."
  cp .env.local.example .env.local
  echo "✅ Created .env.local — please fill in your API keys"
  echo ""
  echo "Required variables:"
  echo "  - NEXT_PUBLIC_SUPABASE_URL"
  echo "  - NEXT_PUBLIC_SUPABASE_ANON_KEY"
  echo "  - SUPABASE_SERVICE_ROLE_KEY"
  echo "  - NEXT_PUBLIC_RAZORPAY_KEY_ID"
  echo "  - RAZORPAY_KEY_SECRET"
  echo "  - SHIPROCKET_EMAIL"
  echo "  - SHIPROCKET_PASSWORD"
  echo ""
else
  echo "✅ .env.local found"
  echo ""
fi

# Create public/images directory
echo "📁 Creating image directories..."
mkdir -p public/images
echo "✅ Created public/images/"
echo ""

echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Set up Supabase project (see DEPLOYMENT.md)"
echo "  2. Fill in .env.local with your API keys"
echo "  3. Run: npm run dev"
echo "  4. Open: http://localhost:3000"
echo ""
echo "📚 Documentation:"
echo "  - README.md — General overview"
echo "  - DEPLOYMENT.md — Deployment guide"
echo "  - CHECKLIST.md — Launch checklist"
echo "  - SUMMARY.md — Technical details"
echo ""
echo "💬 Need help? Contact:"
echo "  Kamlesh Parih / AWS Partner X"
echo "  https://www.fiverr.com/sellers/kamleshparih253/"
echo ""
