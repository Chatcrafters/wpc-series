# WPC Series - Project Generator
# Run this script from your WPC-Series folder:
# cd "C:\Users\Sergio Caro\Desktop\WPC-Series"
# powershell -ExecutionPolicy Bypass -File setup-wpc.ps1

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  WPC Series - Destination Pickleball"   -ForegroundColor Green
Write-Host "  Project Setup"                          -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Clean up
if (Test-Path "app") { Remove-Item -Recurse -Force "app" }
if (Test-Path "node_modules") { Remove-Item -Recurse -Force "node_modules" }
if (Test-Path ".next") { Remove-Item -Recurse -Force ".next" }

# Create directories
New-Item -ItemType Directory -Force -Path "app/components" | Out-Null
Write-Host "[1/6] Directories created" -ForegroundColor Cyan

# --- package.json ---
@'
{
  "name": "wpc-series",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^16.1.6",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}
'@ | Set-Content -Path "package.json" -Encoding UTF8
Write-Host "[2/6] package.json created" -ForegroundColor Cyan

# --- next.config.js ---
@'
/** @type {import('next').NextConfig} */
const nextConfig = {};
module.exports = nextConfig;
'@ | Set-Content -Path "next.config.js" -Encoding UTF8

# --- .gitignore ---
@'
node_modules
.next
.vercel
.env*.local
'@ | Set-Content -Path ".gitignore" -Encoding UTF8

# --- app/layout.js ---
@'
export const metadata = {
  title: 'WPC Series - Destination Pickleball | Play the World',
  description: 'The world\'s largest pickleball tournament series. 80+ events across 15+ countries on 4 continents.',
  keywords: 'pickleball, WPC, World Pickleball Championship, tournament, destination pickleball',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
'@ | Set-Content -Path "app/layout.js" -Encoding UTF8

# --- app/page.js ---
@'
'use client';
import WPCHomepage from './components/WPCHomepage';
export default function Home() {
  return <WPCHomepage />;
}
'@ | Set-Content -Path "app/page.js" -Encoding UTF8
Write-Host "[3/6] Config files created" -ForegroundColor Cyan

# --- app/components/WPCHomepage.jsx ---
# Copy from Downloads (latest version)
$jsxSource = "$env:USERPROFILE\Downloads\wpc-homepage-v3(1).jsx"
if (-not (Test-Path $jsxSource)) {
    $jsxSource = "$env:USERPROFILE\Downloads\wpc-homepage-v3.jsx"
}
if (Test-Path $jsxSource) {
    # Read the file and ensure 'use client' is at the top
    $content = Get-Content $jsxSource -Raw -Encoding UTF8
    if (-not $content.StartsWith("'use client'")) {
        $content = "'use client';`n" + $content
    }
    $content | Set-Content -Path "app/components/WPCHomepage.jsx" -Encoding UTF8
    Write-Host "[4/6] WPCHomepage.jsx copied from Downloads" -ForegroundColor Cyan
} else {
    Write-Host "[4/6] ERROR: wpc-homepage-v3.jsx not found in Downloads!" -ForegroundColor Red
    Write-Host "       Please download it from Claude first." -ForegroundColor Yellow
    exit 1
}

# --- npm install ---
Write-Host "[5/6] Installing dependencies (this may take a minute)..." -ForegroundColor Cyan
npm install 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) {
    Write-Host "  npm install failed. Make sure Node.js is installed." -ForegroundColor Red
    exit 1
}
Write-Host "  Dependencies installed." -ForegroundColor Green

# --- Test build ---
Write-Host "[6/6] Testing build..." -ForegroundColor Cyan
$buildResult = npm run build 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "  Build successful!" -ForegroundColor Green
} else {
    Write-Host "  Build had issues (may still work on Vercel):" -ForegroundColor Yellow
    Write-Host $buildResult
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Project ready! Next steps:"            -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "  1. Test locally:" -ForegroundColor White
Write-Host "     npm run dev" -ForegroundColor Yellow
Write-Host "     Then open http://localhost:3000" -ForegroundColor Gray
Write-Host ""
Write-Host "  2. Push to GitHub:" -ForegroundColor White
Write-Host "     git init" -ForegroundColor Yellow
Write-Host "     git branch -m main" -ForegroundColor Yellow
Write-Host "     git add -A" -ForegroundColor Yellow
Write-Host '     git commit -m "WPC Series - Destination Pickleball"' -ForegroundColor Yellow
Write-Host "     gh repo create wpc-series --public --source=. --push" -ForegroundColor Yellow
Write-Host ""
Write-Host "  3. Deploy on Vercel:" -ForegroundColor White
Write-Host "     Go to https://vercel.com/new" -ForegroundColor Yellow
Write-Host "     Import wpc-series repo -> Deploy" -ForegroundColor Yellow
Write-Host ""
