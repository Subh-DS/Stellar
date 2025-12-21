# 🚀 Stellar Escrow Platform

A decentralized freelance marketplace built on the **Stellar Blockchain**, featuring secure escrow payments, transparent job management, and blockchain-based transactions.

## 📚 Our Product

This project demonstrates the implementation of a full-stack decentralized application (dApp) using modern web technologies and blockchain integration.

---

## ✨ Features

### Core Features
| Feature | Description |
|---------|-------------|
| 🔐 **Wallet Authentication** | Connect with Freighter wallet for secure access |
| 👔 **Client Dashboard** | Post jobs, manage projects, approve work |
| 💼 **Freelancer Dashboard** | Find work, submit deliverables, track earnings |
| 🔒 **Smart Contract Escrow** | Secure fund holding until work approval |
| 💰 **USDC Payments** | Stablecoin transactions on Stellar network |

### Additional Features
| Feature | Description |
|---------|-------------|
| 📊 **Analytics Dashboard** | Real-time platform statistics and charts |
| 💬 **Messaging System** | Direct communication between clients and freelancers |
| 🔔 **Notifications** | Real-time alerts for job updates and payments |
| ⭐ **Rating & Reviews** | Reputation system for freelancers |
| 🏆 **Leaderboard** | Top freelancers ranked by performance |
| 👤 **User Profiles** | Detailed profiles with skills and job history |
| 📜 **Transaction History** | View all blockchain transactions with TX hashes |
| ⚖️ **Dispute Resolution** | Handle disagreements between parties |
| 📝 **Proposal System** | Freelancers can submit bids on jobs |
| 💼 **Portfolio System** | Freelancers can showcase work samples |
| 🔖 **Saved Jobs** | Bookmark jobs for later |
| 💎 **Wallet Management** | Full wallet with balance overview |
| 💹 **Live Crypto Prices** | Real-time price display |
| ⚙️ **Settings** | Account preferences and security |
| ❓ **Help Center** | Comprehensive FAQ and support |
| ℹ️ **About Page** | Project overview and team information |

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **Next.js 16** | React framework for the frontend |
| **Stellar Blockchain** | Decentralized transaction network |
| **Soroban** | Smart contract platform for escrow |
| **USDC** | Stablecoin for payments |
| **Freighter Wallet** | Stellar wallet integration |
| **TailwindCSS** | Styling framework |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Freighter wallet browser extension
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-repo/stellar-escrow.git
   cd stellar-escrow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000


   ```## 
5.**Deployment**



The application is deployed on **Vercel** for fast and reliable access.
```
🔗 **Live Demo:**
https://stellar-gamma-eight.vercel.app/
```
Feel free to explore the features and functionality of the project.





---

## 📁 Project Structure

```
stellar-escrow/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── analytics/         # Analytics dashboard
│   ├── api/               # API routes
│   ├── cashout/           # Cashout page
│   ├── client/            # Client dashboard
│   ├── disputes/          # Dispute resolution
│   ├── escrow/            # Escrow details
│   ├── freelancer/        # Freelancer dashboard
│   ├── help/              # Help center & FAQ
│   ├── jobs/              # Job marketplace
│   ├── leaderboard/       # Top freelancers
│   ├── login/             # Authentication
│   ├── messages/          # Messaging system
│   ├── notifications/     # Notifications center
│   ├── portfolio/         # Freelancer portfolio
│   ├── profile/           # User profiles
│   ├── saved/             # Saved/bookmarked jobs
│   ├── settings/          # User settings
│   ├── transactions/      # Transaction history
│   └── wallet/            # Wallet management
├── components/            # Reusable React components
│   ├── Navbar.jsx         # Navigation bar
│   ├── JobCard.jsx        # Job display card
│   ├── ReviewModal.jsx    # Rating component
│   ├── WalletButton.jsx   # Wallet connection
│   └── ...
├── lib/                   # Utility libraries
│   ├── disputes.js        # Dispute resolution system
│   ├── messages.js        # Messaging system
│   ├── notifications.js   # Notification system
│   ├── portfolio.js       # Portfolio system
│   ├── prices.js          # Crypto prices service
│   ├── proposals.js       # Bidding system
│   ├── reviews.js         # Rating system
│   ├── savedJobs.js       # Bookmarks system
│   ├── soroban.js         # Smart contract interactions
│   ├── transactions.js    # Transaction history
│   └── usdc.js            # USDC token handling
└── public/                # Static assets
```

---

## 🔄 How Escrow Works

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  1. Client      │     │  2. Funds       │     │  3. Freelancer  │     │  4. Payment     │
│     Posts Job   │ ──▶ │     Locked      │ ──▶ │     Delivers    │ ──▶ │     Released    │
│                 │     │   (Escrow)      │     │                 │     │                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘     └─────────────────┘
```

1. **Client Posts Job** → Creates job with budget and requirements
2. **Funds Locked** → USDC deposited into smart contract escrow
3. **Freelancer Accepts** → Work begins with guaranteed payment
4. **Work Submitted** → Freelancer submits deliverables
5. **Client Approves** → Funds released to freelancer (minus 5% platform fee)

---

## 📱 Pages Overview

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Landing page with platform overview |
| Login | `/login` | Wallet connection and role selection |
| Client Dashboard | `/client/dashboard` | Post jobs, manage projects |
| Freelancer Dashboard | `/freelancer/dashboard` | Find and complete work |
| Job Marketplace | `/jobs` | Browse all available jobs |
| Wallet | `/wallet` | Balance and crypto prices |
| Transactions | `/transactions` | Blockchain transaction history |
| Analytics | `/analytics` | Platform statistics and charts |
| Messages | `/messages` | Client-freelancer communication |
| Notifications | `/notifications` | Activity alerts |
| Profile | `/profile` | User profile and reviews |
| Portfolio | `/portfolio` | Freelancer work showcase |
| Saved Jobs | `/saved` | Bookmarked jobs |
| Disputes | `/disputes` | Dispute resolution center |
| Leaderboard | `/leaderboard` | Top rated freelancers |
| Settings | `/settings` | Account preferences |
| About | `/about` | Project information |
| Help | `/help` | FAQ and support |

---

## 🎨 Design Features

- **Dark Crypto Theme** - Modern dark mode with neon accents
- **Glassmorphism** - Frosted glass UI effects
- **Neon Glow Effects** - Vibrant cyan and purple highlights
- **Blockchain-Native** - Transaction hashes, wallet addresses, network status
- **Responsive Design** - Works on all screen sizes
- **Smooth Animations** - Slide-up, fade-in, pulse effects

---

## 👥 Team

- **Project Lead** - Alex Johnson
- **Blockchain Developer** - Sarah Chen  
- **Frontend Developer** - Michael Brown
- **UI/UX Designer** - Emily Davis

---

## 📄 License

This project is created for educational purposes as a university project.

---

## 🙏 Acknowledgments

- Stellar Development Foundation
- Next.js Team
- OpenAI (Claude AI assistance)

---

**Built with ❤️ for the Stellar Ecosystem**

```
 _____ _       _ _             _____                           
/  ___| |     | | |           |  ___|                          
\ `--.| |_ ___| | | __ _ _ __ | |__ ___  ___ _ __ _____      __
 `--. \ __/ _ \ | |/ _` | '__||  __/ __|/ __| '__/ _ \ \ /\ / /
/\__/ / ||  __/ | | (_| | |   | |__\__ \ (__| | | (_) \ V  V / 
\____/ \__\___|_|_|\__,_|_|   \____/___/\___|_|  \___/ \_/\_/  
```
