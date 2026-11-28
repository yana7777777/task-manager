function TaskItem({ task, onToggleStatus, onEdit, onDelete }) {
    const statusLabels = {
        todo: 'К выполнению',
        in_progress: 'В работе',
        done: 'Выполнено',
    };

    const priorityLabels = {
        low: 'Низкий',
        medium: 'Средний',
        high: 'Высокий',
    };

    const handleCheckbox = () => {
        if (task.status === 'done') {
            onToggleStatus(task.id, 'todo');
        } else {
            onToggleStatus(task.id, 'done');
        }
    };

    const created = task.createdAt
        ? new Date(task.createdAt).toLocaleString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        })
        : '';

    return (
        <div className={`task-item priority-${task.priority} status-${task.status}`}>
            <input
                type="checkbox"
                className="task-checkbox"
                checked={task.status === 'done'}
                aria-label={`Отметить задачу «${task.title}» выполненной`}
                onChange={handleCheckbox}
            />

            <div className="task-body">
                <div className="task-title">{task.title}</div>
                {task.description && (
                    <div className="task-description">{task.description}</div>
                )}
                <div className="task-meta">
          <span className={`badge badge-${task.status}`}>
            {statusLabels[task.status]}
          </span>
                    <span className={`badge badge-priority-${task.priority}`}>
            {priorityLabels[task.priority]}
          </span>
                    {created && (
                        <span className="badge" style={{ background: '#edf2f7', color: '#4a5568' }}>
              🕒 {created}
            </span>
                    )}
                </div>
            </div>

            <div className="task-actions">
                <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onEdit(task)}
                    title="Редактировать"
                >
                    ✏️
                </button>
                <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(task.id)}
                    title="Удалить"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
}

export default TaskItem;
