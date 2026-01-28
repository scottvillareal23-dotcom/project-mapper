import { useState, useEffect } from 'react';
import type { Project, ProjectStatus } from '../types';

interface ProjectFormProps {
    initialData?: Partial<Project>;
    onSubmit: (data: Omit<Project, 'id'>) => void;
    onCancel: () => void;
}

export const ProjectForm = ({ initialData, onSubmit, onCancel }: ProjectFormProps) => {
    const [name, setName] = useState(initialData?.name || '');
    const [description, setDescription] = useState(initialData?.description || '');
    const [status, setStatus] = useState<ProjectStatus>(initialData?.status || 'planned');
    const [lat, setLat] = useState(initialData?.location?.lat?.toString() || '');
    const [lng, setLng] = useState(initialData?.location?.lng?.toString() || '');

    useEffect(() => {
        if (initialData) {
            setName(initialData.name || '');
            setDescription(initialData.description || '');
            setStatus(initialData.status || 'planned');
            setLat(initialData.location?.lat?.toString() || '');
            setLng(initialData.location?.lng?.toString() || '');
        }
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            name,
            description,
            status,
            location: {
                lat: parseFloat(lat),
                lng: parseFloat(lng)
            },
            startDate: initialData?.startDate || new Date().toISOString().split('T')[0],
            imageUrl: initialData?.imageUrl
        });
    };

    const inputStyle = {
        width: '100%',
        padding: '0.5rem',
        borderRadius: '4px',
        border: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        marginBottom: '1rem'
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '0.5rem',
        fontSize: '0.875rem',
        color: 'var(--text-secondary)'
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label style={labelStyle}>Project Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={inputStyle}
                />
            </div>

            <div>
                <label style={labelStyle}>Description</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    style={{ ...inputStyle, minHeight: '80px' }}
                />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                    <label style={labelStyle}>Latitude</label>
                    <input
                        type="number"
                        step="any"
                        value={lat}
                        onChange={(e) => setLat(e.target.value)}
                        required
                        style={inputStyle}
                    />
                </div>
                <div style={{ flex: 1 }}>
                    <label style={labelStyle}>Longitude</label>
                    <input
                        type="number"
                        step="any"
                        value={lng}
                        onChange={(e) => setLng(e.target.value)}
                        required
                        style={inputStyle}
                    />
                </div>
            </div>

            <div>
                <label style={labelStyle}>Status</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                    style={inputStyle}
                >
                    <option value="planned">Planned</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button
                    type="button"
                    onClick={onCancel}
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '4px',
                        border: '1px solid var(--border-color)',
                        background: 'transparent',
                        color: 'var(--text-primary)',
                        cursor: 'pointer'
                    }}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '4px',
                        border: 'none',
                        background: '#3b82f6',
                        color: 'white',
                        cursor: 'pointer'
                    }}
                >
                    Save Project
                </button>
            </div>
        </form>
    );
};
