# Blockchain-Based Verified Digital Credential System

A full-stack Web3 application for issuing and verifying blockchain-based certificates as NFTs on the Polygon Amoy Testnet.

## 🌟 Features

- **Smart Contract**: Solidity ERC-721 NFT contract with role-based access control
- **IPFS Storage**: Decentralized storage via Pinata for certificate images and metadata
- **Admin Dashboard**: Issue certificates with metadata (Student Name, Course, Grade)
- **Public Verification**: Verify certificates by Token ID or Wallet Address
- **QR Code Generation**: Downloadable QR codes for easy certificate sharing
- **MetaMask Integration**: Seamless wallet connection and transaction signing
- **Polygon Amoy Testnet**: Free deployment and testing environment

## 🛠️ Technology Stack

- **Smart Contract**: Solidity 0.8.24 (OpenZeppelin ERC-721)
- **Blockchain**: Polygon Amoy Testnet
- **Development Framework**: Hardhat
- **Frontend**: Next.js 14 (App Router)
- **Blockchain Library**: Ethers.js v6
- **Styling**: Tailwind CSS
- **Storage**: IPFS via Pinata
- **Wallet**: MetaMask

## 📋 Prerequisites

Before you begin, ensure you have:

1. **Node.js** (v20 or higher)
   ```bash
   node --version
   ```

2. **MetaMask** browser extension installed
   - Download: https://metamask.io/download/

3. **Test MATIC** tokens from Polygon Amoy Faucet
   - Get free test MATIC: https://faucet.polygon.technology/

4. **Pinata Account** (Free)
   - Sign up: https://www.pinata.cloud/
   - Get your API keys from the dashboard

## 🚀 Installation & Setup

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and fill in your credentials:
   ```env
   # Leave this empty for now (will     be filled after deployment)
   NEXT_PUBLIC_CONTRACT_ADDRESS=

   # Polygon Amoy RPC (default provided)
   NEXT_PUBLIC_POLYGON_AMOY_RPC=https://rpc-amoy.polygon.technology
   NEXT_PUBLIC_CHAIN_ID=80002

   # Your wallet private key (for deployment only - KEEP SECRET!)
   PRIVATE_KEY=987712a10a63206255e026d86c5ccf4ae89c525b0216892419e568c156d6cc91

   # Pinata API credentials (from https://pinata.cloud)
   NEXT_PUBLIC_PINATA_API_KEY=b71fa911f1e1d55e72cb
   NEXT_PUBLIC_PINATA_SECRET_KEY=b985e1349305d662a0a5226f3fd117348beee9cf6c620a020952a0c4b5b9737e
   PINATA_JWT=your_pinata_jwt_token
   ```

**⚠️ IMPORTANT**: Never commit your `.env` file to Git!

### Step 3: Get Test MATIC

