import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary-600">
                🎓 Digital Credentials
              </h1>
            </div>
            <div className="flex space-x-4">
              <Link href="/issue" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md font-medium">
                Issue Certificate
              </Link>
              <Link href="/verify" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md font-medium">
                Verify Certificate
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-extrabold text-gray-900 mb-6">
            Blockchain-Verified
            <span className="block text-primary-600 mt-2">Digital Credentials</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Issue and verify tamper-proof certificates stored on the Polygon blockchain. 
            Powered by NFT technology and IPFS for permanent, decentralized storage.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex justify-center space-x-4">
            <Link href="/issue" className="btn-primary text-lg">
              🔐 Issue Certificate
            </Link>
            <Link href="/verify" className="btn-secondary text-lg">
              ✅ Verify Certificate
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="card text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold mb-2">Secure & Immutable</h3>
            <p className="text-gray-600">
              Certificates stored on blockchain cannot be altered or forged
            </p>
          </div>

          <div className="card text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">Instant Verification</h3>
            <p className="text-gray-600">
              Verify authenticity instantly with Token ID or wallet address
            </p>
          </div>

          <div className="card text-center">
            <div className="text-4xl mb-4">🌐</div>
            <h3 className="text-xl font-bold mb-2">Decentralized</h3>
            <p className="text-gray-600">
              IPFS storage ensures your certificates are always accessible
            </p>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12">How It Works</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h4 className="font-semibold mb-2">Create Certificate</h4>
              <p className="text-sm text-gray-600">Enter student details and upload certificate image</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">2</span>
              </div>
              <h4 className="font-semibold mb-2">Upload to IPFS</h4>
              <p className="text-sm text-gray-600">Metadata stored on decentralized IPFS network</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">3</span>
              </div>
              <h4 className="font-semibold mb-2">Mint NFT</h4>
              <p className="text-sm text-gray-600">Create immutable blockchain record on Polygon</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">4</span>
              </div>
              <h4 className="font-semibold mb-2">Verify Anytime</h4>
              <p className="text-sm text-gray-600">Public verification with QR code or Token ID</p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 card">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">Polygon</div>
              <div className="text-gray-600">Amoy Testnet</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">ERC-721</div>
              <div className="text-gray-600">NFT Standard</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">IPFS</div>
              <div className="text-gray-600">Decentralized Storage</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            Built with Next.js, Solidity, Ethers.js, and Pinata
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Powered by Polygon Amoy Testnet • 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
