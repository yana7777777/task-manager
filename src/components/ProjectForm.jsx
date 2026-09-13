import { useState, useEffect } from 'react';

function ProjectForm({ onSubmit, onCancel, initialProject }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (initialProject) {
            setTitle(initialProject.title);
            setDescription(initialProject.description || '');
        }
    }, [initialProject]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) {
            setError('Введите название проекта');
            return;
        }
        onSubmit({ title: title.trim(), description: description.trim() });
        setTitle('');
        setDescription('');
        setError('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Название проекта</label>
                <input
                    type="text"
                    className="form-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Название проекта"
                />
                {error && <div className="form-error">{error}</div>}
            </div>

            <div className="form-group">
                <label>Описание</label>
                <textarea
                    className="form-textarea"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Кратко о проекте (необязательно)"
                />
            </div>

            <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={onCancel}>
                    Отмена
                </button>
                <button type="submit" className="btn btn-primary">
                    Сохранить
                </button>
            </div>
        </form>
    );
}

export default ProjectForm;