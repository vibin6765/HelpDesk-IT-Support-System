
import { useEffect, useState } from "react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts";
import { Ticket, Clock, CheckCircle, PauseCircle } from "lucide-react";
import api from "../services/api";

const COLORS = ["#6366f1", "#f59e0b", "#10b981", "#64748b"];

function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get("/tickets/stats");
                setStats(response.data);
            } catch (err) {
                setError(err.response?.data?.message || "Unable to load dashboard.");
            }
        };

        fetchStats();
    }, []);

    if (error) return <p className="text-red-600">{error}</p>;
    if (!stats) return <p>Loading dashboard...</p>;

    const cards = [
        { label: "Total Tickets", value: stats.totalTickets, icon: Ticket },
        { label: "Open Tickets", value: stats.openTickets, icon: Clock },
        { label: "In Progress", value: stats.inProgressTickets, icon: Clock },
        { label: "Resolved", value: stats.resolvedTickets, icon: CheckCircle },
        { label: "On Hold", value: stats.onHoldTickets, icon: PauseCircle }
    ];

    const chartData = [
        { name: "Open", value: stats.openTickets },
        { name: "In Progress", value: stats.inProgressTickets },
        { name: "Resolved", value: stats.resolvedTickets },
        { name: "On Hold", value: stats.onHoldTickets }
    ];

    return (
        <div>
            <h1 className="mb-2 text-2xl font-bold">Admin Dashboard</h1>
            <p className="mb-7 text-sm text-slate-500">
                Monitor and manage all support tickets.
            </p>

            <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
                {cards.map(({ label, value, icon: Icon }) => (
                    <div key={label} className="rounded-xl border bg-white p-5 shadow-sm">
                        <div className="mb-4 flex justify-between">
                            <p className="text-sm text-slate-500">{label}</p>
                            <Icon className="text-indigo-600" size={22} />
                        </div>
                        <p className="text-3xl font-bold">{value}</p>
                    </div>
                ))}
            </div>

            <div className="rounded-xl border bg-white p-6">
                <h2 className="mb-5 text-lg font-bold">Ticket Status Overview</h2>

                {stats.totalTickets === 0 ? (
                    <p className="text-slate-500">No tickets available for analysis.</p>
                ) : (
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData.filter(item => item.value > 0)}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={105}
                                    label
                                >
                                    {chartData
                                        .filter(item => item.value > 0)
                                        .map((item, index) => (
                                            <Cell key={item.name} fill={COLORS[index]} />
                                        ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminDashboard;
