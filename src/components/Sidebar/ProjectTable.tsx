import type { Project } from '../../types';
import './ProjectTable.css';

interface ProjectTableProps {
    projects: Project[];
}

export const ProjectTable = ({ projects }: ProjectTableProps) => {
    return (
        <div className="project-table-container">
            <table className="project-table">
                <thead>
                    <tr>
                        <th>Project</th>
                        <th>Program</th>
                        <th>Status</th>
                        <th>%</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map(project => (
                        <tr key={project.id}>
                            <td title={project.name}>{project.name}</td>
                            <td>{project.program || '-'}</td>
                            <td>
                                <span className={`status-pill ${project.status}`}>
                                    {project.status.charAt(0)}
                                </span>
                            </td>
                            <td>{project.progress || 0}%</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
