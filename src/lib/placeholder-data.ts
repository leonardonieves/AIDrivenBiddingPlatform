export type Tender = {
  id: string;
  title: string;
  description: string;
  deadline: string;
  value: number;
  status: 'Open' | 'Closed' | 'Awarded' | 'Under Evaluation';
  category: string;
};

export const tenders: Tender[] = [
  {
    id: 'TND-001',
    title: 'City-Wide Wi-Fi Network Infrastructure',
    description: 'Installation and maintenance of a public Wi-Fi network across all major public areas in the city of Innovate.',
    deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    value: 1250000,
    status: 'Open',
    category: 'IT & Telecoms',
  },
  {
    id: 'TND-002',
    title: 'Construction of New Community Sports Complex',
    description: 'Design and build a multi-purpose sports facility including a swimming pool, indoor courts, and a football pitch.',
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    value: 5500000,
    status: 'Open',
    category: 'Construction',
  },
  {
    id: 'TND-003',
    title: 'Digital Marketing Services for Tourism Board',
    description: 'A 2-year contract for comprehensive digital marketing services to promote regional tourism.',
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    value: 300000,
    status: 'Under Evaluation',
    category: 'Marketing',
  },
  {
    id: 'TND-004',
    title: 'Supply of Office Furniture for Government Annex',
    description: 'Procurement and delivery of modern, ergonomic office furniture for a new 5-story government building.',
    deadline: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    value: 475000,
    status: 'Closed',
    category: 'Goods & Supplies',
  },
  {
    id: 'TND-005',
    title: 'Consultancy for Renewable Energy Transition',
    description: 'Strategic consulting services to guide the state\'s transition to 50% renewable energy sources by 2030.',
    deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    value: 850000,
    status: 'Open',
    category: 'Consultancy',
  },
  {
    id: 'TND-006',
    title: 'Catering Services for Annual Tech Summit',
    description: 'Provide catering for 3000 attendees over a 3-day tech conference.',
    deadline: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    value: 120000,
    status: 'Awarded',
    category: 'Services',
  },
    {
    id: 'TND-007',
    title: 'Fleet Maintenance for Public Transport Vehicles',
    description: 'Comprehensive 5-year maintenance contract for the city\'s fleet of 200 public buses.',
    deadline: new Date(Date.now() + 22 * 24 * 60 * 60 * 1000).toISOString(),
    value: 3200000,
    status: 'Open',
    category: 'Maintenance',
  },
  {
    id: 'TND-008',
    title: 'Development of a Mobile App for Civic Services',
    description: 'Design, develop, and deploy a mobile application for citizens to access various civic services.',
    deadline: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000).toISOString(),
    value: 650000,
    status: 'Open',
    category: 'IT & Telecoms',
  },
];
