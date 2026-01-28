import { useState, useEffect } from 'react';
import type { Project, Location } from './types';
import 'leaflet/dist/leaflet.css';
import './index.css';
import { ProjectMap } from './components/Map/ProjectMap';
import { ProjectList } from './components/Sidebar/ProjectList';
import { mockProjects } from './data/mockProjects';
import { Modal } from './components/UI/Modal';
import { ProjectForm } from './components/ProjectForm';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, writeBatch } from 'firebase/firestore';
import { db } from './firebase';

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | undefined>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>();
  const [newProjectLocation, setNewProjectLocation] = useState<Location | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Subscribe to Firestore updates
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'projects'), (snapshot) => {
      const projectsData = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
      })) as Project[];
      setProjects(projectsData);
      setIsLoading(false);
      setError(null);
    }, (err) => {
      console.error("Error fetching projects:", err);
      setError(err.message);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleProjectSelect = (project: Project) => {
    setSelectedProjectId(project.id);
  };

  const handleAddProject = (location: Location) => {
    setEditingProject(undefined);
    setNewProjectLocation(location);
    setIsModalOpen(true);
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setNewProjectLocation(undefined);
    setIsModalOpen(true);
  };

  const handleDeleteProject = async (projectId: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      try {
        await deleteDoc(doc(db, 'projects', projectId));
        if (selectedProjectId === projectId) {
          setSelectedProjectId(undefined);
        }
      } catch (error) {
        console.error("Error deleting project:", error);
        alert("Failed to delete project");
      }
    }
  };

  const handleSaveProject = async (data: Omit<Project, 'id'>) => {
    try {
      // Remove undefined fields to prevent Firestore errors
      const cleanData = Object.fromEntries(
        Object.entries(data).filter(([_, v]) => v !== undefined)
      );

      if (editingProject) {
        // Update existing
        const projectRef = doc(db, 'projects', editingProject.id);
        await updateDoc(projectRef, cleanData);
      } else {
        // Add new
        await addDoc(collection(db, 'projects'), {
          ...cleanData,
          // We don't need to manually set ID, Firestore does it, 
          // but our type expects it. The snapshot listener maps doc.id to id.
        });
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error saving project:", error);
      alert("Failed to save project. Check console for details.");
    }
  };

  const handleMigrateData = async () => {
    if (confirm('This will upload all mock projects to Firebase. Continue?')) {
      setIsLoading(true);
      const batch = writeBatch(db);
      const projectsRef = collection(db, 'projects');

      mockProjects.forEach(project => {
        // Create a new doc ref for each project
        const newDocRef = doc(projectsRef);
        // Exclude the ID from the data as Firestore generates it (or we could use the mock ID)
        const { id, ...projectData } = project;
        batch.set(newDocRef, projectData);
      });

      try {
        await batch.commit();
        alert('Migration successful!');
      } catch (error) {
        console.error("Migration failed:", error);
        alert('Migration failed. Check console.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100%' }}>
      <header style={{
        padding: '0 1rem',
        height: '60px',
        backgroundColor: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 1000
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            Project Location Mapper
          </h1>
          {isLoading && <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Loading...</span>}
          {error && <span style={{ fontSize: '0.8rem', color: '#ef4444', fontWeight: 'bold' }}>Error: {error}</span>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {projects.length === 0 && !isLoading && !error && (
            <button
              onClick={handleMigrateData}
              style={{
                fontSize: '0.8rem',
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
                border: '1px solid var(--border-color)',
                cursor: 'pointer',
                backgroundColor: '#eab308',
                color: 'white'
              }}
            >
              Upload Mock Data
            </button>
          )}
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            v1.1 (Firebase)
          </div>
        </div>
      </header>

      <main style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <ProjectList
          projects={projects}
          onProjectSelect={handleProjectSelect}
          selectedProjectId={selectedProjectId}
          onEdit={handleEditProject}
          onDelete={handleDeleteProject}
          onAdd={() => setIsModalOpen(true)}
        />
        <div style={{ flex: 1, position: 'relative' }}>
          <ProjectMap
            projects={projects}
            selectedProjectId={selectedProjectId}
            onMapClick={handleAddProject}
          />
        </div>
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProject ? 'Edit Project' : 'Add New Project'}
      >
        <ProjectForm
          initialData={editingProject || (newProjectLocation ? { location: newProjectLocation } : undefined)}
          onSubmit={handleSaveProject}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  )
}

export default App
