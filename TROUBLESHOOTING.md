# 🔧 TROUBLESHOOTING: Minting Error Fix

## ❌ Error You're Seeing

```
Failed to mint certificate: could not coalesce error
"code": -32603, "message": "Internal JSON-RPC error."
```

---

## 🎯 Quick Fixes (Try These in Order)

### Fix 1: Check Your MATIC Balance (Most Common Issue)

**Problem:** You don't have enough test MATIC for gas fees.

**Solution:**
1. Open MetaMask
2. Make sure you're on **Polygon Amoy Testnet**
3. Check your balance - you need at least **0.05 MATIC**
4. If balance is low or zero:
   - Go to https://faucet.polygon.technology/
   - Select "Polygon Amoy"
   - Paste your address: `0xEF6910f364B16fba09333C4116C603b3B6961aB8`
   - Click "Submit"
   - Wait 30 seconds
   - Check MetaMask again

**Test MATIC should appear in 30-60 seconds.**

---

### Fix 2: Switch to Correct Network

**Problem:** MetaMask might be on wrong network.

**Solution:**
1. Open MetaMask
2. Click the network dropdown (top left)
3. Select **"Polygon Amoy Testnet"**
4. If you don't see it, add it manually:

```
Network Name: Polygon Amoy Testnet
RPC URL: https://rpc-amoy.polygon.technology
Chain ID: 80002
Currency Symbol: MATIC
Block Explorer: https://amoy.polygonscan.com/
```

---

### Fix 3: Increase Gas Limit in MetaMask

**Problem:** Gas limit too low for complex transaction.

**Solution:**
1. When MetaMask popup appears for minting
2. Click **"Advanced"** or **"Edit"**
3. Change Gas Limit to: **300000** (300k)
4. Click "Confirm"

---

### Fix 4: Clear Transaction Queue

**Problem:** Stuck pending transactions blocking new ones.

**Solution:**
1. Open MetaMask
2. Click on **Activity** tab
3. If you see pending transactions:
   - Click each one
   - Click **"Cancel"** or **"Speed Up"**
4. Wait for transactions to clear
5. Try minting again

---

### Fix 5: Use Different RPC Endpoint

**Problem:** Current RPC endpoint is overloaded or slow.

**Solution:**

Edit your `.env` file and try these alternative RPCs:

```env
# Option 1: Alchemy (Recommended)
NEXT_PUBLIC_POLYGON_AMOY_RPC=https://polygon-amoy.g.alchemy.com/v2/demo

# Option 2: Ankr
NEXT_PUBLIC_POLYGON_AMOY_RPC=https://rpc.ankr.com/polygon_amoy

# Option 3: Public RPC
NEXT_PUBLIC_POLYGON_AMOY_RPC=https://rpc-amoy.polygon.technology
```

After changing, restart your app:
```bash
# Stop the server (Ctrl+C)
npm run dev
```

---

### Fix 6: Update Hardhat Config

**Problem:** Gas price settings in hardhat.config.js might be outdated.

**Solution:**

Open `hardhat.config.js` and update the Amoy network config:

```javascript
amoy: {
  url: process.env.NEXT_PUBLIC_POLYGON_AMOY_RPC || "https://rpc-amoy.polygon.technology",
  accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
  chainId: 80002,
  gasPrice: 50000000000, // Change to 50 gwei (increased)
  gas: 3000000 // Add explicit gas limit
}
```

---

### Fix 7: Reconnect MetaMask

**Problem:** Stale connection between app and wallet.

**Solution:**
1. In your app, disconnect wallet
2. Close MetaMask
3. Reopen MetaMask
4. Refresh the page
5. Connect wallet again
6. Try minting

---

## 🔍 Detailed Diagnosis

### Step 1: Check Your Wallet Balance

```bash
# Open browser console (F12)
# Paste this in console:

const provider = new ethers.BrowserProvider(window.ethereum);
const balance = await provider.getBalance(window.ethereum.selectedAddress);
console.log("Balance:", ethers.formatEther(balance), "MATIC");
```

**You need at least:** 0.05 MATIC

**If balance is 0 or low:** Get test MATIC from faucet!

---

### Step 2: Verify Contract Address

Check if your `.env` has the correct contract address:

```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0x1F9122ee949F18B106Dacf63D35D3D7E6F1ea207
```

Should match what's in `deployments/amoy.json`

---

### Step 3: Check Network Connection

```bash
# In browser console (F12):

const network = await window.ethereum.request({ method: 'eth_chainId' });
console.log("Current Chain ID:", parseInt(network, 16));
```

**Should show:** 80002 (Polygon Amoy)
**If different:** Switch network in MetaMask

---

### Step 4: Test with Lower Gas

