// Portfolio System
// Allows freelancers to showcase their work

let portfolios = {
  "GFREELANCER_DEMO_ADDRESS": {
    skills: ["React", "Node.js", "Solidity", "TypeScript", "Web3.js"],
    bio: "Full-stack blockchain developer with 5+ years of experience. Specialized in DeFi protocols and NFT marketplaces.",
    hourlyRate: 75,
    availability: "available",
    completedProjects: 47,
    totalEarnings: 125000,
    projects: [
      {
        id: "proj_1",
        title: "DeFi Lending Protocol",
        description: "Built a decentralized lending platform with automated liquidations and yield farming features.",
        category: "DeFi",
        technologies: ["Solidity", "React", "Hardhat", "The Graph"],
        imageUrl: "/portfolio/defi-lending.png",
        link: "https://example.com/defi-lending",
        completedAt: new Date(Date.now() - 86400000 * 30).toISOString()
      },
      {
        id: "proj_2",
        title: "NFT Marketplace",
        description: "Full-featured NFT marketplace with lazy minting, auctions, and royalty distribution.",
        category: "NFT",
        technologies: ["Solidity", "Next.js", "IPFS", "OpenZeppelin"],
        imageUrl: "/portfolio/nft-marketplace.png",
        link: "https://example.com/nft-marketplace",
        completedAt: new Date(Date.now() - 86400000 * 60).toISOString()
      },
      {
        id: "proj_3",
        title: "Cross-Chain Bridge",
        description: "Developed a cross-chain bridge for transferring assets between Ethereum and Polygon.",
        category: "Infrastructure",
        technologies: ["Solidity", "Rust", "Node.js"],
        imageUrl: "/portfolio/bridge.png",
        link: "https://example.com/bridge",
        completedAt: new Date(Date.now() - 86400000 * 90).toISOString()
      }
    ],
    certifications: [
      { name: "Certified Solidity Developer", issuer: "Blockchain Council", year: 2023 },
      { name: "AWS Certified Developer", issuer: "Amazon", year: 2022 }
    ],
    languages: ["English (Native)", "Spanish (Intermediate)"]
  }
};

// Get portfolio for a freelancer
export const getPortfolio = async (freelancerAddress) => {
  return portfolios[freelancerAddress] || {
    skills: [],
    bio: "",
    hourlyRate: 0,
    availability: "available",
    completedProjects: 0,
    totalEarnings: 0,
    projects: [],
    certifications: [],
    languages: []
  };
};

// Update portfolio
export const updatePortfolio = async (freelancerAddress, updates) => {
  if (!portfolios[freelancerAddress]) {
    portfolios[freelancerAddress] = {
      skills: [],
      bio: "",
      hourlyRate: 0,
      availability: "available",
      completedProjects: 0,
      totalEarnings: 0,
      projects: [],
      certifications: [],
      languages: []
    };
  }
  portfolios[freelancerAddress] = {
    ...portfolios[freelancerAddress],
    ...updates
  };
  return portfolios[freelancerAddress];
};

// Add project to portfolio
export const addProject = async (freelancerAddress, project) => {
  if (!portfolios[freelancerAddress]) {
    portfolios[freelancerAddress] = { projects: [] };
  }
  const newProject = {
    id: `proj_${Date.now()}`,
    completedAt: new Date().toISOString(),
    ...project
  };
  portfolios[freelancerAddress].projects.push(newProject);
  return newProject;
};

// Remove project from portfolio
export const removeProject = async (freelancerAddress, projectId) => {
  if (portfolios[freelancerAddress]) {
    portfolios[freelancerAddress].projects = portfolios[freelancerAddress].projects.filter(
      p => p.id !== projectId
    );
  }
};

// Update skills
export const updateSkills = async (freelancerAddress, skills) => {
  if (!portfolios[freelancerAddress]) {
    portfolios[freelancerAddress] = { skills: [] };
  }
  portfolios[freelancerAddress].skills = skills;
  return portfolios[freelancerAddress].skills;
};

export default {
  getPortfolio,
  updatePortfolio,
  addProject,
  removeProject,
  updateSkills
};
