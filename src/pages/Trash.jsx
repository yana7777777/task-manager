import { useData } from '../context/DataContext';

function Trash() {
    const { projects, trash, restoreFromTrash, clearTrash } = useData();

    const formatDate = (iso) => {
        return new Date(iso).toLocaleString('ru-RU');
    };

    return (
        <div>
            <div className="section-header">
                <h1 className="page-title" style={{ marginBottom: 0 }}>Корзина</h1>
                {trash.length > 0 && (
                    <button
                        className="btn btn-danger"
                        onClick={() => {
                            if (window.confirm('Очистить корзину полностью? Восстановить будет нельзя.')) {
                                clearTrash();
                            }
                        }}
                    >
                        Очистить корзину
                    </button>
                )}
            </div>

            {trash.length === 0 ? (
                <div className="empty-state" style={{ marginTop: '24px' }}>
                    <div className="empty-state-icon">🗑️</div>
                    <p>Корзина пуста</p>
                </div>
            ) : (
                <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {trash.map((item) => {
                        const blocked = item.type === 'task' && !projects.some(project => project.id === item.data.projectId);
                        return (
                        <div key={`${item.type}-${item.data.id}-${item.deletedAt}`} className="trash-item">
                            <div className="trash-info">
                <span className="trash-title">
                  {item.type === 'project' ? '📁' : '📝'} {item.data?.title}
                </span>
                                <span className="trash-date">
                  Удалено: {formatDate(item.deletedAt)}
                </span>
                                {blocked && <span className="trash-date">Сначала восстановите проект задачи.</span>}
                            </div>
                            <button
                                className="btn btn-success btn-sm"
                                disabled={blocked}
                                onClick={() => restoreFromTrash(item)}
                            >
                                ♻️ Восстановить
                            </button>
                        </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default Trash;
