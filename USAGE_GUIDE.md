# 🎯 PRACTICAL USAGE GUIDE - Complete Example

This guide shows you **exactly** how to use your Blockchain Certificate System with real examples.

---

## 📖 Table of Contents

1. [Initial Setup Example](#initial-setup-example)
2. [Issuing Your First Certificate](#issuing-your-first-certificate)
3. [Verifying a Certificate](#verifying-a-certificate)
4. [Real-World Usage Scenarios](#real-world-usage-scenarios)
5. [Video Demo Script](#video-demo-script)

---

## 🚀 Initial Setup Example

### Step 1: Install and Setup (First Time Only)

```bash
# Open terminal in project folder
cd "C:\Users\ndevr\OneDrive\Desktop\VS Code\IDEA\Blockchain"

# Install all dependencies
npm install
```

**Expected Output:**
```
added 500+ packages in 2m
```

### Step 2: Get Your API Keys

#### A. Get Pinata Keys (for IPFS storage)

1. Go to https://www.pinata.cloud/
2. Click "Sign Up" (free account)
3. After login, go to **API Keys** section
4. Click **"New Key"**
5. Give it a name: "Certificate System"
6. Copy these 3 values:
   - API Key: `abc123...`
   - API Secret: `xyz789...`
   - JWT Token: `eyJhbG...`

#### B. Get MetaMask Private Key

1. Open MetaMask extension
2. Click your account icon → **Account Details**
3. Click **"Export Private Key"**
4. Enter your password
5. **Copy the private key** (starts with 0x...)

⚠️ **NEVER share this with anyone!**

#### C. Get Test MATIC Tokens

1. Go to https://faucet.polygon.technology/
2. Select **"Polygon Amoy"** network
3. Paste your MetaMask address (0x...)
4. Click **"Submit"**
5. Wait 30 seconds
6. Check MetaMask - you should see ~0.1 MATIC

### Step 3: Configure .env File

```bash
# Create .env from template
cp .env.example .env
```

Open `.env` in your editor and fill in:

```env
# Leave empty for now (will be filled after deployment)
NEXT_PUBLIC_CONTRACT_ADDRESS=

# Default values (don't change)
NEXT_PUBLIC_POLYGON_AMOY_RPC=https://rpc-amoy.polygon.technology
NEXT_PUBLIC_CHAIN_ID=80002

# YOUR MetaMask private key (from Step 2B)
PRIVATE_KEY=0xYOUR_PRIVATE_KEY_HERE

# YOUR Pinata keys (from Step 2A)
NEXT_PUBLIC_PINATA_API_KEY=your_api_key_here
NEXT_PUBLIC_PINATA_SECRET_KEY=your_secret_key_here
PINATA_JWT=your_jwt_token_here
```

### Step 4: Deploy Smart Contract

```bash
# Compile the contract
npm run compile
```

**Expected Output:**
```
Compiled 1 Solidity file successfully
```

```bash
# Deploy to Polygon Amoy
npm run deploy
```

**Expected Output:**
```
🚀 Starting deployment to Polygon Amoy Testnet...

📝 Deploying contracts with account: 0x1234...5678
💰 Account balance: 0.1 MATIC

🔨 Deploying DigitalCredential contract...
✅ DigitalCredential deployed to: 0xABCD...EF12
🔗 View on PolygonScan: https://amoy.polygonscan.com/address/0xABCD...EF12

✅ Contract Name: Digital Credential
✅ Contract Symbol: DCRED
✅ Deployer is Authorized Issuer: true

💾 Deployment info saved to: deployments/amoy.json
✅ Updated .env file with contract address

🎉 DEPLOYMENT SUCCESSFUL!
```

**Save this contract address:** `0xABCD...EF12`

### Step 5: Start the Application

```bash
npm run dev
```

**Expected Output:**
```
  ▲ Next.js 14.2.0
  - Local:        http://localhost:3000
  - Network:      http://192.168.1.10:3000

✓ Ready in 2.5s
```

Open your browser and go to: **http://localhost:3000**

---

## 🎓 Issuing Your First Certificate

### Example Scenario: 
**Issue a "Blockchain Development" certificate to yourself for testing**

### Step 1: Open the Application

1. Go to http://localhost:3000
2. You'll see the beautiful landing page
3. Click **"Issue Certificate"** button

### Step 2: Connect Your Wallet

1. Click **"Connect Wallet"** button (top right)
2. MetaMask popup will appear
3. Click **"Next"** → **"Connect"**
4. MetaMask will ask to switch to Polygon Amoy
5. Click **"Switch network"**
6. You should see:
   - ✅ **Authorized Issuer**
   - Your address: `0x1234...5678`

### Step 3: Prepare Certificate Image

**Option A: Use a sample image**
- Download any certificate template from Canva
- Or use any image (graduation photo, logo, etc.)

**Option B: Create a certificate (Recommended)**
1. Go to https://www.canva.com/
2. Search "Certificate template"
3. Choose a free template
4. Customize with:
   - Student Name: "Your Name"
   - Course: "Blockchain Development"
   - Date: "January 2026"
5. Download as PNG

### Step 4: Fill the Form

Here's a **real example**:

```
┌─────────────────────────────────────────────┐
│  Recipient Wallet Address                   │
│  0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb5│ ← Your own address
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  Student Name                               │
│  John Doe                                   │ ← Any name
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  Course Name                                │
│  Blockchain Development Bootcamp            │ ← Course name
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  Grade                                      │
│  A+                                         │ ← Select from dropdown
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  Certificate Image                          │
│  [Choose File] certificate.png              │ ← Upload image
└─────────────────────────────────────────────┘
```

### Step 5: Mint the Certificate

1. Review your form
2. Click **"🚀 Mint Certificate"** button
3. **Progress messages will appear:**

```
⏳ Uploading certificate image to IPFS...
   (10-15 seconds)

⏳ Creating metadata and uploading to IPFS...
   (5-10 seconds)

⏳ Minting certificate on blockchain...
   (MetaMask popup appears)
```

4. **MetaMask popup will show:**
```
┌──────────────────────────────────┐
│  Contract Interaction            │
│  Digital Credential              │
│                                  │
│  Function: mintCertificate       │
│  Gas Fee: ~0.002 MATIC ($0.00)  │
│                                  │
│  [Reject]  [Confirm]            │
└──────────────────────────────────┘
```

5. Click **"Confirm"**

6. Wait for confirmation:
```
⏳ Waiting for transaction confirmation...
   (20-30 seconds)
```

### Step 6: Success! 🎉

You'll see:

```
┌────────────────────────────────────────────┐
│              🎉                            │
│  Certificate Minted Successfully!          │
│                                            │
│  Token ID: 0                               │
│                                            │
│  Transaction Hash:                         │
│  0x1234abcd...                            │
│  [View on PolygonScan]                    │
│                                            │
│  QR Code for Verification:                 │
│  [QR CODE IMAGE]                          │
│  [Download QR Code]                       │
│                                            │
│  [View Certificate]                       │
└────────────────────────────────────────────┘
```

**Important: Save these details!**
- **Token ID**: `0` (this is your first certificate)
- **Transaction Hash**: Click to view on PolygonScan
- **QR Code**: Download it!

---

## ✅ Verifying a Certificate

### Example 1: Verify by Token ID

1. Go to http://localhost:3000
2. Click **"Verify Certificate"**
3. Enter Token ID: `0`
4. Click **"🔍 Verify Certificate"**

**Result:**
```
┌────────────────────────────────────────────┐
│              ✅                            │
│      Certificate is Valid                  │
│                                            │
│  This certificate is authentic and         │
│  verified on the blockchain                │
└────────────────────────────────────────────┘

Certificate Image:
[Your certificate image from IPFS]

Certificate Details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Token ID:        0
Student Name:    John Doe
Course Name:     Blockchain Development Bootcamp
Grade:           A+
Issue Date:      1/9/2026
Status:          Active ✅

Blockchain Information:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Owner Address:   0x742d35...0bEb5 [View]
Issuer Address:  0x1234ab...5678 [View]
Contract:        0xABCD...EF12 [View]
Token URI:       ipfs://Qm... [View]

[Download QR Code]
```

### Example 2: Verify by Wallet Address

1. Go to "Verify Certificate" page
2. Enter wallet address: `0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb5`
3. Click "Verify"
4. **Shows all certificates owned by that address**

### Example 3: Scan QR Code

1. Open your phone's camera
2. Scan the QR code you downloaded
3. Opens: `http://localhost:3000/verify?tokenId=0`
4. Certificate details appear automatically!

---

## 🌍 Real-World Usage Scenarios

### Scenario 1: University Issuing Degrees

**Use Case:** ABC University issues 500 graduation certificates

```javascript
// For each student:
Recipient: 0x{student_wallet}
Student Name: "Alice Johnson"
Course Name: "Bachelor of Computer Science"
Grade: "First Class Honours"
Image: degree-certificate-alice.png
```

**Students receive:**
- NFT in their wallet
- QR code to add to resume
- Permanent blockchain record

**Employers can:**
- Scan QR code on resume
- Verify degree instantly
- See issuer (ABC University)
- Confirm not fake

### Scenario 2: Online Course Completion

**Use Case:** Udemy/Coursera-style platform

```javascript
Recipient: 0x{learner_wallet}
Student Name: "Bob Smith"
Course Name: "Full Stack Web Development"
Grade: "Completed"
Image: course-completion-certificate.png
```

**Benefits:**
- Tamper-proof record
- Shareable on LinkedIn
- Cannot be faked
- Permanent portfolio proof

### Scenario 3: Professional Certifications

**Use Case:** Microsoft/AWS/Google certifications

```javascript
Recipient: 0x{professional_wallet}
Student Name: "Carol White"
Course Name: "AWS Certified Solutions Architect"
Grade: "Pass"
Image: aws-certification.png
```

**Professionals can:**
- Add to digital resume
- Share QR in email signature
- Prove credentials in interviews
- Employers verify instantly

---

## 🎬 Video Demo Script (For Presentations)

### 30-Second Demo

**[Screen 1 - Home Page]** (5 seconds)
> "This is a blockchain-based certificate system that issues tamper-proof digital credentials as NFTs."

**[Screen 2 - Issue Certificate]** (10 seconds)
> "As an authorized issuer, I'll create a certificate. I enter the student details, upload the certificate image, and click mint."
> *[Fill form quickly, click mint]*

**[Screen 3 - MetaMask]** (5 seconds)
> "The system uploads to IPFS, then creates an NFT on Polygon blockchain."
> *[Confirm transaction]*

**[Screen 4 - Success + QR]** (5 seconds)
> "Certificate minted! Token ID zero. Here's a QR code that anyone can scan to verify."

**[Screen 5 - Verify]** (5 seconds)
> "Let me verify it. Enter token ID... and we can see all the details, including the blockchain proof. This cannot be faked."

### 2-Minute Detailed Demo

**Opening** (15 seconds)
> "Traditional certificates can be forged. This blockchain solution makes credentials tamper-proof and instantly verifiable."

**Architecture** (20 seconds)
> "The system has three layers: A Solidity smart contract on Polygon stores ownership. IPFS stores the certificate images permanently. And a Next.js frontend provides the interface."

**Issuance Demo** (30 seconds)
> "Let me issue a certificate. Connect MetaMask... fill in student details... upload the certificate image... and mint. This uploads to IPFS first, getting a permanent hash. Then it mints an ERC-721 NFT on the blockchain. The transaction is confirmed in 20 seconds."

**QR Code Feature** (15 seconds)
> "Each certificate gets a unique QR code. Print this on a resume, and employers can scan it to verify instantly."

**Verification Demo** (25 seconds)
> "Anyone can verify. Enter the token ID... and here's the certificate. We can see: the image from IPFS, all details, the issue date, owner address, issuer address. Everything is on the blockchain. Click any link to see the transaction on PolygonScan."

**Closing** (15 seconds)
> "This system is deployed on Polygon testnet for free. It uses OpenZeppelin security standards, and costs zero dollars to run. Perfect for educational institutions, course platforms, or any certification body."

---

## 🎯 Quick Reference Commands

```bash
# Start development server
npm run dev

# Compile contracts
npm run compile

# Deploy to testnet
npm run deploy

# Run tests
npm run test

# Build for production
npm run build
```

---

## 💡 Pro Tips

### Tip 1: Test with Your Own Address First
Always issue your first certificate to your own wallet address for testing.

### Tip 2: Save Token IDs
Keep a spreadsheet of:
- Token ID
- Student Name
- Issue Date
- Transaction Hash

### Tip 3: Download QR Codes
Save all QR codes for students to add to resumes.

### Tip 4: Use Good Images
- PNG or JPG format
- Minimum 1000x700 pixels
- Under 5MB for fast upload
- Professional design

### Tip 5: Batch Issuance
For multiple certificates, create a script or issue one by one. Each takes ~30 seconds.

---

## 📊 Expected Timings

| Action | Time |
|--------|------|
| Form filling | 1 minute |
| Image upload to IPFS | 10-15 seconds |
| Metadata upload | 5-10 seconds |
| Blockchain confirmation | 20-30 seconds |
| **Total per certificate** | **~2 minutes** |

---

## 🆘 Common Issues & Solutions

### Issue: "Insufficient funds"
**Solution:** Get more test MATIC from faucet

### Issue: "Transaction failed"
**Solution:** Increase gas limit in MetaMask, try again

### Issue: "IPFS upload failed"
**Solution:** Check Pinata API keys in .env

### Issue: "Not authorized issuer"
**Solution:** Only the deployer wallet can mint initially. Use same wallet that deployed the contract.

### Issue: "Image too large"
**Solution:** Compress image to under 5MB using online tools

---

## ✅ Success Checklist

After following this guide, you should be able to:

- [ ] Deploy the smart contract
- [ ] Connect MetaMask wallet
- [ ] Issue a certificate
- [ ] See transaction on PolygonScan
- [ ] Download QR code
- [ ] Verify certificate by Token ID
- [ ] Verify certificate by wallet address
- [ ] Scan QR code with phone

---

## 🎓 For BTech Demo

### Recommended Demo Flow:

1. **Show home page** (10 sec)
2. **Explain architecture** (20 sec)
3. **Issue certificate live** (60 sec)
4. **Show QR code** (10 sec)
5. **Verify certificate** (20 sec)
6. **Show PolygonScan** (20 sec)
7. **Q&A** (remaining time)

### Key Points to Mention:

- ✅ Deployed on Polygon blockchain
- ✅ Uses ERC-721 NFT standard
- ✅ IPFS for decentralized storage
- ✅ Zero cost using testnet
- ✅ Cannot be forged or altered
- ✅ Anyone can verify instantly
- ✅ QR code for physical sharing

---

## 🚀 Ready to Use!

**Your application is now ready to issue and verify certificates!**

**Next Steps:**
1. Issue your first test certificate
2. Verify it works
3. Show to your professors/friends
4. Add to your portfolio
5. Deploy to production (optional)

**Good luck! 🎉**
