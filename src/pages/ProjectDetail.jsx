import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import Modal from '../components/Modal';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';
import ProjectForm from '../components/ProjectForm';

function ProjectDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { projects, tasks, addTask, updateTask, deleteTask, deleteProject, updateProject } = useData();

    const projectId = Number(id);
    const project = projects.find(p => p.id === projectId);

    const [showAddModal, setShowAddModal] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [editingProject, setEditingProject] = useState(false);
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterPriority, setFilterPriority] = useState('all');
    const [sortBy, setSortBy] = useState('newest');

    if (!project) {
        return (
            <div className="empty-state">
                <p>Проект не найден</p>
                <button className="btn btn-primary" onClick={() => navigate('/projects')}>
                    Вернуться к проектам
                </button>
            </div>
        );
    }

    const projectTasks = tasks.filter(t => t.projectId === projectId);

    let filtered = projectTasks;
    if (filterStatus !== 'all') {
        filtered = filtered.filter(t => t.status === filterStatus);
    }
    if (filterPriority !== 'all') {
        filtered = filtered.filter(t => t.priority === filterPriority);
    }

    const sorted = [...filtered].sort((a, b) => {
        if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
        if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
        if (sortBy === 'priority') {
            const order = { high: 0, medium: 1, low: 2 };
            return order[a.priority] - order[b.priority];
        }
        return 0;
    });

    const handleAddTask = (data) => {
        addTask(projectId, data.title, data.description, data.priority, data.status);
        setShowAddModal(false);
    };

    const handleEditTask = (data) => {
        updateTask(editingTask.id, data);
        setEditingTask(null);
    };

    const handleEditProject = (data) => {
        updateProject(projectId, data.title, data.description);
        setEditingProject(false);
    };

    const handleToggleStatus = (taskId, newStatus) => {
        updateTask(taskId, { status: newStatus });
    };

    const handleDeleteProject = () => {
        if (window.confirm('Удалить проект и все его задачи?')) {
            deleteProject(projectId);
            navigate('/projects');
        }
    };

    return (
        <div>
            <button className="back-link" onClick={() => navigate('/projects')}>
                ← Назад к проектам
            </button>

            <div className="section-header">
                <h1 className="page-title" style={{ marginBottom: 0 }}>{project.title}</h1>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
                        + Новая задача
                    </button>
                    <button className="btn btn-secondary" onClick={() => setEditingProject(true)}>
                        ✏️ Редактировать
                    </button>
                    <button className="btn btn-danger" onClick={handleDeleteProject}>
                        Удалить проект
                    </button>
                </div>
            </div>

            {project.description && (
                <p style={{ color: 'white', marginBottom: '20px', opacity: 0.9 }}>
                    {project.description}
                </p>
            )}

            <div className="filter-bar">
                <select
                    className="form-select"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                >
                    <option value="all">Все статусы</option>
                    <option value="todo">К выполнению</option>
                    <option value="in_progress">В работе</option>
                    <option value="done">Выполнено</option>
                </select>

                <select
                    className="form-select"
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                >
                    <option value="all">Все приоритеты</option>
                    <option value="high">Высокий</option>
                    <option value="medium">Средний</option>
                    <option value="low">Низкий</option>
                </select>

                <select
                    className="form-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="newest">Сначала новые</option>
                    <option value="oldest">Сначала старые</option>
                    <option value="priority">По приоритету</option>
                </select>
            </div>

            {sorted.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">📝</div>
                    <p>{projectTasks.length === 0 ? 'Задач пока нет' : 'Ничего не найдено по фильтрам'}</p>
                    {projectTasks.length === 0 && (
                        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
                            Создать первую задачу
                        </button>
                    )}
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {sorted.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggleStatus={handleToggleStatus}
                            onEdit={setEditingTask}
                            onDelete={deleteTask}
                        />
                    ))}
                </div>
            )}

            {showAddModal && (
                <Modal title="Новая задача" onClose={() => setShowAddModal(false)}>
                    <TaskForm
                        onSubmit={handleAddTask}
                        onCancel={() => setShowAddModal(false)}
                    />
                </Modal>
            )}

            {editingTask && (
                <Modal title="Редактировать задачу" onClose={() => setEditingTask(null)}>
                    <TaskForm
                        onSubmit={handleEditTask}
                        onCancel={() => setEditingTask(null)}
                        initialTask={editingTask}
                    />
                </Modal>
            )}

            {editingProject && (
                <Modal title="Редактировать проект" onClose={() => setEditingProject(false)}>
                    <ProjectForm
                        onSubmit={handleEditProject}
                        onCancel={() => setEditingProject(false)}
                        initialProject={project}
                    />
                </Modal>
            )}
        </div>
    );
}

export default ProjectDetail;