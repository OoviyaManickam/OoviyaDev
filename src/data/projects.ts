export interface Project {
  id: string
  name: string
  description: string
  prize: string
  host: string
  tags: string[]
  tint: 'indigo' | 'green' | 'red' | 'amber' | 'purple' | 'teal'
  featured: boolean
  githubUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    id: 'wifix402',
    name: 'WifiX402',
    description: 'Pay-per-use WiFi via x402 micropayments on Monad',
    prize: '$500 · Monad Blitz Bangalore',
    host: 'Monad',
    tags: ['Web3', 'Agentic'],
    tint: 'indigo',
    featured: true,
  },
  {
    id: 'intellichain',
    name: 'IntelliChain',
    description: 'AI-powered procurement risk intelligence platform',
    prize: '₹1,50,000 · INVENT for Scholars',
    host: 'SAP INVENT',
    tags: ['AI', 'Full Stack'],
    tint: 'green',
    featured: true,
  },
  {
    id: 'fourplay',
    name: 'FOURPLAY',
    description: 'Cross-chain payments with 4 memorable words via Mantle',
    prize: "$5,000 · Mantle Cook'03",
    host: 'Mantle',
    tags: ['DeFi', 'Smart Contracts'],
    tint: 'amber',
    featured: true,
  },
  {
    id: 'shefunded',
    name: 'SHEFUNDED',
    description: 'Anonymous ZK-proof funding platform for women founders',
    prize: '$1,000 · CreateHER Fest Global',
    host: 'Google WTM · ICP · ForbesBLK',
    tags: ['ZK', 'ICP'],
    tint: 'purple',
    featured: true,
  },
  {
    id: 'desiclaim',
    name: 'DESICLAIM',
    description: 'Decentralised disaster relief funding via blockchain',
    prize: "$350 · DeFy'25 VIT",
    host: 'VIT',
    tags: ['ZK', 'Smart Contracts'],
    tint: 'teal',
    featured: true,
  },
  {
    id: 'autlife',
    name: 'AUTLIFE',
    description: 'Assistive technology for autistic kids — incubated at Cambridge',
    prize: '₹20,000 · Seedbrains Cambridge',
    host: 'Cambridge Institute of Technology',
    tags: ['Hardware', 'UX'],
    tint: 'red',
    featured: true,
  },
  {
    id: 'verdict',
    name: 'VERDICT',
    description: 'Decision-quality mod tool surfacing context in Reddit modqueue',
    prize: '$10k finalist · Reddit Mod Tools',
    host: 'Reddit',
    tags: ['Devvit', 'AI'],
    tint: 'indigo',
    featured: true,
  },
  {
    id: 'b2c',
    name: 'B2C',
    description: 'Advanced banking with zero dependencies — pay via biometrics',
    prize: '₹10,000 · Manipal Hackathon',
    host: 'MIT Manipal',
    tags: ['Biometrics', 'FinTech'],
    tint: 'green',
    featured: true,
  },
  { id: 'onlyfarmers', name: 'ONLYFARMERS', description: 'DePin device for farmers via staking', prize: "$250 · Mantle Cook'02", host: 'Mantle', tags: ['DePIN', 'Web3'], tint: 'amber', featured: false },
  { id: 'cactus', name: 'CACTUS', description: 'Secure supply chain data exchange with zk-SNARKs', prize: '₹6,000 · Ignite X Wadhwani', host: 'Wadhwani Foundation', tags: ['ZK', 'Supply Chain'], tint: 'teal', featured: false },
  { id: 'magnum', name: 'MAGNUM', description: 'Reducing battery load via sustainable alternatives', prize: "₹10,000 · TANCAM Women's Hack", host: 'SONA College', tags: ['Hardware', 'Green Tech'], tint: 'green', featured: false },
  { id: 'luminent', name: 'LUMINENT', description: 'Intelligent streetlight management system', prize: 'IndustriAL Hackathon', host: 'IndustriAL', tags: ['IoT', 'AI'], tint: 'amber', featured: false },
  { id: 'gem', name: 'GEM', description: 'IoT jewellery board for theft detection', prize: 'Caratlane Hackathon', host: 'Caratlane', tags: ['IoT'], tint: 'purple', featured: false },
  { id: 'namma-whistle', name: 'NAMMA WHISTLE', description: 'Decentralised payment gateway with ZK compliance', prize: "Cyberthon'25", host: 'SRM', tags: ['ZK', 'Payments'], tint: 'red', featured: false },
]

export const tickerProjects = projects.map(p => p.name)

export const featuredProjects = projects.filter(p => p.featured)
