import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

function Layout() {
    const { user, logout } = useAuth();
    const { trash } = useData();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const initials = user?.name
        ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
        : '?';

    return (
        <div className="layout">
            <nav className="navbar" aria-label="Основная навигация">
                <NavLink className="navbar-brand" to="/profile">
                    <span className="brand-mark" aria-hidden="true">✓</span> Task Manager
                </NavLink>

                <div className="navbar-menu">
                    <NavLink to="/profile" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
                        <span aria-hidden="true">◈</span> Обзор
                    </NavLink>
                    <NavLink to="/projects" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
                        <span aria-hidden="true">▦</span> Проекты
                    </NavLink>
                    <NavLink to="/tasks" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
                        <span aria-hidden="true">☷</span> Задачи
                    </NavLink>
                    <NavLink to="/trash" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
                        <span aria-hidden="true">♲</span> Корзина {trash.length > 0 && `(${trash.length})`}
                    </NavLink>
                </div>

                <div className="nav-user">
                    <div className="nav-avatar">{initials}</div>
                    <span>{user?.name}</span>
                    <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                        Выйти
                    </button>
                </div>
            </nav>

            <main className="container">
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;
