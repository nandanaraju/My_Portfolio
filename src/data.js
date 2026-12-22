import pharma from './assets/images/img2.png';
import tweet from './assets/images/twitt.jpg';
import cert from './assets/images/img1.jpg';
import agri from './assets/images/images.jpeg';
import course from './assets/images/web.jpeg';
import nft from './assets/images/what-are-sustainable-products.webp';
import certificate1 from './assets/images/certificate1.png';
import certificate2 from './assets/images/certificate2.png';
import certificate3 from './assets/images/certificate3.png';
import certificate4 from './assets/images/certificate4.png';

export const profile = {
  name: 'Nandana V',
  email: 'nandanav0074@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nandanav',
  github: 'https://github.com/nandanaraju',
  roles: ['Frontend Developer', 'Backend Developer', 'Blockchain Developer'],
};

export const navLinks = [
  { label: 'About Me', href: '#about' },
  { label: 'Featured Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export const strengths = ['Problem-Solving', 'Adaptability', 'Blockchain Expertise', 'Smart Contracts'];

export const stats = [
  { value: '6+', label: 'Projects' },
  { value: '4+', label: 'Certificates' },
  { value: '12+', label: 'Skills' },
];

export const education = [
  { period: '2024 – 2025', degree: 'PG Diploma in Blockchain', institution: 'Kerala Blockchain Academy', board: 'Digital University Kerala' },
  { period: '2020 – 2023', degree: 'BSc Mathematics', institution: 'BJM Government College, Chavara Kollam', board: 'Kerala University' },
  { period: '2018 – 2020', degree: 'Higher Secondary', institution: 'GHSS Chavara Kollam', board: 'Kerala Board of Higher Secondary Education' },
  { period: '2018', degree: 'Secondary School', institution: 'GVHSS Kottankulangara Chavara Kollam', board: 'Kerala Board Of Public Examination' },
];

export const projects = [
  { title: 'Online Pharmacy Web App', date: 'November 2024', tags: ['MERN Stack', 'Docker'], image: pharma,
    description: 'A full-stack online pharmacy application allowing users to browse and purchase medicines. Built with MongoDB, Express.js, React, and Node.js, containerized with Docker.' },
  { title: 'Twitter Clone DApp', date: 'October 2024', tags: ['Blockchain', 'Ethereum', 'Solidity'], image: tweet,
    description: 'A decentralized Twitter clone on the Ethereum blockchain. Tweets, likes, comments, and retweets are all recorded on-chain for full transparency and immutability.' },
  { title: 'Agriculture Supply Chain', date: 'August 2024', tags: ['Hyperledger Fabric', 'Chaincode'], image: agri,
    description: 'Hyperledger Fabric-based supply chain network with dual-peer distributor setup. Implements chaincode for asset tracking, order matching, and ownership transfer.' },
  { title: 'Certificate DApp', date: 'September 2024', tags: ['Ethereum', 'Smart Contracts'], image: cert,
    description: 'OpenTrust, a blockchain-based certificate issuance and verification DApp. Certificates are issued via smart contracts and stored transparently on Ethereum.' },
  { title: 'Course Hive App', date: 'August 2024', tags: ['MERN Stack'], image: course,
    description: 'A blockchain courses web app built with the MERN stack. Offers an interactive interface to browse, view, and manage blockchain-related learning content.' },
  { title: 'Sustainable Products NFT DApp', date: 'August 2024', tags: ['NFT', 'IPFS', 'Ethereum'], image: nft,
    description: 'A DApp allowing brands to register sustainable products as NFTs on IPFS. Consumers can scan QR codes to verify product authenticity and sustainability claims.' },
];

export const services = [
  { title: 'Blockchain Development', description: 'Design and develop blockchain-based solutions for real-world use cases.' },
  { title: 'Frontend Development', description: 'Build visually stunning and interactive interfaces with modern frameworks.' },
  { title: 'Backend Development', description: 'Develop robust server-side logic, REST APIs, and scalable backends.' },
  { title: 'Web Development', description: 'Create full-stack, scalable, and responsive web applications.' },
  { title: 'Smart Contract Development', description: 'Code secure and efficient Solidity smart contracts on Ethereum.' },
  { title: 'Hyperledger Fabric', description: 'Specialize in enterprise-grade permissioned blockchain networks.' },
];

export const experiences = [
  { role: 'Junior Software Engineer', company: 'Innovation Incubator Advisory', period: 'Jun 2025 – Present',
    location: 'Thiruvananthapuram, Kerala, India', type: 'Full-time', current: true,
    points: [
      'Develop and maintain software solutions across healthcare and telecom domains, working with application workflows, APIs, databases, and data-processing requirements.',
      'Work with development and testing tools including Git, Postman, and database management tools as part of the software development workflow.',
    ],
    tags: ['Healthcare', 'Telecom', 'APIs', 'Databases'] },
  { role: 'Software Developer Intern', company: 'Innovation Incubator Advisory', period: 'Feb 2025 – May 2025',
    location: 'Thiruvananthapuram, Kerala, India', type: 'Internship', current: false,
    points: [
      'Assisted in application development, testing, debugging, and implementation of software requirements.',
      'Worked with APIs, databases, and development tools to support application functionality and technical tasks.',
    ],
    tags: ['Development', 'Debugging', 'APIs'] },
];

export const extras = [
  { title: 'Road to Devcon 2024 – EthWalk', venue: 'IIITMK Campus', desc: 'Focused on Ethereum technologies and preparation for the global Devcon conference.' },
  { title: 'Blockhack Hackathon', venue: 'Kerala Blockchain Academy, IIITMK Technopark', desc: 'Competed in a blockchain-focused hackathon building innovative decentralized solutions.' },
  { title: 'The Future of Blockchain in Europe and Beyond', venue: 'Kerala Blockchain Academy Webinar', desc: 'Webinar led by Sherin Sebastian, mentor at Blockchain Ireland.' },
];

export const skillGroups = [
  { label: 'Languages', skills: ['JavaScript', 'Solidity', 'HTML', 'CSS'] },
  { label: 'Frontend', skills: ['React.js', 'Next.js', 'Flutter', 'Tailwind CSS'] },
  { label: 'Backend', skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT'] },
  { label: 'Databases', skills: ['PostgreSQL', 'MongoDB', 'CouchDB'] },
  { label: 'Blockchain', skills: ['Ethereum', 'Hardhat', 'Ethers.js', 'Solidity', 'Hyperledger Fabric', 'dApps'] },
  { label: 'Tools & Others', skills: ['Git', 'Docker', 'Postman', 'Figma', 'Molecular.js', 'API Integration'] },
];

export const certificates = [
  { id: 1, image: certificate1, title: 'Developer Essential for Blockchain', issuer: 'Kerala Blockchain Academy',
    description: 'Foundation in React, Express, MongoDB, Docker, and Git for DApp development.' },
  { id: 2, image: certificate2, title: 'Blockchain Foundation Program', issuer: 'Kerala Blockchain Academy',
    description: 'Comprehensive coverage of blockchain fundamentals and real-world applications.' },
  { id: 3, image: certificate3, title: 'Certified Blockchain Associate', issuer: 'Kerala Blockchain Academy',
    description: 'In-depth blockchain principles with hands-on implementation experience.' },
  { id: 4, image: certificate4, title: 'Ethereum Fundamentals', issuer: 'Kerala Blockchain Academy',
    description: 'Deep dive into Ethereum architecture, smart contracts, and dApp development.' },
];
