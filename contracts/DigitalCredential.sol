// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

/**
 * @title DigitalCredential
 * @dev ERC-721 NFT for verified digital certificates with IPFS metadata storage
 * @notice This contract allows authorized issuers to mint certificate NFTs
 */
contract DigitalCredential is ERC721, ERC721URIStorage, Ownable {
    using Strings for uint256;

    // Counter for token IDs
    uint256 private _tokenIdCounter;

    // Mapping from token ID to certificate data
    mapping(uint256 => CertificateData) public certificates;

    // Mapping to track authorized issuers
    mapping(address => bool) public authorizedIssuers;

    // Structure to store certificate metadata
    struct CertificateData {
        string studentName;
        string courseName;
        string grade;
        uint256 issueDate;
        address issuer;
        bool revoked;
    }

    // Events
    event CertificateMinted(
        uint256 indexed tokenId,
        address indexed recipient,
        string studentName,
        string courseName,
        address indexed issuer
    );

    event CertificateRevoked(uint256 indexed tokenId, address indexed revoker);
    event IssuerAuthorized(address indexed issuer);
    event IssuerRevoked(address indexed issuer);

    /**
     * @dev Constructor to initialize the contract
     * @param initialOwner The address that will own the contract
     */
    constructor(address initialOwner) 
        ERC721("Digital Credential", "DCRED") 
        Ownable(initialOwner) 
    {
        // Owner is automatically an authorized issuer
        authorizedIssuers[initialOwner] = true;
        emit IssuerAuthorized(initialOwner);
    }

    /**
     * @dev Modifier to check if the caller is an authorized issuer
     */
    modifier onlyAuthorizedIssuer() {
        require(
            authorizedIssuers[msg.sender], 
            "DigitalCredential: Caller is not an authorized issuer"
        );
        _;
    }

    /**
     * @dev Authorize a new issuer
     * @param issuer Address to be authorized
     */
    function authorizeIssuer(address issuer) external onlyOwner {
        require(issuer != address(0), "DigitalCredential: Invalid address");
        require(!authorizedIssuers[issuer], "DigitalCredential: Already authorized");
        
        authorizedIssuers[issuer] = true;
        emit IssuerAuthorized(issuer);
    }

    /**
     * @dev Revoke issuer authorization
     * @param issuer Address to be revoked
     */
    function revokeIssuer(address issuer) external onlyOwner {
        require(issuer != owner(), "DigitalCredential: Cannot revoke owner");
        require(authorizedIssuers[issuer], "DigitalCredential: Not an authorized issuer");
        
        authorizedIssuers[issuer] = false;
        emit IssuerRevoked(issuer);
    }

    /**
     * @dev Mint a new certificate NFT
     * @param recipient Address that will receive the certificate
     * @param studentName Name of the student
     * @param courseName Name of the course
     * @param grade Grade achieved
     * @param tokenURI IPFS URI containing the certificate metadata and image
     */
    function mintCertificate(
        address recipient,
        string memory studentName,
        string memory courseName,
        string memory grade,
        string memory tokenURI
    ) external onlyAuthorizedIssuer returns (uint256) {
        require(recipient != address(0), "DigitalCredential: Invalid recipient");
        require(bytes(studentName).length > 0, "DigitalCredential: Student name required");
        require(bytes(courseName).length > 0, "DigitalCredential: Course name required");
        require(bytes(tokenURI).length > 0, "DigitalCredential: Token URI required");

        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;

        // Mint the NFT
        _safeMint(recipient, tokenId);
        _setTokenURI(tokenId, tokenURI);

        // Store certificate data
        certificates[tokenId] = CertificateData({
            studentName: studentName,
            courseName: courseName,
            grade: grade,
            issueDate: block.timestamp,
            issuer: msg.sender,
            revoked: false
        });

        emit CertificateMinted(tokenId, recipient, studentName, courseName, msg.sender);

        return tokenId;
    }

    /**
     * @dev Revoke a certificate (marks it as invalid without burning)
     * @param tokenId The ID of the certificate to revoke
     */
    function revokeCertificate(uint256 tokenId) external onlyAuthorizedIssuer {
        require(_ownerOf(tokenId) != address(0), "DigitalCredential: Certificate does not exist");
        require(!certificates[tokenId].revoked, "DigitalCredential: Already revoked");

        certificates[tokenId].revoked = true;
        emit CertificateRevoked(tokenId, msg.sender);
    }

    /**
     * @dev Get certificate data by token ID
     * @param tokenId The ID of the certificate
     */
    function getCertificate(uint256 tokenId) 
        external 
        view 
        returns (
            string memory studentName,
            string memory courseName,
            string memory grade,
            uint256 issueDate,
            address issuer,
            bool revoked,
            address owner
        ) 
    {
        require(_ownerOf(tokenId) != address(0), "DigitalCredential: Certificate does not exist");
        
        CertificateData memory cert = certificates[tokenId];
        return (
            cert.studentName,
            cert.courseName,
            cert.grade,
            cert.issueDate,
            cert.issuer,
            cert.revoked,
            ownerOf(tokenId)
        );
    }

    /**
     * @dev Get all certificates owned by an address
     * @param owner Address to query
     */
    function getCertificatesByOwner(address owner) 
        external 
        view 
        returns (uint256[] memory) 
    {
        require(owner != address(0), "DigitalCredential: Invalid address");
        
        uint256 balance = balanceOf(owner);
        uint256[] memory tokenIds = new uint256[](balance);
        uint256 index = 0;

        for (uint256 i = 0; i < _tokenIdCounter; i++) {
            if (_ownerOf(i) == owner) {
                tokenIds[index] = i;
                index++;
            }
        }

        return tokenIds;
    }

    /**
     * @dev Check if a certificate is valid (exists and not revoked)
     * @param tokenId The ID of the certificate
     */
    function isValidCertificate(uint256 tokenId) external view returns (bool) {
        if (_ownerOf(tokenId) == address(0)) {
            return false;
        }
        return !certificates[tokenId].revoked;
    }

    /**
     * @dev Get total number of certificates minted
     */
    function getTotalCertificates() external view returns (uint256) {
        return _tokenIdCounter;
    }

    // Override required functions
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
