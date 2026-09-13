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
            <nav className="navbar">
                <div className="navbar-brand" onClick={() => navigate('/profile')}>
                    Task Manager
                </div>

                <div className="navbar-menu">
                    <NavLink to="/profile" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
                        Профиль
                    </NavLink>
                    <NavLink to="/projects" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
                        Проекты
                    </NavLink>
                    <NavLink to="/tasks" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
                        Задачи
                    </NavLink>
                    <NavLink to="/trash" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
                        Корзина {trash.length > 0 && `(${trash.length})`}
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

            <div className="container">
                <Outlet />
            </div>
        </div>
    );
}

export default Layout;