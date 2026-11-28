import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

export default function Profile() {
    const { user } = useAuth();
    const { projects, tasks } = useData();
    const done = tasks.filter(task => task.status === 'done').length;
    const progress = tasks.length ? Math.round(done / tasks.length * 100) : 0;
    const stats = [
        ['Проекты', projects.length, '/projects', '▦'],
        ['К выполнению', tasks.filter(task => task.status === 'todo').length, '/tasks?status=todo', '○'],
        ['В работе', tasks.filter(task => task.status === 'in_progress').length, '/tasks?status=in_progress', '◔'],
        ['Выполнено', done, '/tasks?status=done', '✓'],
    ];
    const recent = projects.slice(-4).reverse();

    return (
        <>
            <section className="overview-hero">
                <div>
                    <p className="overview-date">{new Intl.DateTimeFormat('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())}</p>
                    <h1>Привет, {user.name}!</h1>
                    <p>{projects.length ? 'Продолжите работу над проектами или откройте список задач.' : 'Создайте проект, чтобы собрать задачи в одном месте.'}</p>
                    <Link className="btn btn-primary" to="/projects?new=1">＋ Новый проект</Link>
                </div>
                <div className="overview-motif" aria-hidden="true"><i /><i /><i /></div>
            </section>

            <div className="stats-grid">
                {stats.map(([label, count, path, icon]) => (
                    <Link className="stat-card" key={path} to={path}>
                        <span className="stat-icon" aria-hidden="true">{icon}</span>
                        <span className="stat-value">{count}</span>
                        <span className="stat-label">{label}</span>
                    </Link>
                ))}
            </div>

            <div className="overview-grid">
                <section className="card overview-panel">
                    <div className="section-header">
                        <h2 className="section-title">Недавние проекты</h2>
                        <Link className="panel-link" to="/projects">Все проекты →</Link>
                    </div>
                    {recent.length ? recent.map(project => (
                        <Link className="overview-project" key={project.id} to={`/projects/${project.id}`}>
                            <span className="stat-icon" aria-hidden="true">▦</span>
                            <strong>{project.title}</strong>
                            <span aria-hidden="true">→</span>
                        </Link>
                    )) : <div className="overview-empty">Здесь появятся ваши проекты.<Link className="panel-link" to="/projects?new=1">Создать проект →</Link></div>}
                </section>
                <section className="card overview-panel">
                    <h2 className="section-title">Прогресс задач</h2>
                    <div className="overview-progress"><strong>{progress}%</strong><span>{done} из {tasks.length} выполнено</span></div>
                    <progress aria-label="Доля выполненных задач" value={progress} max={100} />
                    <Link className="panel-link" to="/tasks">Все задачи →</Link>
                </section>
            </div>
            <details className="account-details">
                <summary>Мой аккаунт</summary>
                <p>{user.email} · {user.role === 'admin' ? 'Администратор' : 'Пользователь'}</p>
            </details>
        </>
    );
}
