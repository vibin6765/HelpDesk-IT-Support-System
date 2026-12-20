
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function CreateTicket() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "Software",
        priority: "Medium"
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.title.trim() || !formData.description.trim()) {
            setError("Please complete all required fields.");
            return;
        }

        try {
            setLoading(true);

            await api.post("/tickets", formData);

            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to create ticket.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mx-auto max-w-3xl">
            <h1 className="mb-2 text-2xl font-bold">Create Support Ticket</h1>
            <p className="mb-7 text-sm text-slate-500">
                Describe your IT problem so the support team can assist you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border bg-white p-6 shadow-sm">

                <div>
                    <label className="mb-2 block text-sm font-semibold">Ticket Title *</label>
                    <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        maxLength={100}
                        placeholder="Example: Laptop not connecting to Wi-Fi"
                        className="w-full rounded-lg border p-3 outline-none focus:border-indigo-600"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold">Description *</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Explain the issue in detail..."
                        className="w-full rounded-lg border p-3 outline-none focus:border-indigo-600"
                    />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full rounded-lg border p-3"
                        >
                            <option>Hardware</option>
                            <option>Software</option>
                            <option>Network</option>
                            <option>Other</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold">Priority</label>
                        <select
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                            className="w-full rounded-lg border p-3"
                        >
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                        </select>
                    </div>
                </div>

                {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

                <button
                    disabled={loading}
                    className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                    {loading ? "Submitting..." : "Submit Ticket"}
                </button>
            </form>
        </div>
    );
}

export default CreateTicket;
