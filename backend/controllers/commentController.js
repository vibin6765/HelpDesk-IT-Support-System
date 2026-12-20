
const Comment = require("../models/Comment");
const Ticket = require("../models/Ticket");
const mongoose = require("mongoose");

// 1. Check whether the user can access this ticket
const canAccessTicket = (ticket, user) => {
    if (!ticket || !user) {
        return false;
    }

    const userId = user._id.toString();
    const creatorId = ticket.createdBy.toString();

    const assignedUserId = ticket.assignedTo
        ? ticket.assignedTo.toString()
        : null;

    return (
        user.role === "admin" ||
        creatorId === userId ||
        assignedUserId === userId
    );
};

// 2. Add a comment
const addComment = async (req, res) => {
    try {
        const { message } = req.body;
        const { ticketId } = req.params;

        // Validate ticket ID
        if (!mongoose.isValidObjectId(ticketId)) {
            return res.status(400).json({
                message: "Invalid ticket ID"
            });
        }

        // Find ticket
        const ticket = await Ticket.findById(ticketId);

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        // Check access permission
        if (!canAccessTicket(ticket, req.user)) {
            return res.status(403).json({
                message: "You cannot comment on this ticket"
            });
        }

        // Create comment
        const comment = await Comment.create({
            ticketId,
            userId: req.user._id,
            message
        });

        // Populate user details
        const populatedComment = await Comment.findById(comment._id)
            .populate("userId", "name role");

        return res.status(201).json({
            message: "Comment added successfully",
            comment: populatedComment
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to add comment",
            error: error.message
        });
    }
};

// 3. Get all comments for a ticket
const getComments = async (req, res) => {
    try {
        const { ticketId } = req.params;

        // Validate ticket ID
        if (!mongoose.isValidObjectId(ticketId)) {
            return res.status(400).json({
                message: "Invalid ticket ID"
            });
        }

        // Find ticket
        const ticket = await Ticket.findById(ticketId);

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        // Check access permission
        if (!canAccessTicket(ticket, req.user)) {
            return res.status(403).json({
                message: "You cannot view these comments"
            });
        }

        // Retrieve comments
        const comments = await Comment.find({ ticketId })
            .populate("userId", "name role")
            .sort({ createdAt: 1 });

        return res.status(200).json({
            count: comments.length,
            comments
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to retrieve comments",
            error: error.message
        });
    }
};

module.exports = {
    addComment,
    getComments
};