Try this temporary fix in your code:

Open `utils/web3.js` and find the `getContract` function. Modify it:

```javascript
export const getContract = async () => {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('MetaMask is not installed');
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS;

  if (!contractAddress) {
    throw new Error('Contract address not configured');
  }

  const contract = new ethers.Contract(contractAddress, contractABI, signer);
  
  // ADD THIS: Override gas settings
  return new Proxy(contract, {
    get(target, prop) {
      if (typeof target[prop] === 'function') {
        return async (...args) => {
          const result = await target[prop](...args, {
            gasLimit: 500000 // Force higher gas limit
          });
          return result;
        };
      }
      return target[prop];
    }
  });
};
```

---

## 🚨 Most Likely Cause: Insufficient MATIC

**This error happens 90% of the time because of low MATIC balance.**

### Quick Test:

1. Open MetaMask
2. Check your balance on Polygon Amoy
3. If it's 0 or very low (less than 0.01 MATIC):

**GET TEST MATIC HERE:**
👉 https://faucet.polygon.technology/

**Your Address:**
```
0xEF6910f364B16fba09333C4116C603b3B6961aB8
```

**Steps:**
1. Go to faucet
2. Select "Polygon Amoy"
3. Paste your address
4. Submit
5. Wait 30 seconds
6. Check MetaMask - should show 0.5 MATIC
7. Try minting again!

---

## ✅ After Getting MATIC

Once you have test MATIC:

1. Refresh your application page
2. Make sure MetaMask shows your MATIC balance
3. Try minting certificate again
4. When MetaMask popup appears:
   - **Estimated Gas Fee:** should show ~0.002 MATIC
   - Click **"Confirm"**
5. Wait 20-30 seconds
6. Success! ✅

---

## 📞 Still Not Working?

### Check These:

1. **Network Status:**
   - Is Polygon Amoy working? Check: https://polygon.technology/blog

2. **RPC Health:**
   - Try different RPC URL (see Fix 5 above)

3. **Contract Status:**
   - View your contract: https://amoy.polygonscan.com/address/0x1F9122ee949F18B106Dacf63D35D3D7E6F1ea207
   - Should show verified contract

4. **Browser Console:**
   - Open F12 → Console tab
   - Look for detailed error messages
   - Share full error for more help

---

## 🎯 Expected Gas Costs

| Action | Gas Used | Cost (MATIC) |
|--------|----------|--------------|
| Mint Certificate | ~200,000 | ~0.001-0.003 |
| Verify Certificate | FREE | 0 (read-only) |
| Revoke Certificate | ~50,000 | ~0.0005 |

**With 0.5 MATIC from faucet, you can mint ~100-200 certificates!**

---

## 💡 Pro Tips

### Tip 1: Always Keep Some MATIC
Keep at least 0.1 MATIC in your wallet for gas fees.

### Tip 2: Use Gas Tracker
Check current gas prices: https://polygonscan.com/gastracker

### Tip 3: Retry During Low Traffic
If errors persist, try during off-peak hours (UTC evening).

### Tip 4: Clear Cache
Sometimes clearing browser cache helps:
- Close app
- Clear cache (Ctrl+Shift+Delete)
- Restart browser
- Try again

---

## 🔄 Complete Reset (Last Resort)

If nothing works, do a complete reset:

```bash
# 1. Stop the server
Ctrl+C

# 2. Clear cache
rm -rf .next
rm -rf node_modules
rm -rf cache
rm -rf artifacts

# 3. Reinstall
npm install

# 4. Recompile
npm run compile

# 5. Restart
npm run dev
```

---

## ✅ Success Checklist

Before minting, verify:

- [ ] MetaMask is installed and unlocked
- [ ] Connected to Polygon Amoy Testnet (Chain ID: 80002)
- [ ] Have at least 0.05 MATIC balance
- [ ] Wallet address matches: 0xEF6910f364B16fba09333C4116C603b3B6961aB8
- [ ] Contract address in .env is correct
- [ ] App is running (npm run dev)
- [ ] No pending transactions in MetaMask
- [ ] RPC endpoint is working

---

## 🎉 Once Fixed

After successful minting, you'll see:

```
✅ Certificate Minted Successfully!
Token ID: 0
Transaction Hash: 0x1234...
[Download QR Code]
```

**This means it worked!**

---

## 📞 Quick Help Commands

```bash
# Check if contract is deployed
npm run compile

# Restart development server
npm run dev

# Run tests
npm run test
```

---

**Most likely issue: Get test MATIC from the faucet and try again!**

**Faucet:** https://faucet.polygon.technology/
**Your Address:** 0xEF6910f364B16fba09333C4116C603b3B6961aB8
