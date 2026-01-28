import albay from './geojson/albay.json';
import camarinesNorte from './geojson/camarines_norte.json';
import camarinesSur from './geojson/camarines_sur.json';
import catanduanes from './geojson/catanduanes.json';
import masbate from './geojson/masbate.json';
import sorsogon from './geojson/sorsogon.json';

// Assign colors for each province to distinct them
const provinceColors: Record<string, string> = {
    'Albay': '#ef4444', // red
    'Camarines Norte': '#f97316', // orange
    'Camarines Sur': '#eab308', // yellow
    'Catanduanes': '#22c55e', // green
    'Masbate': '#3b82f6', // blue
    'Sorsogon': '#a855f7', // purple
};

// Helper to inject properties if needed, or just combine them
const processGeoJson = (data: any, provinceName: string) => {
    return {
        ...data,
        features: data.features.map((f: any) => ({
            ...f,
            properties: {
                ...f.properties,
                province: provinceName,
                color: provinceColors[provinceName]
            }
        }))
    };
};

export const bicolGeoJson = {
    type: "FeatureCollection",
    features: [
        ...processGeoJson(albay, 'Albay').features,
        ...processGeoJson(camarinesNorte, 'Camarines Norte').features,
        ...processGeoJson(camarinesSur, 'Camarines Sur').features,
        ...processGeoJson(catanduanes, 'Catanduanes').features,
        ...processGeoJson(masbate, 'Masbate').features,
        ...processGeoJson(sorsogon, 'Sorsogon').features,
    ]
};
