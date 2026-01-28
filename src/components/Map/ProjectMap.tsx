import { MapContainer, TileLayer, Marker, Popup, Tooltip, useMap, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import type { Project, Location } from '../../types';
import { bicolGeoJson } from '../../data/bicolGeoJson';
import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import './ProjectMap.css';

// Fix for default Leaflet marker icons in Vite/Webpack
// But we will use custom icons mainly.

interface ProjectMapProps {
    projects: Project[];
    selectedProjectId?: string;
    onMapClick?: (location: Location) => void;
}

const MapEvents = ({ onMapClick }: { onMapClick?: (location: Location) => void }) => {
    useMapEvents({
        click(e) {
            if (onMapClick) {
                onMapClick({
                    lat: e.latlng.lat,
                    lng: e.latlng.lng
                });
            }
        },
    });
    return null;
};

const createCustomIcon = (status: Project['status']) => {
    let color = '#3b82f6'; // blue (active)
    if (status === 'completed') color = '#10b981'; // green
    if (status === 'planned') color = '#f59e0b'; // amber

    return L.divIcon({
        className: 'custom-marker',
        html: `<div style="
      background-color: ${color};
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 2px solid white;
      box-shadow: 0 0 4px rgba(0,0,0,0.4);
    "></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
        popupAnchor: [0, -10]
    });
};

const MapController = ({ selectedProjectId, projects }: { selectedProjectId?: string, projects: Project[] }) => {
    const map = useMap();
    const prevIdRef = useRef<string | undefined>(undefined);

    useEffect(() => {
        if (selectedProjectId && selectedProjectId !== prevIdRef.current) {
            const project = projects.find(p => p.id === selectedProjectId);
            if (project) {
                map.flyTo([project.location.lat, project.location.lng], 14, {
                    duration: 1.5
                });
            }
        }
        prevIdRef.current = selectedProjectId;
    }, [selectedProjectId, projects, map]);

    return null;
};

export const ProjectMap = ({ projects, selectedProjectId, onMapClick }: ProjectMapProps) => {
    // Center on Region V (Bicol) roughly
    const defaultCenter: [number, number] = [13.4, 123.4];

    // Style function for GeoJSON
    // Style function for GeoJSON
    const onEachFeature = (feature: any, layer: any) => {
        // Use NAME_2 for municipality name, fallback to properties.name if available
        const name = feature.properties.NAME_2 || feature.properties.name;
        if (name) {
            layer.bindTooltip(name, {
                permanent: false,
                direction: 'center',
                className: 'province-label'
            });
        }
    };

    const styleFeature = (feature: any) => {
        return {
            fillColor: feature.properties.color || '#3388ff',
            weight: 1, // Detailed borders
            opacity: 1,
            color: 'white', // White borders for highlight
            fillOpacity: 0.6
        };
    };

    return (
        <MapContainer
            center={defaultCenter}
            zoom={9}
            scrollWheelZoom={true}
            className="project-map-container"
        >
            <MapController selectedProjectId={selectedProjectId} projects={projects} />
            <MapEvents onMapClick={onMapClick} />

            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <GeoJSON
                data={bicolGeoJson as any}
                style={styleFeature}
                onEachFeature={onEachFeature}
            />

            {projects.map((project) => (
                <Marker
                    key={project.id}
                    position={[project.location.lat, project.location.lng]}
                    icon={createCustomIcon(project.status)}
                >
                    <Popup className="project-popup">
                        <div className="popup-content">
                            <h3>{project.name}</h3>
                            <div className="status-badge" data-status={project.status}>
                                {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                            </div>
                            <p>{project.description}</p>
                            {project.imageUrl && (
                                <img src={project.imageUrl} alt={project.name} className="popup-image" />
                            )}
                        </div>
                    </Popup>
                    <Tooltip direction="top" offset={[0, -10]} opacity={1}>
                        {project.name}
                    </Tooltip>
                </Marker>
            ))}
        </MapContainer>
    );
};
