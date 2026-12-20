
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Ticket, Clock, CheckCircle, Plus } from "lucide-react";
import api from "../services/api";

function Dashboard() {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const response = await api.get("/tickets");

                const data = response.data;
                setTickets(Array.isArray(data) ? data : data.tickets || []);
            } catch (err) {
                setError(err.response?.data?.message || "Unable to load tickets.");
            } finally {
                setLoading(false);
            }
        };

        fetchTickets();
    }, []);

    const counts = {
        total: tickets.length,
        open: tickets.filter(t => t.status === "Open").length,
        progress: tickets.filter(t => t.status === "In Progress").length,
        resolved: tickets.filter(t => t.status === "Resolved").length
    };

    const cards = [
        { label: "Total Tickets", value: counts.total, icon: Ticket },
        { label: "Open Tickets", value: counts.open, icon: Clock },
        { label: "In Progress", value: counts.progress, icon: Clock },
        { label: "Resolved", value: counts.resolved, icon: CheckCircle }
    ];

    return (
        <div>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        My Dashboard
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Track your IT support requests.
                    </p>
                </div>

                <Link
                    to="/tickets/new"
                    className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                    <Plus size={18} /> Create Ticket
                </Link>
            </div>

            {error && <p className="mb-4 text-red-600">{error}</p>}

            {loading ? (
                <p>Loading tickets...</p>
            ) : (
                <>
                    <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                        {cards.map(({ label, value, icon: Icon }) => (
                            <div key={label} className="rounded-xl border bg-white p-5 shadow-sm">
                                <div className="mb-4 flex items-center justify-between">
                                    <p className="text-sm text-slate-500">{label}</p>
                                    <Icon className="text-indigo-600" size={22} />
                                </div>
                                <p className="text-3xl font-bold text-slate-800">{value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="rounded-xl border bg-white p-6">
                        <h2 className="mb-5 text-lg font-bold">Recent Tickets</h2>

                        {tickets.length === 0 ? (
                            <p className="text-slate-500">
                                You haven't created any tickets yet.
                            </p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="border-b text-slate-500">
                                        <tr>
                                            <th className="p-3">Title</th>
                                            <th className="p-3">Category</th>
                                            <th className="p-3">Priority</th>
                                            <th className="p-3">Status</th>
                                            <th className="p-3">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {tickets.slice(0, 8).map(ticket => (
                                            <tr key={ticket._id} className="border-b last:border-0">
                                                <td className="p-3 font-medium">{ticket.title}</td>
                                                <td className="p-3">{ticket.category}</td>
                                                <td className="p-3">{ticket.priority}</td>
                                                <td className="p-3">{ticket.status}</td>
                                                <td className="p-3">
                                                    <Link
                                                        to={`/tickets/${ticket._id}`}
                                                        className="font-semibold text-indigo-600"
                                                    >
                                                        View
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default Dashboard;
