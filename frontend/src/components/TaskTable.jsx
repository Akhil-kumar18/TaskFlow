const TaskTable = ({ tasks, onEdit, onDelete }) => {
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getStatusBadge = (status) => {
        const badgeClass = status === 'completed' ? 'bg-success' : 'bg-warning';
        return <span className={`badge ${badgeClass}`}>{status}</span>;
    };

    if (tasks.length === 0) {
        return (
            <div className="text-center py-5">
                <i className="bi bi-inbox display-1 text-muted"></i>
                <p className="text-muted mt-3">No tasks found</p>
            </div>
        );
    }

    return (
        <div className="table-responsive">
            <table className="table table-hover">
                <thead className="table-light">
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Created</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map((task) => (
                        <tr key={task.id}>
                            <td className="fw-semibold">{task.title}</td>
                            <td>
                                <span className="text-truncate d-inline-block" style={{ maxWidth: '300px' }}>
                                    {task.description || '-'}
                                </span>
                            </td>
                            <td>{getStatusBadge(task.status)}</td>
                            <td className="text-muted">{formatDate(task.created_at)}</td>
                            <td>
                                <button
                                    className="btn btn-sm btn-outline-primary me-2"
                                    onClick={() => onEdit(task)}
                                    title="Edit task"
                                >
                                    <i className="bi bi-pencil"></i>
                                </button>
                                <button
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() => onDelete(task.id)}
                                    title="Delete task"
                                >
                                    <i className="bi bi-trash"></i>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TaskTable;
