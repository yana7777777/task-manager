import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';
import Modal from '../components/Modal';

function AllTasks() {
    const { tasks, projects, updateTask, deleteTask } = useData();
    const [searchParams] = useSearchParams();
    const [filterStatus, setFilterStatus] = useState(searchParams.get('status') || 'all');
    const [filterPriority, setFilterPriority] = useState('all');
    const [sortBy, setSortBy] = useState('newest');
    const [editingTask, setEditingTask] = useState(null);

    let filtered = tasks;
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

    const getProjectTitle = (projectId) => {
        const project = projects.find(p => p.id === projectId);
        return project ? project.title : 'Без проекта';
    };

    const handleToggleStatus = (taskId, newStatus) => {
        updateTask(taskId, { status: newStatus });
    };

    const handleEditTask = (data) => {
        updateTask(editingTask.id, data);
        setEditingTask(null);
    };

    return (
        <div>
            <h1 className="page-title">Все задачи</h1>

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
                    <p>{tasks.length === 0 ? 'Задач пока нет' : 'Ничего не найдено по фильтрам'}</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {sorted.map(task => (
                        <div key={task.id}>
                            <div style={{ color: 'white', fontSize: '13px', marginBottom: '4px', opacity: 0.85 }}>
                                📁 {getProjectTitle(task.projectId)}
                            </div>
                            <TaskItem
                                task={task}
                                onToggleStatus={handleToggleStatus}
                                onEdit={setEditingTask}
                                onDelete={deleteTask}
                            />
                        </div>
                    ))}
                </div>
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
        </div>
    );
}

export default AllTasks;