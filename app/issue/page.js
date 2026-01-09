'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { connectWallet, getContract, checkIfAuthorizedIssuer } from '../../utils/web3';
import { uploadImageToIPFS, createAndUploadMetadata } from '../../utils/ipfs';
import QRCodeComponent from '../../components/QRCode';

export default function IssueCertificate() {
  const [walletAddress, setWalletAddress] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState('');
  const [tokenId, setTokenId] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    recipientAddress: '',
    studentName: '',
    courseName: '',
    grade: '',
    certificateImage: null,
  });

  const [imagePreview, setImagePreview] = useState('');
  const [uploadProgress, setUploadProgress] = useState('');

  useEffect(() => {
    checkWalletConnection();
  }, []);

  const checkWalletConnection = async () => {
    if (typeof window !== 'undefined' && window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
          const authorized = await checkIfAuthorizedIssuer(accounts[0]);
          setIsAuthorized(authorized);
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error);
      }
    }
  };

  const handleConnectWallet = async () => {
    try {
      setLoading(true);
      const address = await connectWallet();
      setWalletAddress(address);
      
      const authorized = await checkIfAuthorizedIssuer(address);
      setIsAuthorized(authorized);
      
      if (!authorized) {
        alert('⚠️ Your wallet is not authorized to issue certificates. Please contact the contract owner.');
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
      alert('Failed to connect wallet. Please make sure MetaMask is installed.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('Image size should be less than 10MB');
        return;
      }

      setFormData((prev) => ({
        ...prev,
        certificateImage: file,
      }));

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!walletAddress) {
      alert('Please connect your wallet first');
      return;
    }

    if (!isAuthorized) {
      alert('You are not authorized to issue certificates');
      return;
    }

    if (!formData.certificateImage) {
      alert('Please upload a certificate image');
      return;
    }

    try {
      setLoading(true);
      setShowSuccess(false);
      setTxHash('');
      setTokenId(null);

      // Step 1: Upload image to IPFS
      setUploadProgress('Uploading certificate image to IPFS...');
      const imageHash = await uploadImageToIPFS(formData.certificateImage);
      console.log('Image uploaded to IPFS:', imageHash);

      // Step 2: Create and upload metadata to IPFS
      setUploadProgress('Creating metadata and uploading to IPFS...');
      const tokenURI = await createAndUploadMetadata(
        {
          studentName: formData.studentName,
          courseName: formData.courseName,
          grade: formData.grade,
          recipientAddress: formData.recipientAddress,
        },
        imageHash
      );
      console.log('Metadata uploaded to IPFS:', tokenURI);

      // Step 3: Mint NFT on blockchain
      setUploadProgress('Minting certificate on blockchain... (Please confirm in MetaMask)');
      const contract = await getContract();
      
      const tx = await contract.mintCertificate(
        formData.recipientAddress,
        formData.studentName,
        formData.courseName,
        formData.grade,
        tokenURI
      );

      setUploadProgress('Waiting for transaction confirmation...');
      const receipt = await tx.wait();
      
      // Extract tokenId from the event logs
      const event = receipt.logs.find(log => {
        try {
          const parsed = contract.interface.parseLog(log);
          return parsed.name === 'CertificateMinted';
        } catch {
          return false;
        }
      });

      let mintedTokenId = null;
      if (event) {
        const parsed = contract.interface.parseLog(event);
        mintedTokenId = parsed.args.tokenId.toString();
      }

      setTxHash(receipt.hash);
      setTokenId(mintedTokenId);
      setShowSuccess(true);
      setUploadProgress('');

      // Reset form
      setFormData({
        recipientAddress: '',
        studentName: '',
        courseName: '',
        grade: '',
        certificateImage: null,
      });
      setImagePreview('');

      console.log('Certificate minted successfully!');
    } catch (error) {
      console.error('Error minting certificate:', error);
      alert(`Failed to mint certificate: ${error.message}`);
      setUploadProgress('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-primary-600">
              🎓 Digital Credentials
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/verify" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md font-medium">
                Verify Certificate
              </Link>
              {!walletAddress ? (
                <button
                  onClick={handleConnectWallet}
                  disabled={loading}
                  className="btn-primary"
                >
                  {loading ? 'Connecting...' : 'Connect Wallet'}
                </button>
              ) : (
                <div className="flex items-center space-x-2">
                  <div className="text-sm">
                    <div className="font-semibold text-gray-700">
                      {isAuthorized ? '✅ Authorized Issuer' : '⚠️ Not Authorized'}
                    </div>
                    <div className="text-gray-500 font-mono">
                      {walletAddress.substring(0, 6)}...{walletAddress.substring(38)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🔐 Issue Certificate
          </h1>
          <p className="text-xl text-gray-600">
            Mint a blockchain-verified certificate as an NFT
          </p>
        </div>

        {/* Success Message */}
        {showSuccess && tokenId && (
          <div className="card bg-green-50 border-green-200 mb-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-green-800 mb-2">
                Certificate Minted Successfully!
              </h3>
              <p className="text-green-700 mb-4">
                Token ID: <span className="font-mono font-bold">{tokenId}</span>
              </p>
              
              <div className="bg-white rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-600 mb-2">Transaction Hash:</p>
                <a
                  href={`https://amoy.polygonscan.com/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 font-mono text-sm break-all"
                >
                  {txHash}
                </a>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">QR Code for Verification:</p>
                <div className="inline-block bg-white p-4 rounded-lg">
                  <QRCodeComponent tokenId={tokenId} />
                </div>
              </div>

              <Link href={`/verify?tokenId=${tokenId}`} className="btn-primary inline-block">
                View Certificate
              </Link>
            </div>
          </div>
        )}

        {/* Form */}
        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Recipient Address */}
            <div>
              <label className="label">
                Recipient Wallet Address *
              </label>
              <input
                type="text"
                name="recipientAddress"
                value={formData.recipientAddress}
                onChange={handleInputChange}
                placeholder="0x..."
                required
                className="input-field"
                pattern="^0x[a-fA-F0-9]{40}$"
                title="Please enter a valid Ethereum address"
              />
              <p className="text-xs text-gray-500 mt-1">
                The wallet address that will receive this certificate NFT
              </p>
            </div>

            {/* Student Name */}
            <div>
              <label className="label">
                Student Name *
              </label>
              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleInputChange}
                placeholder="John Doe"
                required
                className="input-field"
              />
            </div>

            {/* Course Name */}
            <div>
              <label className="label">
                Course Name *
              </label>
              <input
                type="text"
                name="courseName"
                value={formData.courseName}
                onChange={handleInputChange}
                placeholder="Blockchain Development"
                required
                className="input-field"
              />
            </div>

            {/* Grade */}
            <div>
              <label className="label">
                Grade *
              </label>
              <select
                name="grade"
                value={formData.grade}
                onChange={handleInputChange}
                required
                className="input-field"
              >
                <option value="">Select Grade</option>
                <option value="A+">A+</option>
                <option value="A">A</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B">B</option>
                <option value="B-">B-</option>
                <option value="C+">C+</option>
                <option value="C">C</option>
                <option value="Pass">Pass</option>
                <option value="Distinction">Distinction</option>
              </select>
            </div>

            {/* Certificate Image */}
            <div>
              <label className="label">
                Certificate Image *
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                required
                className="input-field"
              />
              <p className="text-xs text-gray-500 mt-1">
                Upload the certificate image (Max 10MB, PNG/JPG recommended)
              </p>
            </div>

            {/* Image Preview */}
            {imagePreview && (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                <p className="text-sm font-semibold text-gray-700 mb-2">Preview:</p>
                <img
                  src={imagePreview}
                  alt="Certificate Preview"
                  className="max-w-full h-auto rounded-lg shadow-md"
                />
              </div>
            )}

            {/* Progress Message */}
            {uploadProgress && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600 mr-3"></div>
                  <p className="text-blue-800">{uploadProgress}</p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !walletAddress || !isAuthorized}
              className="btn-primary w-full text-lg"
            >
              {loading ? 'Processing...' : '🚀 Mint Certificate'}
            </button>

            {!walletAddress && (
              <p className="text-center text-yellow-600 text-sm">
                ⚠️ Please connect your wallet to issue certificates
              </p>
            )}

            {walletAddress && !isAuthorized && (
              <p className="text-center text-red-600 text-sm">
                ⚠️ Your wallet is not authorized to issue certificates
              </p>
            )}
          </form>
        </div>

        {/* Info Section */}
        <div className="mt-8 card bg-blue-50">
          <h3 className="text-lg font-bold text-blue-900 mb-3">ℹ️ How It Works</h3>
          <ol className="list-decimal list-inside space-y-2 text-blue-800 text-sm">
            <li>Connect your MetaMask wallet (must be an authorized issuer)</li>
            <li>Fill in the certificate details and upload the certificate image</li>
            <li>Click "Mint Certificate" - this will upload data to IPFS first</li>
            <li>Confirm the transaction in MetaMask</li>
            <li>Wait for blockchain confirmation (usually 10-30 seconds)</li>
            <li>Receive Token ID and QR code for verification</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
