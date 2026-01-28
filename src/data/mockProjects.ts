import type { Project } from '../types';

export const mockProjects: Project[] = [
    {
        id: '1',
        name: 'Legazpi Boulevard Expansion',
        description: 'Extension of the coastal road and park in Albay.',
        location: { lat: 13.1396, lng: 123.7438 }, // Legazpi, Albay
        status: 'active',
        startDate: '2023-05-15',
        imageUrl: 'https://images.unsplash.com/photo-1590059599554-4f005c2a15d0?auto=format&fit=crop&q=80&w=300',
        progress: 65,
        program: 'Others'
    },
    {
        id: '2',
        name: 'Naga City IT Park',
        description: 'New technology hub construction in Camarines Norte.',
        location: { lat: 13.6218, lng: 123.1948 }, // Naga, Cam Sur
        status: 'planned',
        startDate: '2024-03-01',
        progress: 0,
        program: 'Others'
    },
    {
        id: '3',
        name: 'Catanduanes Circumferential Road',
        description: 'Road rehabilitation project in Virac.',
        location: { lat: 13.5892, lng: 124.2393 }, // Virac, Catanduanes
        status: 'completed',
        startDate: '2021-08-10',
        progress: 100,
        program: 'Others'
    },
    {
        id: '4',
        name: 'Daet Public Market Renovation',
        description: 'Modernization of the central market in Camarines Norte.',
        location: { lat: 14.1122, lng: 122.9553 }, // Daet, Cam Norte
        status: 'active',
        startDate: '2023-11-20',
        progress: 45,
        program: 'Others'
    },
    {
        id: '5',
        name: 'Sorsogon Coastal Defense',
        description: 'Seawall construction to protect coastal communities.',
        location: { lat: 12.9742, lng: 124.0058 }, // Sorsogon City
        status: 'planned',
        startDate: '2024-06-15',
        progress: 0,
        program: 'Others'
    },
    {
        id: '6',
        name: 'Masbate Port Upgrade',
        description: 'Expansion of port facilities for improved roro services.',
        location: { lat: 12.3722, lng: 123.6249 }, // Masbate City
        status: 'active',
        startDate: '2023-09-01',
        progress: 78,
        program: 'Others'
    },
    // LEED Projects
    {
        id: 'l1',
        name: 'Albay Livestock Processing Center',
        description: 'Integrated slaughterhouse and meat processing facility.',
        location: { lat: 13.1500, lng: 123.7500 }, // Near Legazpi
        status: 'active',
        startDate: '2024-01-10',
        progress: 30,
        program: 'LEED'
    },
    {
        id: 'l2',
        name: 'Camarines Sur Poultry Complex',
        description: 'Large scale broiler production support.',
        location: { lat: 13.6000, lng: 123.2000 },
        status: 'planned',
        startDate: '2024-08-01',
        progress: 0,
        program: 'LEED'
    },
    // INSPIRE Projects
    {
        id: 'i1',
        name: 'Sorsogon Swine Repopulation Hub',
        description: 'Biosecure facility for swine breeding.',
        location: { lat: 12.9800, lng: 124.0100 },
        status: 'completed',
        startDate: '2023-02-01',
        progress: 100,
        program: 'INSPIRE'
    },
    {
        id: 'i2',
        name: 'Masbate Artificial Insemination Center',
        description: 'Support center for improved livestock genetics.',
        location: { lat: 12.3800, lng: 123.6300 },
        status: 'active',
        startDate: '2023-11-15',
        progress: 55,
        program: 'INSPIRE'
    },
    {
        id: 'i3',
        name: 'Catanduanes Feed Mill',
        description: 'Local feed production to support livestock.',
        location: { lat: 13.6000, lng: 124.2400 },
        status: 'active',
        startDate: '2023-06-20',
        progress: 88,
        program: 'INSPIRE'
    }
];
