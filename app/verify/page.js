'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ethers } from 'ethers';
import { contractABI } from '../../utils/web3';
import { fetchMetadataFromIPFS, getIPFSGatewayURL } from '../../utils/ipfs';
import QRCodeComponent from '../../components/QRCode';

function VerifyContent() {
  const searchParams = useSearchParams();
  const [searchInput, setSearchInput] = useState('');
  const [certificate, setCertificate] = useState(null);
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const tokenIdFromURL = searchParams.get('tokenId');
    const addressFromURL = searchParams.get('address');

    if (tokenIdFromURL) {
      setSearchInput(tokenIdFromURL);
      verifyCertificate(tokenIdFromURL);
    } else if (addressFromURL) {
      setSearchInput(addressFromURL);
      verifyCertificate(addressFromURL);
    }
  }, [searchParams]);

  const verifyCertificate = async (input) => {
    if (!input || input.trim() === '') {
      setError('Please enter a Token ID or Wallet Address');
      return;
    }

    setLoading(true);
    setError('');
    setCertificate(null);
    setMetadata(null);

    try {
      const provider = new ethers.JsonRpcProvider(
        process.env.NEXT_PUBLIC_POLYGON_AMOY_RPC
      );

      const contract = new ethers.Contract(
        process.env.NEXT_PUBLIC_CONTRACT_ADDRESS,
        contractABI,
        provider
      );

      // Check if input is a wallet address or token ID
      const isAddress = ethers.isAddress(input);

      if (isAddress) {
        // Search by wallet address
        const tokenIds = await contract.getCertificatesByOwner(input);

        if (tokenIds.length === 0) {
          setError('No certificates found for this wallet address');
          return;
        }

        // For simplicity, show the first certificate
        // In production, you might want to show all certificates
        const tokenId = tokenIds[0];
        await fetchCertificateData(contract, tokenId);
      } else {
        // Search by token ID
        const tokenId = parseInt(input);

        if (isNaN(tokenId)) {
          setError('Invalid Token ID or Wallet Address');
          return;
        }

        await fetchCertificateData(contract, tokenId);
      }
    } catch (error) {
      console.error('Error verifying certificate:', error);
      
      if (error.message.includes('Certificate does not exist')) {
        setError('Certificate not found. Please check the Token ID or Wallet Address.');
      } else {
        setError('Failed to verify certificate. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchCertificateData = async (contract, tokenId) => {
    try {
      // Get certificate data from contract
      const certData = await contract.getCertificate(tokenId);
      const tokenURI = await contract.tokenURI(tokenId);
      const isValid = await contract.isValidCertificate(tokenId);

      const certificateInfo = {
        tokenId: tokenId.toString(),
        studentName: certData.studentName,
        courseName: certData.courseName,
        grade: certData.grade,
        issueDate: new Date(Number(certData.issueDate) * 1000).toLocaleDateString(),
        issuer: certData.issuer,
        owner: certData.owner,
        revoked: certData.revoked,
        isValid: isValid,
        tokenURI: tokenURI,
      };

      setCertificate(certificateInfo);

      // Fetch metadata from IPFS
      try {
        const metadataFromIPFS = await fetchMetadataFromIPFS(tokenURI);
        setMetadata(metadataFromIPFS);
      } catch (error) {
        console.error('Error fetching metadata from IPFS:', error);
        // Continue even if IPFS fetch fails
      }
    } catch (error) {
      throw error;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    verifyCertificate(searchInput);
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
            <div className="flex space-x-4">
              <Link href="/issue" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md font-medium">
                Issue Certificate
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            ✅ Verify Certificate
          </h1>
          <p className="text-xl text-gray-600">
            Enter a Token ID or Wallet Address to verify authenticity
          </p>
        </div>

        {/* Search Form */}
        <div className="card mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">
                Token ID or Wallet Address
              </label>
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Enter Token ID (e.g., 0) or Wallet Address (0x...)"
                className="input-field"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                You can search by Token ID or the recipient's wallet address
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full text-lg"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></span>
                  Verifying...
                </span>
              ) : (
                '🔍 Verify Certificate'
              )}
            </button>
          </form>

          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800">❌ {error}</p>
            </div>
          )}
        </div>

        {/* Certificate Display */}
        {certificate && (
          <div className="space-y-6">
            {/* Validation Status */}
            <div
              className={`card ${
                certificate.isValid && !certificate.revoked
                  ? 'bg-green-50 border-green-200'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              <div className="text-center">
                <div className="text-5xl mb-3">
                  {certificate.isValid && !certificate.revoked ? '✅' : '❌'}
                </div>
                <h2 className="text-2xl font-bold mb-2">
                  {certificate.isValid && !certificate.revoked
                    ? 'Certificate is Valid'
                    : 'Certificate is Invalid or Revoked'}
                </h2>
                <p className={certificate.isValid && !certificate.revoked ? 'text-green-700' : 'text-red-700'}>
                  {certificate.isValid && !certificate.revoked
                    ? 'This certificate is authentic and verified on the blockchain'
                    : 'This certificate has been revoked or is not valid'}
                </p>
              </div>
            </div>

            {/* Certificate Image */}
            {metadata && metadata.image && (
              <div className="card">
                <h3 className="text-xl font-bold mb-4 text-center">Certificate Image</h3>
                <div className="flex justify-center">
                  <img
                    src={getIPFSGatewayURL(metadata.image)}
                    alt="Certificate"
                    className="max-w-full h-auto rounded-lg shadow-lg"
                  />
                </div>
              </div>
            )}

            {/* Certificate Details */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Certificate Details</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Token ID</p>
                  <p className="font-mono font-semibold text-lg">{certificate.tokenId}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Student Name</p>
                  <p className="font-semibold text-lg">{certificate.studentName}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Course Name</p>
                  <p className="font-semibold text-lg">{certificate.courseName}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Grade</p>
                  <p className="font-semibold text-lg">{certificate.grade}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Issue Date</p>
                  <p className="font-semibold text-lg">{certificate.issueDate}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <p className={`font-semibold text-lg ${certificate.revoked ? 'text-red-600' : 'text-green-600'}`}>
                    {certificate.revoked ? 'Revoked' : 'Active'}
                  </p>
                </div>
              </div>
            </div>

            {/* Blockchain Information */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Blockchain Information</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Owner Address</p>
                  <a
                    href={`https://amoy.polygonscan.com/address/${certificate.owner}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-primary-600 hover:text-primary-700 break-all"
                  >
                    {certificate.owner}
                  </a>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Issuer Address</p>
                  <a
                    href={`https://amoy.polygonscan.com/address/${certificate.issuer}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-primary-600 hover:text-primary-700 break-all"
                  >
                    {certificate.issuer}
                  </a>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Contract Address</p>
                  <a
                    href={`https://amoy.polygonscan.com/address/${process.env.NEXT_PUBLIC_CONTRACT_ADDRESS}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-primary-600 hover:text-primary-700 break-all"
                  >
                    {process.env.NEXT_PUBLIC_CONTRACT_ADDRESS}
                  </a>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Token URI (IPFS)</p>
                  <a
                    href={getIPFSGatewayURL(certificate.tokenURI)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-primary-600 hover:text-primary-700 break-all text-sm"
                  >
                    {certificate.tokenURI}
                  </a>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="card text-center">
              <h3 className="text-xl font-bold mb-4">Share Certificate</h3>
              <p className="text-gray-600 mb-4">Scan this QR code to verify the certificate</p>
              <div className="inline-block bg-gray-50 p-6 rounded-lg">
                <QRCodeComponent tokenId={certificate.tokenId} />
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Share this URL: {window.location.origin}/verify?tokenId={certificate.tokenId}
              </p>
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-8 card bg-blue-50">
          <h3 className="text-lg font-bold text-blue-900 mb-3">ℹ️ Verification Guide</h3>
          <ul className="list-disc list-inside space-y-2 text-blue-800 text-sm">
            <li>Enter the Token ID from the certificate to verify it</li>
            <li>Or enter the recipient's wallet address to see all their certificates</li>
            <li>Valid certificates will show a green checkmark ✅</li>
            <li>Revoked or invalid certificates will show a red cross ❌</li>
            <li>All data is stored immutably on the Polygon blockchain</li>
            <li>Certificate images and metadata are stored on IPFS</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function VerifyCertificate() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center min-h-screen">Loading...</div>}>
      <VerifyContent />
    </Suspense>
  );
}
