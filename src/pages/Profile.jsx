import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

function Profile() {
    const { user } = useAuth();
    const { projects, tasks, trash } = useData();
    const navigate = useNavigate();

    const totalTasks = tasks.length;
    const doneTasks = tasks.filter(t => t.status === 'done').length;
    const inProgressTasks = tasks.filter(t => t.status === 'in_progress').length;
    const todoTasks = tasks.filter(t => t.status === 'todo').length;

    return (
        <div>
            <h1 className="page-title">Привет, {user?.name}! 👋</h1>

            <div className="stats-grid">
                <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => navigate('/projects')}>
                    <div className="stat-value">{projects.length}</div>
                    <div className="stat-label">Проектов</div>
                </div>
                <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => navigate('/tasks')}>
                    <div className="stat-value">{totalTasks}</div>
                    <div className="stat-label">Всего задач</div>
                </div>
                <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => navigate('/tasks?status=done')}>
                    <div className="stat-value">{doneTasks}</div>
                    <div className="stat-label">Выполнено</div>
                </div>
                <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => navigate('/tasks?status=in_progress')}>
                    <div className="stat-value">{inProgressTasks}</div>
                    <div className="stat-label">В работе</div>
                </div>
                <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => navigate('/tasks?status=todo')}>
                    <div className="stat-value">{todoTasks}</div>
                    <div className="stat-label">К выполнению</div>
                </div>
            </div>

            <div className="section">
                <div className="section-header">
                    <h2 className="section-title">Быстрые действия</h2>
                </div>
                <div className="card-grid">
                    <div className="card project-card" onClick={() => navigate('/projects')}>
                        <h3>📁 Мои проекты</h3>
                        <p>Управление проектами и задачами</p>
                        <div className="project-card-footer">
                            <span>{projects.length} проектов</span>
                            <span>→</span>
                        </div>
                    </div>

                    <div className="card project-card" onClick={() => navigate('/tasks')}>
                        <h3>📝 Все задачи</h3>
                        <p>Просмотр и фильтрация всех задач</p>
                        <div className="project-card-footer">
                            <span>{totalTasks} задач</span>
                            <span>→</span>
                        </div>
                    </div>

                    <div className="card project-card" onClick={() => navigate('/trash')}>
                        <h3>🗑️ Корзина</h3>
                        <p>Восстановление удалённых элементов</p>
                        <div className="project-card-footer">
                            <span>{trash.length} элементов</span>
                            <span>→</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="section">
                <div className="section-header">
                    <h2 className="section-title">Мой профиль</h2>
                </div>
                <div className="card">
                    <p style={{ marginBottom: '8px' }}>
                        <strong>Имя:</strong> {user?.name}
                    </p>
                    <p style={{ marginBottom: '8px' }}>
                        <strong>Email:</strong> {user?.email}
                    </p>
                    <p>
                        <strong>Роль:</strong>{' '}
                        {user?.role === 'admin' ? '👑 Администратор' : '👤 Пользователь'}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Profile;