function ProjectCard({ project, taskCount, doneCount, onClick }) {
    const created = project.createdAt
        ? new Date(project.createdAt).toLocaleString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        })
        : '';

    return (
        <div className="card project-card" onClick={onClick}>
            <h3>{project.title}</h3>
            <p>{project.description || 'Без описания'}</p>
            <div className="project-card-footer">
                <span>Задач: {doneCount} / {taskCount}</span>
                <span>🕒 {created}</span>
            </div>
        </div>
    );
}

export default ProjectCard;