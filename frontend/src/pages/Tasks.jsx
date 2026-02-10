import { useState, useEffect } from 'react';
import { tasksAPI } from '../services/api';
import TaskTable from '../components/TaskTable';
import TaskModal from '../components/TaskModal';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [filteredTasks, setFilteredTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        fetchTasks();
    }, []);

    useEffect(() => {
        filterTasks();
    }, [tasks, searchQuery, statusFilter]);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const data = await tasksAPI.getTasks();
            setTasks(data);
        } catch (error) {
            console.error('Failed to fetch tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterTasks = () => {
        let filtered = [...tasks];

        if (statusFilter !== 'all') {
            filtered = filtered.filter(task => task.status === statusFilter);
        }

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(task =>
                task.title.toLowerCase().includes(query) ||
                (task.description && task.description.toLowerCase().includes(query))
            );
        }

        setFilteredTasks(filtered);
    };

    const handleAddTask = () => {
        setEditingTask(null);
        setShowModal(true);
    };

    const handleEditTask = (task) => {
        setEditingTask(task);
        setShowModal(true);
    };

    const handleSubmitTask = async (taskData) => {
        try {
            if (editingTask) {
                await tasksAPI.updateTask(editingTask.id, taskData);
            } else {
                await tasksAPI.createTask(taskData);
            }
            await fetchTasks();
            setShowModal(false);
        } catch (error) {
            throw new Error(error.response?.data?.detail || 'Failed to save task');
        }
    };

    const handleDeleteTask = async (taskId) => {
        if (!window.confirm('Are you sure you want to delete this task?')) {
            return;
        }

        try {
            await tasksAPI.deleteTask(taskId);
            await fetchTasks();
        } catch (error) {
            alert('Failed to delete task');
        }
    };

    return (
        <div className="tasks-page">
            <div className="page-header mb-4">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <h2 className="fw-bold mb-0">Tasks</h2>
                        <p className="text-muted mb-0">Manage your tasks efficiently</p>
                    </div>
                    <button className="btn btn-primary" onClick={handleAddTask}>
                        <i className="bi bi-plus-circle me-2"></i>
                        Add Task
                    </button>
                </div>
            </div>

            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-8">
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-search"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search tasks by title or description..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-4">
                            <select
                                className="form-select"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="all">All Tasks</option>
                                <option value="pending">Pending</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card shadow-sm">
                <div className="card-body">
                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    ) : (
                        <TaskTable
                            tasks={filteredTasks}
                            onEdit={handleEditTask}
                            onDelete={handleDeleteTask}
                        />
                    )}
                </div>
            </div>

            <TaskModal
                show={showModal}
                onHide={() => setShowModal(false)}
                onSubmit={handleSubmitTask}
                task={editingTask}
            />
        </div>
    );
};

export default Tasks;
