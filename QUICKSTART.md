# 🎓 Quick Start Guide

## 📚 Complete Setup in 10 Minutes

### 1️⃣ Initial Setup (2 minutes)

```bash
# Install dependencies
npm install

# Create your .env file
cp .env.example .env
```

### 2️⃣ Get Your API Keys (3 minutes)

**A. Pinata (for IPFS storage)**
1. Go to https://www.pinata.cloud/
2. Sign up for free account
3. Go to API Keys section
4. Create new API key
5. Copy API Key, Secret Key, and JWT
6. Paste into `.env` file

**B. MetaMask Private Key (for deployment)**
1. Open MetaMask
2. Click account menu → Account Details
3. Click "Export Private Key"
4. Enter password
5. Copy private key (KEEP SECRET!)
6. Paste into `.env` as `PRIVATE_KEY`

### 3️⃣ Get Test MATIC (2 minutes)

1. Go to https://faucet.polygon.technology/
2. Select "Polygon Amoy"
3. Enter your MetaMask address
4. Click "Submit"
5. Wait for confirmation (30 seconds)

### 4️⃣ Deploy & Run (3 minutes)

```bash
# Compile smart contract
npm run compile

# Deploy to Polygon Amoy
npm run deploy

# Start the app
npm run dev
```

Visit http://localhost:3000 🎉

---

## 🎯 Your First Certificate

### Issue a Certificate

1. Click "Connect Wallet"
2. Go to "Issue Certificate"
3. Fill the form:
   - **Recipient Address**: Your own address (for testing)
   - **Student Name**: Your name
   - **Course**: "Blockchain Development"
   - **Grade**: "A+"
   - **Upload**: Any certificate image (or create one in Canva)
4. Click "Mint Certificate"
5. Confirm in MetaMask
6. Wait 20 seconds
7. Save your Token ID!

### Verify Your Certificate

1. Go to "Verify Certificate"
2. Enter your Token ID
3. See your certificate verified on blockchain! ✅

---

## 💡 Pro Tips

### Creating a Certificate Image

Use **Canva.com** (free):
1. Search "Certificate template"
2. Customize with student info
3. Download as PNG
4. Upload when minting

### Sharing Certificates

1. After minting, download the QR code
2. Add QR code to your resume/portfolio
3. Employers can scan to verify instantly!

### Portfolio Showcase

Add to your GitHub README:
```markdown
🎓 **Blockchain Certificate System**
- Deployed on Polygon Amoy
- Contract: [View on PolygonScan](https://amoy.polygonscan.com/address/YOUR_CONTRACT)
- Live Demo: [Your Vercel URL]
```

---

## 🚨 Common Issues & Fixes

### ❌ "Insufficient funds"
**Fix**: Get more test MATIC from faucet

### ❌ "Wrong network"
**Fix**: MetaMask → Switch to "Polygon Amoy"

### ❌ "IPFS upload failed"
**Fix**: Check Pinata API keys in `.env`

### ❌ "Transaction failed"
**Fix**: Increase gas limit in MetaMask

---

## 📱 Demo for BTech Project Presentation

### 30-Second Demo Script

1. **Show Home Page**
   - "This is a blockchain-based certificate system"
   
2. **Issue Certificate**
   - "I'll issue a certificate as an NFT"
   - Fill form and mint
   
3. **Show QR Code**
   - "Each certificate gets a unique QR code"
   
4. **Verify**
   - Scan QR code
   - "Anyone can verify authenticity on blockchain"
   
5. **Show PolygonScan**
   - "All data is immutably stored on Polygon"

---

## 🎓 For Your BTech Report

### Key Features to Highlight

✅ **Blockchain Technology**: Immutable certificate records
✅ **Smart Contracts**: Automated verification
✅ **IPFS Storage**: Decentralized file storage
✅ **NFT Standard**: ERC-721 compliance
✅ **Web3 Integration**: MetaMask connectivity
✅ **QR Code Verification**: Easy sharing
✅ **Role-Based Access**: Authorized issuers only

### Technical Stack

- **Frontend**: Next.js 14, React, Tailwind CSS
- **Smart Contract**: Solidity 0.8.24
- **Blockchain**: Polygon Amoy Testnet
- **Storage**: IPFS (Pinata)
- **Library**: Ethers.js v6

---

## 🌐 Deploy to Production (Vercel)

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git push origin main

# Deploy on Vercel
1. Go to vercel.com
2. Import your GitHub repo
3. Add environment variables from .env
4. Deploy!
```

---

## 📞 Need Help?

- Check the main README.md
- Review the code comments
- Test with sample data first
- Use testnet before mainnet!

**Good luck with your BTech project! 🚀**
