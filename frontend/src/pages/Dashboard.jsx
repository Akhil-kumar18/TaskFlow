import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { tasksAPI } from '../services/api';
import StatsCard from '../components/StatsCard';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const data = await tasksAPI.getTaskStats();
            setStats(data);
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-page">
            <div className="page-header mb-4">
                <h2 className="fw-bold">Welcome back, {user?.name}! </h2>
                <p className="text-muted">Here's what's happening with your tasks today.</p>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <div className="row">
                    <StatsCard
                        title="Total Tasks"
                        value={stats.total}
                        icon="bi-list-check"
                        color="text-primary"
                        bgColor="bg-primary-subtle"
                    />
                    <StatsCard
                        title="Completed Tasks"
                        value={stats.completed}
                        icon="bi-check-circle"
                        color="text-success"
                        bgColor="bg-success-subtle"
                    />
                    <StatsCard
                        title="Pending Tasks"
                        value={stats.pending}
                        icon="bi-clock-history"
                        color="text-warning"
                        bgColor="bg-warning-subtle"
                    />
                </div>
            )}

            <div className="mt-5">
                <div className="card shadow-sm">
                    <div className="card-body text-center py-5">
                        <i className="bi bi-rocket-takeoff display-1 text-primary mb-3"></i>
                        <h4>Ready to be productive?</h4>
                        <p className="text-muted mb-4">Manage your tasks efficiently and stay organized.</p>
                        <a href="/tasks" className="btn btn-primary btn-lg">
                            <i className="bi bi-plus-circle me-2"></i>
                            Go to Tasks
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
