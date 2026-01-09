const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🚀 Starting deployment to Polygon Amoy Testnet...\n");

  // Get the deployer account
  const [deployer] = await hre.ethers.getSigners();
  
  console.log("📝 Deploying contracts with account:", deployer.address);
  
  // Check deployer balance
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", hre.ethers.formatEther(balance), "MATIC\n");

  if (balance === 0n) {
    console.error("❌ ERROR: Insufficient balance. Please get test MATIC from faucet:");
    console.error("   https://faucet.polygon.technology/");
    process.exit(1);
  }

  // Deploy the DigitalCredential contract
  console.log("🔨 Deploying DigitalCredential contract...");
  const DigitalCredential = await hre.ethers.getContractFactory("DigitalCredential");
  
  // Deploy with the deployer as the initial owner
  const digitalCredential = await DigitalCredential.deploy(deployer.address);
  
  await digitalCredential.waitForDeployment();
  
  const contractAddress = await digitalCredential.getAddress();
  console.log("✅ DigitalCredential deployed to:", contractAddress);
  console.log("🔗 View on PolygonScan:", `https://amoy.polygonscan.com/address/${contractAddress}\n`);

  // Verify deployment
  console.log("🔍 Verifying deployment...");
  const owner = await digitalCredential.owner();
  const name = await digitalCredential.name();
  const symbol = await digitalCredential.symbol();
  const totalCertificates = await digitalCredential.getTotalCertificates();
  
  console.log("✅ Contract Name:", name);
  console.log("✅ Contract Symbol:", symbol);
  console.log("✅ Contract Owner:", owner);
  console.log("✅ Total Certificates Minted:", totalCertificates.toString());
  console.log("✅ Deployer is Authorized Issuer:", await digitalCredential.authorizedIssuers(deployer.address));

  // Save deployment information
  const deploymentInfo = {
    network: hre.network.name,
    contractAddress: contractAddress,
    owner: owner,
    deployer: deployer.address,
    blockNumber: await hre.ethers.provider.getBlockNumber(),
    timestamp: new Date().toISOString(),
    chainId: (await hre.ethers.provider.getNetwork()).chainId.toString(),
    contractName: name,
    contractSymbol: symbol,
    explorerUrl: `https://amoy.polygonscan.com/address/${contractAddress}`
  };

  // Save to JSON file
  const deploymentsDir = path.join(__dirname, "../deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir, { recursive: true });
  }

  const deploymentFile = path.join(deploymentsDir, `${hre.network.name}.json`);
  fs.writeFileSync(deploymentFile, JSON.stringify(deploymentInfo, null, 2));
  console.log(`\n💾 Deployment info saved to: ${deploymentFile}`);

  // Update .env file with contract address
  const envPath = path.join(__dirname, "../.env");
  const envExamplePath = path.join(__dirname, "../.env.example");
  
  let envContent = "";
  if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, "utf8");
  } else if (fs.existsSync(envExamplePath)) {
    envContent = fs.readFileSync(envExamplePath, "utf8");
  }

  // Update or add contract address
  if (envContent.includes("NEXT_PUBLIC_CONTRACT_ADDRESS=")) {
    envContent = envContent.replace(
      /NEXT_PUBLIC_CONTRACT_ADDRESS=.*/,
      `NEXT_PUBLIC_CONTRACT_ADDRESS=${contractAddress}`
    );
  } else {
    envContent += `\nNEXT_PUBLIC_CONTRACT_ADDRESS=${contractAddress}\n`;
  }

  fs.writeFileSync(envPath, envContent);
  console.log("✅ Updated .env file with contract address\n");

  // Generate ABI file for frontend
  const artifactPath = path.join(__dirname, "../artifacts/contracts/DigitalCredential.sol/DigitalCredential.json");
  if (fs.existsSync(artifactPath)) {
    const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
    const abiDir = path.join(__dirname, "../abi");
    
    if (!fs.existsSync(abiDir)) {
      fs.mkdirSync(abiDir, { recursive: true });
    }

    const abiPath = path.join(abiDir, "DigitalCredential.json");
    fs.writeFileSync(abiPath, JSON.stringify(artifact.abi, null, 2));
    console.log("📄 ABI exported to:", abiPath);
  }

  console.log("\n" + "=".repeat(70));
  console.log("🎉 DEPLOYMENT SUCCESSFUL!");
  console.log("=".repeat(70));
  console.log("\n📋 NEXT STEPS:");
  console.log("1. Copy this address to your .env file (already done!):");
  console.log(`   NEXT_PUBLIC_CONTRACT_ADDRESS=${contractAddress}`);
  console.log("\n2. Verify the contract on PolygonScan (optional):");
  console.log(`   npx hardhat verify --network amoy ${contractAddress} "${deployer.address}"`);
  console.log("\n3. Get test MATIC from faucet if needed:");
  console.log("   https://faucet.polygon.technology/");
  console.log("\n4. Start your Next.js app:");
  console.log("   npm run dev");
  console.log("\n5. Test minting a certificate from the admin dashboard!");
  console.log("=".repeat(70) + "\n");
}

// Error handling
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ DEPLOYMENT FAILED:");
    console.error(error);
    process.exit(1);
  });
