export type ProjectStatus = 'active' | 'completed' | 'planned';

export interface Location {
    lat: number;
    lng: number;
}

export interface Project {
    id: string;
    name: string;
    description: string;
    location: Location;
    status: ProjectStatus;
    imageUrl?: string;
    startDate?: string;
    progress?: number; // 0-100
    program?: 'LEED' | 'INSPIRE' | 'Others';
}