1. Go to [Polygon Faucet](https://faucet.polygon.technology/)
2. Select "Polygon Amoy" network
3. Enter your MetaMask wallet address
4. Receive free test MATIC tokens

### Step 4: Compile Smart Contract

```bash
npm run compile
```

### Step 5: Deploy to Polygon Amoy Testnet

```bash
npm run deploy
```

This will:
- Deploy the DigitalCredential contract
- Save the contract address to `.env`
- Generate ABI file for the frontend
- Show you the contract address and transaction details

**Save the contract address** - you'll need it for verification!

### Step 6: Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage Guide

### For Certificate Issuers (Admin)

1. **Connect Wallet**
   - Click "Connect Wallet" button
   - Approve MetaMask connection
   - Ensure you're on Polygon Amoy Testnet

2. **Issue a Certificate**
   - Go to "Issue Certificate" page
   - Fill in:
     - Recipient's wallet address
     - Student name
     - Course name
     - Grade
     - Upload certificate image
   - Click "Mint Certificate"
   - Confirm transaction in MetaMask
   - Wait for confirmation (10-30 seconds)
   - Receive Token ID and QR code

3. **Save Certificate Details**
   - Token ID
   - Transaction hash
   - QR code (download it!)

### For Certificate Verification (Public)

1. **Verify by Token ID**
   - Go to "Verify Certificate" page
   - Enter the Token ID
   - Click "Verify Certificate"
   - View certificate details

2. **Verify by Wallet Address**
   - Enter recipient's wallet address
   - View all certificates owned by that address

3. **Scan QR Code**
   - Use any QR code scanner
   - Opens verification page directly

## 📁 Project Structure

```
Blockchain/
├── contracts/              # Solidity smart contracts
│   └── DigitalCredential.sol
├── scripts/                # Deployment scripts
│   └── deploy.js
├── test/                   # Contract tests
│   └── DigitalCredential.test.js
├── app/                    # Next.js pages
│   ├── page.js            # Home page
│   ├── issue/             # Issue certificate page
│   │   └── page.js
│   ├── verify/            # Verify certificate page
│   │   └── page.js
│   ├── layout.js          # Root layout
│   └── globals.css        # Global styles
├── components/             # React components
│   └── QRCode.js          # QR code generator
├── utils/                  # Utility functions
│   ├── web3.js            # Web3/Ethers.js helpers
│   └── ipfs.js            # IPFS/Pinata helpers
├── hardhat.config.js       # Hardhat configuration
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── package.json
└── .env                    # Environment variables (DO NOT COMMIT)
```

## 🧪 Testing

Run the smart contract tests:

```bash
npm run test
```

## 🔐 Security Best Practices

1. **Never share your private key** - Keep it in `.env` and never commit it
2. **Test thoroughly** - Use testnet before mainnet deployment
3. **Verify contracts** - Use Polygonscan verification
4. **Limit issuers** - Only authorize trusted addresses
5. **Monitor gas fees** - Set appropriate gas limits

## 🔗 Important Links

- **Polygon Amoy Explorer**: https://amoy.polygonscan.com/
- **Polygon Faucet**: https://faucet.polygon.technology/
- **MetaMask**: https://metamask.io/
- **Pinata**: https://www.pinata.cloud/
- **IPFS Gateway**: https://gateway.pinata.cloud/ipfs/

## 🎓 Smart Contract Functions

### For Issuers

- `mintCertificate()` - Issue a new certificate NFT
- `revokeCertificate()` - Revoke an existing certificate

### For Anyone

- `getCertificate(tokenId)` - Get certificate details
- `isValidCertificate(tokenId)` - Check if certificate is valid
- `getCertificatesByOwner(address)` - Get all certificates for an address
- `tokenURI(tokenId)` - Get IPFS URI for certificate metadata

### For Owner

- `authorizeIssuer(address)` - Grant issuer permission
- `revokeIssuer(address)` - Remove issuer permission

## 🐛 Troubleshooting

### "Insufficient funds" error
- Get more test MATIC from the faucet

### "User rejected transaction"
- Click "Confirm" in MetaMask

### "Wrong network"
- Switch to Polygon Amoy in MetaMask

### "IPFS upload failed"
- Check your Pinata API credentials
- Ensure image is under 10MB

### Contract not deployed
- Run `npm run deploy` first
- Check `.env` has contract address

## 📝 License

MIT License - feel free to use this for your BTech project!

## 🙏 Acknowledgments

- OpenZeppelin for secure smart contract standards
- Polygon for the Amoy testnet
- Pinata for IPFS hosting
- Next.js team for the amazing framework

## 🚀 Next Steps (Future Enhancements)

1. **Batch Minting**: Issue multiple certificates at once
2. **NFT Marketplace**: Allow certificate trading
3. **Email Notifications**: Send certificates via email
4. **Mobile App**: React Native app for mobile verification
5. **Multi-language Support**: Internationalization
6. **Certificate Templates**: Pre-designed certificate layouts
7. **Analytics Dashboard**: Track issued certificates

---

**Built with ❤️ for Web3 Education**

Need help? Create an issue or contact the developer!
