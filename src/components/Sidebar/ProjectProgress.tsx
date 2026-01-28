import type { Project } from '../../types';
import './ProjectProgress.css';

interface ProjectProgressProps {
    projects: Project[];
}

export const ProjectProgress = ({ projects }: ProjectProgressProps) => {
    // Group projects by program
    const groupedProjects = projects.reduce((acc, project) => {
        const program = project.program || 'Others';
        if (!acc[program]) {
            acc[program] = [];
        }
        acc[program].push(project);
        return acc;
    }, {} as Record<string, Project[]>);

    // Order: LEED, INSPIRE, Others
    const orderedPrograms = ['LEED', 'INSPIRE', 'Others'].filter(p => groupedProjects[p]);

    return (
        <div className="project-progress-scroll">
            {orderedPrograms.map(program => (
                <div key={program} className="program-section">
                    <h3 className="program-title">{program} Projects</h3>
                    <div className="program-projects">
                        {groupedProjects[program].map(project => (
                            <div key={project.id} className="progress-item">
                                <div className="progress-header">
                                    <span className="project-name">{project.name}</span>
                                    <span className="progress-value">{project.progress || 0}%</span>
                                </div>
                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${project.progress || 0}%` }}
                                        data-status={project.status}
                                    />
                                </div>
                                <div className="progress-meta">
                                    <span className={`status-badge small ${project.status}`}>
                                        {project.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};
