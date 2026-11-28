import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import Modal from '../components/Modal';
import ProjectCard from '../components/ProjectCard';

function Projects() {
    const { projects, tasks, addProject } = useData();
    const navigate = useNavigate();

    const [params, setParams] = useSearchParams();
    const showModal = params.get('new') === '1';
    const openModal = () => setParams({ new: '1' }, { replace: true });
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) {
            setError('Введите название проекта');
            return;
        }
        addProject(title.trim(), description.trim());
        setTitle('');
        setDescription('');
        setError('');
        setParams({}, { replace: true });
    };

    const closeModal = () => {
        setTitle('');
        setDescription('');
        setError('');
        setParams({}, { replace: true });
    };

    return (
        <div>
            <div className="section-header">
                <h1 className="page-title" style={{ marginBottom: 0 }}>Мои проекты</h1>
                <button className="btn btn-primary" onClick={openModal}>
                    + Новый проект
                </button>
            </div>

            {projects.length === 0 ? (
                <div className="empty-state" style={{ marginTop: '24px' }}>
                    <div className="empty-state-icon">📁</div>
                    <p>У вас пока нет проектов</p>
                    <button className="btn btn-primary" onClick={openModal}>
                        Создать первый проект
                    </button>
                </div>
            ) : (
                <div className="card-grid" style={{ marginTop: '24px' }}>
                    {projects.map((project) => {
                        const projectTasks = tasks.filter(t => t.projectId === project.id);
                        const doneCount = projectTasks.filter(t => t.status === 'done').length;
                        return (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                taskCount={projectTasks.length}
                                doneCount={doneCount}
                                onClick={() => navigate(`/projects/${project.id}`)}
                            />
                        );
                    })}
                </div>
            )}

            {showModal && (
                <Modal title="Новый проект" onClose={closeModal}>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Название проекта</label>
                            <input
                                type="text"
                                className="form-input"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Например: Рабочие задачи"
                            />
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

                        {error && <div className="form-error">{error}</div>}

                        <div className="modal-actions">
                            <button type="button" className="btn btn-secondary" onClick={closeModal}>
                                Отмена
                            </button>
                            <button type="submit" className="btn btn-primary">
                                Создать
                            </button>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    );
}

export default Projects;
