
const Ticket = require("../models/Ticket");
const User = require("../models/User");
const mongoose = require("mongoose");

// 1. Create a new ticket
const createTicket = async (req, res) => {
    try {
        const { title, description, category, priority } = req.body;

        const ticket = await Ticket.create({
            title,
            description,
            category,
            priority: priority || "Medium",
            createdBy: req.user._id
        });

        res.status(201).json({
            message: "Ticket created successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create ticket",
            error: error.message
        });
    }
};

// 2. Get all tickets
const getTickets = async (req, res) => {
    try {
        const filter = {};

        // Admins can see all tickets.
        // Normal users can see tickets they created or were assigned.
        if (req.user.role !== "admin") {
            filter.$or = [
                { createdBy: req.user._id },
                { assignedTo: req.user._id }
            ];
        }

        // Optional status filter
        if (req.query.status) {
            filter.status = req.query.status;
        }

        // Optional category filter
        if (req.query.category) {
            filter.category = req.query.category;
        }

        // Optional priority filter
        if (req.query.priority) {
            filter.priority = req.query.priority;
        }

        // Optional title search
        if (req.query.search) {
            const safeSearch = req.query.search.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            filter.title = {
                $regex: safeSearch,
                $options: "i"
            };
        }

        const tickets = await Ticket.find(filter)
            .populate("createdBy", "name email")
            .populate("assignedTo", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: tickets.length,
            tickets
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve tickets",
            error: error.message
        });
    }
};

// 3. Get a single ticket
const getTicketById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid ticket ID"
            });
        }

        const ticket = await Ticket.findById(id)
            .populate("createdBy", "name email")
            .populate("assignedTo", "name email");

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        // Check whether the logged-in user created this ticket.
        const isCreator =
            ticket.createdBy &&
            ticket.createdBy._id.toString() === req.user._id.toString();

        // Check whether the logged-in user is assigned to this ticket.
        const isAssignedUser =
            ticket.assignedTo &&
            ticket.assignedTo._id.toString() === req.user._id.toString();

        // Admin, creator, or assigned user can view the ticket.
        if (
            req.user.role !== "admin" &&
            !isCreator &&
            !isAssignedUser
        ) {
            return res.status(403).json({
                message: "You are not allowed to view this ticket"
            });
        }

        res.status(200).json({ ticket });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve ticket",
            error: error.message
        });
    }
};

// 4. Update a ticket
const updateTicket = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid ticket ID"
            });
        }

        const ticket = await Ticket.findById(id);

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        // Only ticket owner or admin can update.
        if (
            req.user.role !== "admin" &&
            ticket.createdBy.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "You cannot update this ticket"
            });
        }

        // Only admins can change ticket status.
        if (
            req.body.status !== undefined &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                message: "Only admins can change ticket status"
            });
        }

        const allowedFields = [
            "title",
            "description",
            "category",
            "priority"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                ticket[field] = req.body[field];
            }
        });

        if (req.user.role === "admin" && req.body.status !== undefined) {
            ticket.status = req.body.status;
        }

        await ticket.save();

        res.status(200).json({
            message: "Ticket updated successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update ticket",
            error: error.message
        });
    }
};

// 5. Delete a ticket
const deleteTicket = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid ticket ID"
            });
        }

        const ticket = await Ticket.findById(id);

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        // Only ticket owner or admin can delete.
        if (
            req.user.role !== "admin" &&
            ticket.createdBy.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "You cannot delete this ticket"
            });
        }

        await ticket.deleteOne();

        res.status(200).json({
            message: "Ticket deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete ticket",
            error: error.message
        });
    }
};

// 6. Update ticket status (admin only)
const updateTicketStatus = async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Only admins can update ticket status"
            });
        }

        const { id } = req.params;
        const { status } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid ticket ID"
            });
        }

        const ticket = await Ticket.findById(id);

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        ticket.status = status;
        await ticket.save();

        res.status(200).json({
            message: "Ticket status updated successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update ticket status",
            error: error.message
        });
    }
};

// 7. Assign ticket to a support user (admin only)
const assignTicket = async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Only admins can assign tickets"
            });
        }

        const { id } = req.params;
        const { assignedTo } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid ticket ID"
            });
        }

        if (!mongoose.isValidObjectId(assignedTo)) {
            return res.status(400).json({
                message: "Invalid assigned user ID"
            });
        }

        const ticket = await Ticket.findById(id);

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        const assignedUser = await User.findById(assignedTo);

        if (!assignedUser) {
            return res.status(404).json({
                message: "Assigned user not found"
            });
        }

        ticket.assignedTo = assignedUser._id;
        await ticket.save();

        res.status(200).json({
            message: "Ticket assigned successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to assign ticket",
            error: error.message
        });
    }
};

// 8. Get ticket statistics (admin only)
const getTicketStats = async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Only admins can view ticket statistics"
            });
        }

        const totalTickets = await Ticket.countDocuments();

        const openTickets = await Ticket.countDocuments({
            status: "Open"
        });

        const inProgressTickets = await Ticket.countDocuments({
            status: "In Progress"
        });

        const onHoldTickets = await Ticket.countDocuments({
            status: "On Hold"
        });

        const resolvedTickets = await Ticket.countDocuments({
            status: "Resolved"
        });

        res.status(200).json({
            totalTickets,
            openTickets,
            inProgressTickets,
            onHoldTickets,
            resolvedTickets
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve ticket statistics",
            error: error.message
        });
    }
};

module.exports = {
    createTicket,
    getTickets,
    getTicketById,
    updateTicket,
    deleteTicket,
    updateTicketStatus,
    assignTicket,
    getTicketStats
};
