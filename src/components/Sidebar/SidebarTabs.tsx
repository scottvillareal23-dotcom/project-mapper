import './SidebarTabs.css';

export interface SidebarTab {
    id: string;
    label: string;
    icon?: string;
}

interface SidebarTabsProps {
    tabs: SidebarTab[];
    activeTab: string;
    onTabChange: (tabId: string) => void;
}

export const SidebarTabs = ({ tabs, activeTab, onTabChange }: SidebarTabsProps) => {
    return (
        <div className="sidebar-tabs">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => onTabChange(tab.id)}
                >
                    {tab.icon && <span className="tab-icon">{tab.icon}</span>}
                    {tab.label}
                </button>
            ))}
        </div>
    );
};
