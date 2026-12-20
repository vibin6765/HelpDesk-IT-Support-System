
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function TicketDetails() {
    const { id } = useParams();

    const [ticket, setTicket] = useState(null);
    const [comments, setComments] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchDetails = async () => {
        try {
            const [ticketResponse, commentResponse] = await Promise.all([
                api.get(`/tickets/${id}`),
                api.get(`/tickets/${id}/comments`)
            ]);

            const ticketData = ticketResponse.data;
            setTicket(ticketData.ticket || ticketData);

            setComments(
                commentResponse.data.comments || []
            );
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load ticket.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDetails();
    }, [id]);

    const addComment = async (e) => {
        e.preventDefault();

        if (!message.trim()) return;

        try {
            setError("");

            await api.post(`/tickets/${id}/comments`, {
                message: message.trim()
            });

            setMessage("");
            await fetchDetails();
        } catch (err) {
            setError(err.response?.data?.message || "Unable to add comment.");
        }
    };

    if (loading) return <p>Loading ticket...</p>;

    if (!ticket) {
        return (
            <div>
                <p className="text-red-600">{error || "Ticket not found."}</p>
                <Link to="/dashboard" className="text-indigo-600">Back to dashboard</Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl">
            <Link to="/dashboard" className="mb-5 inline-block text-sm font-semibold text-indigo-600">
                ← Back to Dashboard
            </Link>

            <div className="rounded-xl border bg-white p-6 shadow-sm">
                <h1 className="mb-3 text-2xl font-bold">{ticket.title}</h1>

                <div className="mb-5 flex flex-wrap gap-3 text-sm">
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-700">
                        {ticket.category}
                    </span>
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700">
                        {ticket.priority}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                        {ticket.status}
                    </span>
                </div>

                <h2 className="mb-2 font-semibold">Description</h2>
                <p className="whitespace-pre-wrap text-slate-600">
                    {ticket.description}
                </p>

                <p className="mt-5 text-xs text-slate-400">
                    Created: {new Date(ticket.createdAt).toLocaleString()}
                </p>
            </div>

            <div className="mt-7 rounded-xl border bg-white p-6">
                <h2 className="mb-5 text-lg font-bold">Comments</h2>

                {comments.length === 0 ? (
                    <p className="text-sm text-slate-500">No comments yet.</p>
                ) : (
                    <div className="mb-6 space-y-4">
                        {comments.map(comment => (
                            <div key={comment._id} className="rounded-lg bg-slate-50 p-4">
                                <div className="mb-2 flex justify-between gap-3">
                                    <strong className="text-sm">
                                        {comment.userId?.name || "User"}
                                    </strong>
                                    <span className="text-xs text-slate-400">
                                        {new Date(comment.createdAt).toLocaleString()}
                                    </span>
                                </div>
                                <p className="text-sm text-slate-700">{comment.message}</p>
                            </div>
                        ))}
                    </div>
                )}

                {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

                <form onSubmit={addComment}>
                    <textarea
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                        rows={3}
                        maxLength={1000}
                        placeholder="Write a comment..."
                        className="mb-3 w-full rounded-lg border p-3 outline-none focus:border-indigo-600"
                    />
                    <button className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">
                        Add Comment
                    </button>
                </form>
            </div>
        </div>
    );
}

export default TicketDetails;
