import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export function DataProvider({ children }) {
    const { user } = useAuth();
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [trash, setTrash] = useState([]);

    useEffect(() => {
        if (!user) {
            setProjects([]);
            setTasks([]);
            setTrash([]);
            return;
        }
        const savedProjects = JSON.parse(localStorage.getItem(`projects_${user.id}`) || '[]');
        const savedTasks = JSON.parse(localStorage.getItem(`tasks_${user.id}`) || '[]');
        const savedTrash = JSON.parse(localStorage.getItem(`trash_${user.id}`) || '[]');
        setProjects(savedProjects);
        setTasks(savedTasks);
        setTrash(savedTrash);
    }, [user]);

    useEffect(() => {
        if (!user) return;
        localStorage.setItem(`projects_${user.id}`, JSON.stringify(projects));
        localStorage.setItem(`tasks_${user.id}`, JSON.stringify(tasks));
        localStorage.setItem(`trash_${user.id}`, JSON.stringify(trash));
    }, [projects, tasks, trash, user]);

    // Projects
    const addProject = (title, description) => {
        const newProject = {
            id: Date.now(),
            title,
            description,
            createdAt: new Date().toISOString(),
        };
        setProjects([...projects, newProject]);
    };

    const updateProject = (id, title, description) => {
        setProjects(projects.map(p => p.id === id ? { ...p, title, description } : p));
    };

    const deleteProject = (id) => {
        const project = projects.find(p => p.id === id);
        const projectTasks = tasks.filter(t => t.projectId === id);
        setTrash([...trash, { type: 'project', data: project, tasks: projectTasks, deletedAt: new Date().toISOString() }]);
        setProjects(projects.filter(p => p.id !== id));
        setTasks(tasks.filter(t => t.projectId !== id));
    };

    // Tasks
    const addTask = (projectId, title, description, priority, status = 'todo') => {
        const newTask = {
            id: Date.now(),
            projectId,
            title,
            description,
            priority,
            status,
            createdAt: new Date().toISOString(),
        };
        setTasks([...tasks, newTask]);
    };

    const updateTask = (id, updates) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
    };

    const deleteTask = (id) => {
        const task = tasks.find(t => t.id === id);
        setTrash([...trash, { type: 'task', data: task, deletedAt: new Date().toISOString() }]);
        setTasks(tasks.filter(t => t.id !== id));
    };

    const restoreFromTrash = (trashId) => {
        const item = trash.find((_, i) => i === trashId);
        if (!item) return;
        if (item.type === 'task') {
            setTasks([...tasks, item.data]);
        } else if (item.type === 'project') {
            setProjects([...projects, item.data]);
            if (item.tasks) setTasks([...tasks, ...item.tasks]);
        }
        setTrash(trash.filter((_, i) => i !== trashId));
    };

    const clearTrash = () => setTrash([]);

    return (
        <DataContext.Provider value={{
            projects, tasks, trash,
            addProject, updateProject, deleteProject,
            addTask, updateTask, deleteTask,
            restoreFromTrash, clearTrash
        }}>
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    return useContext(DataContext);
}