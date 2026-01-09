import axios from 'axios';

const PINATA_API_KEY = process.env.NEXT_PUBLIC_PINATA_API_KEY;
const PINATA_SECRET_KEY = process.env.NEXT_PUBLIC_PINATA_SECRET_KEY;
const PINATA_JWT = process.env.PINATA_JWT;

/**
 * Upload an image to IPFS via Pinata
 * @param {File} file - The image file to upload
 * @returns {Promise<string>} - The IPFS hash
 */
export const uploadImageToIPFS = async (file) => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const metadata = JSON.stringify({
      name: `certificate-${Date.now()}`,
    });
    formData.append('pinataMetadata', metadata);

    const options = JSON.stringify({
      cidVersion: 0,
    });
    formData.append('pinataOptions', options);

    const response = await axios.post(
      'https://api.pinata.cloud/pinning/pinFileToIPFS',
      formData,
      {
        maxBodyLength: Infinity,
        headers: {
          'Content-Type': `multipart/form-data; boundary=${formData._boundary}`,
          pinata_api_key: PINATA_API_KEY,
          pinata_secret_api_key: PINATA_SECRET_KEY,
        },
      }
    );

    return response.data.IpfsHash;
  } catch (error) {
    console.error('Error uploading image to IPFS:', error);
    throw new Error('Failed to upload image to IPFS');
  }
};

/**
 * Upload JSON metadata to IPFS via Pinata
 * @param {Object} metadata - The metadata object
 * @returns {Promise<string>} - The IPFS hash
 */
export const uploadMetadataToIPFS = async (metadata) => {
  try {
    const response = await axios.post(
      'https://api.pinata.cloud/pinning/pinJSONToIPFS',
      metadata,
      {
        headers: {
          'Content-Type': 'application/json',
          pinata_api_key: PINATA_API_KEY,
          pinata_secret_api_key: PINATA_SECRET_KEY,
        },
      }
    );

    return response.data.IpfsHash;
  } catch (error) {
    console.error('Error uploading metadata to IPFS:', error);
    throw new Error('Failed to upload metadata to IPFS');
  }
};

/**
 * Create complete NFT metadata and upload to IPFS
 * @param {Object} data - Certificate data
 * @param {string} imageHash - IPFS hash of the certificate image
 * @returns {Promise<string>} - The IPFS URI (ipfs://hash)
 */
export const createAndUploadMetadata = async (data, imageHash) => {
  const metadata = {
    name: `${data.courseName} Certificate - ${data.studentName}`,
    description: `This certificate verifies that ${data.studentName} has successfully completed ${data.courseName} with a grade of ${data.grade}.`,
    image: `ipfs://${imageHash}`,
    attributes: [
      {
        trait_type: 'Student Name',
        value: data.studentName,
      },
      {
        trait_type: 'Course Name',
        value: data.courseName,
      },
      {
        trait_type: 'Grade',
        value: data.grade,
      },
      {
        trait_type: 'Issue Date',
        value: new Date().toISOString(),
      },
      {
        trait_type: 'Recipient Wallet',
        value: data.recipientAddress,
      },
    ],
  };

  const metadataHash = await uploadMetadataToIPFS(metadata);
  return `ipfs://${metadataHash}`;
};

/**
 * Get the gateway URL for an IPFS hash
 * @param {string} ipfsHash - The IPFS hash
 * @returns {string} - The gateway URL
 */
export const getIPFSGatewayURL = (ipfsHash) => {
  if (!ipfsHash) return '';
  
  // Remove ipfs:// prefix if present
  const hash = ipfsHash.replace('ipfs://', '');
  
  return `https://gateway.pinata.cloud/ipfs/${hash}`;
};

/**
 * Fetch metadata from IPFS
 * @param {string} tokenURI - The IPFS URI
 * @returns {Promise<Object>} - The metadata object
 */
export const fetchMetadataFromIPFS = async (tokenURI) => {
  try {
    const url = getIPFSGatewayURL(tokenURI);
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching metadata from IPFS:', error);
    throw new Error('Failed to fetch metadata from IPFS');
  }
};
