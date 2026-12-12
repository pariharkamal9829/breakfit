# BreakFit Quick Setup Script (PowerShell)
# Run this after cloning the repo

Write-Host "🚀 BreakFit Setup Script" -ForegroundColor Green
Write-Host "========================" -ForegroundColor Green
Write-Host ""

# Check Node.js version
Write-Host "📦 Checking Node.js version..." -ForegroundColor Cyan
$nodeVersion = node -v
$majorVersion = [int]($nodeVersion -replace 'v(\d+)\..*', '$1')
if ($majorVersion -lt 18) {
    Write-Host "❌ Error: Node.js 18+ required. You have: $nodeVersion" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Node.js version OK: $nodeVersion" -ForegroundColor Green
Write-Host ""

# Install dependencies
Write-Host "📥 Installing dependencies..." -ForegroundColor Cyan
npm install
Write-Host ""

# Check if .env.local exists
if (!(Test-Path .env.local)) {
    Write-Host "⚠️  .env.local not found. Creating from example..." -ForegroundColor Yellow
    Copy-Item .env.local.example .env.local
    Write-Host "✅ Created .env.local — please fill in your API keys" -ForegroundColor Green
    Write-Host ""
    Write-Host "Required variables:" -ForegroundColor Yellow
    Write-Host "  - NEXT_PUBLIC_SUPABASE_URL"
    Write-Host "  - NEXT_PUBLIC_SUPABASE_ANON_KEY"
    Write-Host "  - SUPABASE_SERVICE_ROLE_KEY"
    Write-Host "  - NEXT_PUBLIC_RAZORPAY_KEY_ID"
    Write-Host "  - RAZORPAY_KEY_SECRET"
    Write-Host "  - SHIPROCKET_EMAIL"
    Write-Host "  - SHIPROCKET_PASSWORD"
    Write-Host ""
} else {
    Write-Host "✅ .env.local found" -ForegroundColor Green
    Write-Host ""
}

# Create public/images directory
Write-Host "📁 Creating image directories..." -ForegroundColor Cyan
New-Item -ItemType Directory -Path "public\images" -Force | Out-Null
Write-Host "✅ Created public/images/" -ForegroundColor Green
Write-Host ""

Write-Host "✨ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "  1. Set up Supabase project (see DEPLOYMENT.md)"
Write-Host "  2. Fill in .env.local with your API keys"
Write-Host "  3. Run: npm run dev"
Write-Host "  4. Open: http://localhost:3000"
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Cyan
Write-Host "  - README.md — General overview"
Write-Host "  - DEPLOYMENT.md — Deployment guide"
Write-Host "  - CHECKLIST.md — Launch checklist"
Write-Host "  - SUMMARY.md — Technical details"
Write-Host ""
Write-Host "💬 Need help? Contact:" -ForegroundColor Cyan
Write-Host "  Kamlesh Parih / AWS Partner X"
Write-Host "  https://www.fiverr.com/sellers/kamleshparih253/"
Write-Host ""
