import { createContext, useContext, useSyncExternalStore } from 'react';
import { useAuth } from './AuthContext';

const DataContext = createContext();
const EMPTY = '{"projects":[],"tasks":[],"trash":[]}';
const changed = new EventTarget();

function subscribe(listener) {
    window.addEventListener('storage', listener);
    changed.addEventListener('change', listener);
    return () => {
        window.removeEventListener('storage', listener);
        changed.removeEventListener('change', listener);
    };
}

function readData(id) {
    if (id == null) return EMPTY;
    return localStorage.getItem(`data_${id}`) ?? JSON.stringify({
        projects: JSON.parse(localStorage.getItem(`projects_${id}`) ?? '[]'),
        tasks: JSON.parse(localStorage.getItem(`tasks_${id}`) ?? '[]'),
        trash: JSON.parse(localStorage.getItem(`trash_${id}`) ?? '[]'),
    });
}

const makeId = () => Date.now() * 1024 + Math.floor(Math.random() * 1024);
const nextId = (items) => Math.max(makeId(), ...items.map(item => item.id + 1));
const matches = (entry, item) =>
    entry.type === item.type && entry.data.id === item.data.id && entry.deletedAt === item.deletedAt;

export function DataProvider({ children }) {
    const { user } = useAuth();
    const id = user?.id;
    const snapshot = useSyncExternalStore(subscribe, () => readData(id));
    const { projects, tasks, trash } = JSON.parse(snapshot);

    function change(update) {
        if (id == null) return;
        const key = `data_${id}`;
        const commit = () => {
            const data = JSON.parse(readData(id));
            update(data);
            localStorage.setItem(key, JSON.stringify(data));
            changed.dispatchEvent(new Event('change'));
        };
        const operation = navigator.locks
            ? navigator.locks.request(key, commit)
            : Promise.resolve().then(commit);
        return operation.catch(() => window.alert('Не удалось сохранить изменения. Повторите действие.'));
    }

    const addProject = (title, description) => change(data => {
        const known = [...data.projects, ...data.trash.filter(item => item.type === 'project').map(item => item.data)];
        data.projects.push({ id: nextId(known), title, description, createdAt: new Date().toISOString() });
    });

    const updateProject = (id, title, description) => change(data => {
        data.projects = data.projects.map(project => project.id === id ? { ...project, title, description } : project);
    });

    const deleteProject = (id) => change(data => {
        const project = data.projects.find(item => item.id === id);
        if (!project) return;
        const tasks = data.tasks.filter(task => task.projectId === id);
        data.trash.push({ type: 'project', data: project, tasks, deletedAt: new Date().toISOString() });
        data.projects = data.projects.filter(item => item.id !== id);
        data.tasks = data.tasks.filter(task => task.projectId !== id);
    });

    const addTask = (projectId, title, description, priority, status = 'todo') => change(data => {
        if (!data.projects.some(project => project.id === projectId)) {
            throw new Error('Project was removed');
        }
        const known = [...data.tasks, ...data.trash.flatMap(item => item.type === 'task' ? [item.data] : item.tasks ?? [])];
        data.tasks.push({ id: nextId(known), projectId, title, description, priority, status, createdAt: new Date().toISOString() });
    });

    const updateTask = (id, updates) => change(data => {
        data.tasks = data.tasks.map(task => task.id === id ? { ...task, ...updates } : task);
    });

    const deleteTask = (id) => change(data => {
        const task = data.tasks.find(item => item.id === id);
        if (!task) return;
        data.trash.push({ type: 'task', data: task, deletedAt: new Date().toISOString() });
        data.tasks = data.tasks.filter(item => item.id !== id);
    });

    const restoreFromTrash = (item) => change(data => {
        const index = data.trash.findIndex(entry => matches(entry, item));
        if (index === -1) return;
        if (item.type === 'task') {
            if (!data.projects.some(project => project.id === item.data.projectId)) return;
            data.tasks.push(item.data);
        } else {
            data.projects.push(item.data);
            data.tasks.push(...(item.tasks ?? []));
        }
        data.trash.splice(index, 1);
    });

    const clearTrash = () => change(data => { data.trash = []; });

    return (
        <DataContext.Provider value={{
            projects, tasks, trash, addProject, updateProject, deleteProject,
            addTask, updateTask, deleteTask, restoreFromTrash, clearTrash,
        }}>
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    return useContext(DataContext);
}
