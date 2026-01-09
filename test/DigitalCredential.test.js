const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DigitalCredential", function () {
  let digitalCredential;
  let owner;
  let issuer;
  let student;
  let unauthorized;

  beforeEach(async function () {
    [owner, issuer, student, unauthorized] = await ethers.getSigners();

    const DigitalCredential = await ethers.getContractFactory("DigitalCredential");
    digitalCredential = await DigitalCredential.deploy(owner.address);
    await digitalCredential.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the correct name and symbol", async function () {
      expect(await digitalCredential.name()).to.equal("Digital Credential");
      expect(await digitalCredential.symbol()).to.equal("DCRED");
    });

    it("Should set the deployer as owner and authorized issuer", async function () {
      expect(await digitalCredential.owner()).to.equal(owner.address);
      expect(await digitalCredential.authorizedIssuers(owner.address)).to.be.true;
    });

    it("Should start with zero certificates", async function () {
      expect(await digitalCredential.getTotalCertificates()).to.equal(0);
    });
  });

  describe("Issuer Management", function () {
    it("Should allow owner to authorize new issuer", async function () {
      await digitalCredential.authorizeIssuer(issuer.address);
      expect(await digitalCredential.authorizedIssuers(issuer.address)).to.be.true;
    });

    it("Should emit IssuerAuthorized event", async function () {
      await expect(digitalCredential.authorizeIssuer(issuer.address))
        .to.emit(digitalCredential, "IssuerAuthorized")
        .withArgs(issuer.address);
    });

    it("Should not allow non-owner to authorize issuer", async function () {
      await expect(
        digitalCredential.connect(unauthorized).authorizeIssuer(issuer.address)
      ).to.be.reverted;
    });

    it("Should allow owner to revoke issuer", async function () {
      await digitalCredential.authorizeIssuer(issuer.address);
      await digitalCredential.revokeIssuer(issuer.address);
      expect(await digitalCredential.authorizedIssuers(issuer.address)).to.be.false;
    });
  });

  describe("Certificate Minting", function () {
    const studentName = "John Doe";
    const courseName = "Blockchain Development";
    const grade = "A+";
    const tokenURI = "ipfs://QmTest123";

    beforeEach(async function () {
      await digitalCredential.authorizeIssuer(issuer.address);
    });

    it("Should allow authorized issuer to mint certificate", async function () {
      await expect(
        digitalCredential.connect(issuer).mintCertificate(
          student.address,
          studentName,
          courseName,
          grade,
          tokenURI
        )
      ).to.emit(digitalCredential, "CertificateMinted");

      expect(await digitalCredential.balanceOf(student.address)).to.equal(1);
      expect(await digitalCredential.getTotalCertificates()).to.equal(1);
    });

    it("Should not allow unauthorized address to mint", async function () {
      await expect(
        digitalCredential.connect(unauthorized).mintCertificate(
          student.address,
          studentName,
          courseName,
          grade,
          tokenURI
        )
      ).to.be.revertedWith("DigitalCredential: Caller is not an authorized issuer");
    });

    it("Should store certificate data correctly", async function () {
      await digitalCredential.connect(issuer).mintCertificate(
        student.address,
        studentName,
        courseName,
        grade,
        tokenURI
      );

      const cert = await digitalCredential.getCertificate(0);
      expect(cert.studentName).to.equal(studentName);
      expect(cert.courseName).to.equal(courseName);
      expect(cert.grade).to.equal(grade);
      expect(cert.issuer).to.equal(issuer.address);
      expect(cert.revoked).to.be.false;
      expect(cert.owner).to.equal(student.address);
    });

    it("Should set correct token URI", async function () {
      await digitalCredential.connect(issuer).mintCertificate(
        student.address,
        studentName,
        courseName,
        grade,
        tokenURI
      );

      expect(await digitalCredential.tokenURI(0)).to.equal(tokenURI);
    });
  });

  describe("Certificate Revocation", function () {
    const studentName = "John Doe";
    const courseName = "Blockchain Development";
    const grade = "A+";
    const tokenURI = "ipfs://QmTest123";

    beforeEach(async function () {
      await digitalCredential.authorizeIssuer(issuer.address);
      await digitalCredential.connect(issuer).mintCertificate(
        student.address,
        studentName,
        courseName,
        grade,
        tokenURI
      );
    });

    it("Should allow authorized issuer to revoke certificate", async function () {
      await expect(digitalCredential.connect(issuer).revokeCertificate(0))
        .to.emit(digitalCredential, "CertificateRevoked")
        .withArgs(0, issuer.address);

      const cert = await digitalCredential.getCertificate(0);
      expect(cert.revoked).to.be.true;
    });

    it("Should mark certificate as invalid after revocation", async function () {
      expect(await digitalCredential.isValidCertificate(0)).to.be.true;
      
      await digitalCredential.connect(issuer).revokeCertificate(0);
      
      expect(await digitalCredential.isValidCertificate(0)).to.be.false;
    });

    it("Should not allow revoking already revoked certificate", async function () {
      await digitalCredential.connect(issuer).revokeCertificate(0);
      
      await expect(
        digitalCredential.connect(issuer).revokeCertificate(0)
      ).to.be.revertedWith("DigitalCredential: Already revoked");
    });
  });

  describe("Certificate Queries", function () {
    const studentName = "John Doe";
    const courseName = "Blockchain Development";
    const grade = "A+";
    const tokenURI = "ipfs://QmTest123";

    beforeEach(async function () {
      await digitalCredential.authorizeIssuer(issuer.address);
    });

    it("Should return certificates by owner", async function () {
      await digitalCredential.connect(issuer).mintCertificate(
        student.address,
        studentName,
        courseName,
        grade,
        tokenURI
      );

      await digitalCredential.connect(issuer).mintCertificate(
        student.address,
        "Jane Doe",
        "Smart Contracts",
        "A",
        tokenURI
      );

      const certificates = await digitalCredential.getCertificatesByOwner(student.address);
      expect(certificates.length).to.equal(2);
      expect(certificates[0]).to.equal(0);
      expect(certificates[1]).to.equal(1);
    });

    it("Should validate certificate existence", async function () {
      await digitalCredential.connect(issuer).mintCertificate(
        student.address,
        studentName,
        courseName,
        grade,
        tokenURI
      );

      expect(await digitalCredential.isValidCertificate(0)).to.be.true;
      expect(await digitalCredential.isValidCertificate(999)).to.be.false;
    });
  });
});
