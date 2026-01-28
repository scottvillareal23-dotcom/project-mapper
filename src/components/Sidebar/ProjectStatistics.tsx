import type { Project } from '../../types';
import './ProjectStatistics.css';

interface ProjectStatisticsProps {
    projects: Project[];
}

export const ProjectStatistics = ({ projects }: ProjectStatisticsProps) => {
    const total = projects.length;

    const counts = {
        active: projects.filter(p => p.status === 'active').length,
        planned: projects.filter(p => p.status === 'planned').length,
        completed: projects.filter(p => p.status === 'completed').length
    };

    const percentages = {
        active: total ? (counts.active / total) * 100 : 0,
        planned: total ? (counts.planned / total) * 100 : 0,
        completed: total ? (counts.completed / total) * 100 : 0
    };

    return (
        <div className="project-statistics">
            <div className="stats-card">
                <div className="stats-total">
                    <h3>Total Projects</h3>
                    <div className="count">{total}</div>
                </div>

                <div className="stats-bar">
                    {percentages.active > 0 && (
                        <div
                            className="stat-segment active"
                            style={{ width: `${percentages.active}%` }}
                            title="Active"
                        />
                    )}
                    {percentages.planned > 0 && (
                        <div
                            className="stat-segment planned"
                            style={{ width: `${percentages.planned}%` }}
                            title="Planned"
                        />
                    )}
                    {percentages.completed > 0 && (
                        <div
                            className="stat-segment completed"
                            style={{ width: `${percentages.completed}%` }}
                            title="Completed"
                        />
                    )}
                </div>

                <div className="stats-legend">
                    <div className="legend-item">
                        <span className="legend-dot active" />
                        <span>Active</span>
                        <span className="legend-count">{counts.active}</span>
                    </div>
                    <div className="legend-item">
                        <span className="legend-dot planned" />
                        <span>Planned</span>
                        <span className="legend-count">{counts.planned}</span>
                    </div>
                    <div className="legend-item">
                        <span className="legend-dot completed" />
                        <span>Done</span>
                        <span className="legend-count">{counts.completed}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
