import { useState } from 'react';
import type { Project } from '../../types';
import { ProjectStatistics } from './ProjectStatistics';
import { SidebarTabs, type SidebarTab } from './SidebarTabs';
import { ProjectProgress } from './ProjectProgress';
import { ProjectTable } from './ProjectTable';
import './ProjectList.css';

interface ProjectListProps {
    projects: Project[];
    onProjectSelect: (project: Project) => void;
    selectedProjectId?: string;
    onEdit: (project: Project) => void;
    onDelete: (projectId: string) => void;
    onAdd: () => void;
}

const TABS: SidebarTab[] = [
    { id: 'projects', label: 'Projects', icon: '📍' },
    { id: 'progress', label: 'Progress', icon: '📊' },
    { id: 'table', label: 'Table', icon: '📋' }
];

export const ProjectList = ({
    projects,
    onProjectSelect,
    selectedProjectId,
    onEdit,
    onDelete,
    onAdd
}: ProjectListProps) => {
    const [activeTab, setActiveTab] = useState('projects');

    return (
        <div className="project-list-container">
            <ProjectStatistics projects={projects} />

            <SidebarTabs
                tabs={TABS}
                activeTab={activeTab}
                onTabChange={setActiveTab}
            />

            {activeTab === 'projects' && (
                <>
                    <div className="project-list-header">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                            <div>
                                <h2>Projects</h2>
                                <span className="project-count">{projects.length} Locations</span>
                            </div>
                            <button
                                onClick={onAdd}
                                style={{
                                    padding: '0.25rem 0.75rem',
                                    backgroundColor: '#3b82f6',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontSize: '0.875rem'
                                }}
                            >
                                + Add
                            </button>
                        </div>
                    </div>
                    <div className="project-list-scroll">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className={`project-item ${selectedProjectId === project.id ? 'selected' : ''}`}
                                onClick={() => onProjectSelect(project)}
                            >
                                <div className="project-item-header">
                                    <h3>{project.name}</h3>
                                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                        <span className={`status-dot ${project.status}`} />
                                        <div className="project-actions" style={{ display: 'flex', gap: '0.25rem' }}>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); onEdit(project); }}
                                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', padding: '2px' }}
                                                title="Edit"
                                                className="action-btn"
                                            >
                                                ✏️
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); onDelete(project.id); }}
                                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', padding: '2px' }}
                                                title="Delete"
                                                className="action-btn"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <p className="project-desc">{project.description}</p>
                                <div className="project-meta">
                                    <span>{project.status}</span>
                                    {project.program && <span className="program-tag">{project.program}</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {activeTab === 'progress' && <ProjectProgress projects={projects} />}

            {activeTab === 'table' && <ProjectTable projects={projects} />}
        </div>
    );
};
