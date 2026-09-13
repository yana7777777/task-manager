import { useState, useEffect } from 'react';

function TaskForm({ onSubmit, onCancel, initialTask }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [status, setStatus] = useState('todo');
    const [error, setError] = useState('');

    useEffect(() => {
        if (initialTask) {
            setTitle(initialTask.title);
            setDescription(initialTask.description || '');
            setPriority(initialTask.priority);
            setStatus(initialTask.status);
        }
    }, [initialTask]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) {
            setError('Введите название задачи');
            return;
        }
        onSubmit({
            title: title.trim(),
            description: description.trim(),
            priority,
            status,
        });
        setTitle('');
        setDescription('');
        setPriority('medium');
        setStatus('todo');
        setError('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Название задачи</label>
                <input
                    type="text"
                    className="form-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Что нужно сделать?"
                />
                {error && <div className="form-error">{error}</div>}
            </div>

            <div className="form-group">
                <label>Описание</label>
                <textarea
                    className="form-textarea"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Подробности (необязательно)"
                />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label>Приоритет</label>
                    <select
                        className="form-select"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="low">Низкий</option>
                        <option value="medium">Средний</option>
                        <option value="high">Высокий</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Статус</label>
                    <select
                        className="form-select"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="todo">К выполнению</option>
                        <option value="in_progress">В работе</option>
                        <option value="done">Выполнено</option>
                    </select>
                </div>
            </div>

            <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={onCancel}>
                    Отмена
                </button>
                <button type="submit" className="btn btn-primary">
                    {initialTask ? 'Сохранить' : 'Создать'}
                </button>
            </div>
        </form>
    );
}

export default TaskForm;