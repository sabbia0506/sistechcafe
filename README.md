# Sistech Cafe - Website

Local Coffee brewed by Extraordinary Women in Indonesia.

Built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

---

## Getting Started

### Prerequisites

Make sure you have these installed:

- **Node.js** (v18 or higher) — download from [nodejs.org](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** — download from [git-scm.com](https://git-scm.com/)
- **VS Code** — download from [code.visualstudio.com](https://code.visualstudio.com/)

### 1. Clone and Open in VS Code

```bash
# clone the repo (replace with your GitHub repo URL later)
git clone https://github.com/YOUR_USERNAME/sistech-cafe.git

# go into the project folder
cd sistech-cafe

# open in VS Code
code .
```

### 2. Install Dependencies

Open the VS Code terminal (`Ctrl + backtick` or `Terminal > New Terminal`):

```bash
npm install
```

Wait until all packages are installed.

### 3. Run the Development Server

```bash
npm run dev
```

Open your browser and go to:

```
http://localhost:3000
```

You should see the Sistech Cafe website running locally!

To stop the server, press `Ctrl + C` in the terminal.

---

## Project Structure

```
sistech-cafe/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # shared layout (navbar, footer)
│   │   ├── page.tsx            # home page
│   │   ├── globals.css         # global styles
│   │   ├── menu/page.tsx       # menu page
│   │   ├── about/page.tsx      # about us page
│   │   ├── promo/page.tsx      # promo page
│   │   └── login/page.tsx      # login page
│   ├── components/             # reusable components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── StarRating.tsx
│   │   └── ...
│   └── hooks/                  # custom React hooks
├── public/                     # static files
├── package.json
├── tailwind.config.ts
└── next.config.mjs
```

---

## Deploying to Vercel (Step-by-Step)

### Step 1: Push to GitHub

1. Create a new repository on [github.com](https://github.com/new):
   - Repository name: `sistech-cafe`
   - Set to **Public**
   - Do NOT initialize with README (we already have one)
   - Click **Create repository**

2. In your VS Code terminal, run these commands:

```bash
git init
git add .
git commit -m "Initial commit - Sistech Cafe website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sistech-cafe.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com/) and click **Sign Up** (use your GitHub account)
2. After signing in, click **"Add New..."** then **"Project"**
3. Find your `sistech-cafe` repository and click **Import**
4. Vercel will auto-detect it is a Next.js project
5. Leave all settings as default
6. Click **Deploy**
7. Wait for the build to finish (usually 1-2 minutes)
8. Your site is now live at `https://sistech-cafe.vercel.app` (or similar URL)

### Step 3: Get Your Deployment Link

After deployment is done, Vercel will show you the live URL. Copy this link — you will need it for the essay deliverable.

---

## Tech Stack

- **Next.js 14** — React framework with App Router
- **TypeScript** — type-safe JavaScript
- **Tailwind CSS** — utility-first CSS framework
- **react-icons** — icon library
- **Vercel** — deployment platform
