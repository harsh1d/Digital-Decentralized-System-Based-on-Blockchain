'use client';

import { QRCodeSVG } from 'qrcode.react';
import { useState } from 'react';

export default function QRCodeComponent({ tokenId }) {
  const [downloaded, setDownloaded] = useState(false);
  
  // Generate the verification URL
  const verificationURL = typeof window !== 'undefined' 
    ? `${window.location.origin}/verify?tokenId=${tokenId}`
    : `https://yourapp.com/verify?tokenId=${tokenId}`;

  const downloadQRCode = () => {
    const svg = document.getElementById(`qr-code-${tokenId}`);
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');
      
      const downloadLink = document.createElement('a');
      downloadLink.download = `certificate-qr-${tokenId}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
      
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="bg-white p-4 rounded-lg shadow-md">
        <QRCodeSVG
          id={`qr-code-${tokenId}`}
          value={verificationURL}
          size={200}
          level="H"
          includeMargin={true}
          imageSettings={{
            src: '',
            x: undefined,
            y: undefined,
            height: 0,
            width: 0,
            excavate: true,
          }}
        />
      </div>
      
      <div className="text-center">
        <p className="text-sm text-gray-600 mb-2 font-mono break-all max-w-xs">
          Token ID: {tokenId}
        </p>
        
        <button
          onClick={downloadQRCode}
          className="text-sm text-primary-600 hover:text-primary-700 font-semibold"
        >
          {downloaded ? '✅ Downloaded!' : '⬇️ Download QR Code'}
        </button>
      </div>
    </div>
  );
}
