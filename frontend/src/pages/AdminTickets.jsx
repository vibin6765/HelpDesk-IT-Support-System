
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function AdminTickets() {
    const [tickets, setTickets] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [error, setError] = useState("");

    const fetchTickets = async () => {
        try {
            const params = {};

            if (search.trim()) params.search = search.trim();
            if (status) params.status = status;

            const response = await api.get("/tickets", { params });

            const data = response.data;
            setTickets(Array.isArray(data) ? data : data.tickets || []);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load tickets.");
        }
    };

    useEffect(() => {
        fetchTickets();
    }, [status]);

    const updateStatus = async (ticketId, newStatus) => {
        try {
            setError("");

            await api.patch(`/tickets/${ticketId}/status`, {
                status: newStatus
            });

            await fetchTickets();
        } catch (err) {
            setError(err.response?.data?.message || "Unable to update status.");
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchTickets();
    };

    return (
        <div>
            <h1 className="mb-2 text-2xl font-bold">Manage Tickets</h1>
            <p className="mb-6 text-sm text-slate-500">
                Review and update submitted support requests.
            </p>

            <form onSubmit={handleSearch} className="mb-5 flex flex-wrap gap-3">
                <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search ticket..."
                    className="min-w-48 flex-1 rounded-lg border bg-white p-3"
                />

                <select
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                    className="rounded-lg border bg-white p-3"
                >
                    <option value="">All statuses</option>
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>On Hold</option>
                    <option>Resolved</option>
                </select>

                <button className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white">
                    Search
                </button>
            </form>

            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

            <div className="overflow-x-auto rounded-xl border bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="border-b bg-slate-50 text-slate-500">
                        <tr>
                            <th className="p-4">Ticket</th>
                            <th className="p-4">Created By</th>
                            <th className="p-4">Priority</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Update Status</th>
                            <th className="p-4">Details</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tickets.map(ticket => (
                            <tr key={ticket._id} className="border-b last:border-0">
                                <td className="p-4 font-medium">{ticket.title}</td>
                                <td className="p-4">
                                    {ticket.createdBy?.name || "Unknown"}
                                </td>
                                <td className="p-4">{ticket.priority}</td>
                                <td className="p-4">{ticket.status}</td>
                                <td className="p-4">
                                    <select
                                        value={ticket.status}
                                        onChange={e => updateStatus(ticket._id, e.target.value)}
                                        className="rounded-lg border p-2"
                                    >
                                        <option>Open</option>
                                        <option>In Progress</option>
                                        <option>On Hold</option>
                                        <option>Resolved</option>
                                    </select>
                                </td>
                                <td className="p-4">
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

                {tickets.length === 0 && (
                    <p className="p-6 text-center text-slate-500">
                        No tickets found.
                    </p>
                )}
            </div>
        </div>
    );
}

export default AdminTickets;
