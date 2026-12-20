
const express = require("express");
const { body } = require("express-validator");

const protect = require("../middlewares/authMiddleware");
const adminOnly = require("../middlewares/adminMiddleware");
const validateRequest = require("../middlewares/validateRequest");

const {
    createTicket,
    getTickets,
    getTicketById,
    updateTicket,
    deleteTicket,
    updateTicketStatus,
    assignTicket,
    getTicketStats
} = require("../controllers/ticketController");

const {
    addComment,
    getComments
} = require("../controllers/commentController");

const router = express.Router();

// All ticket routes require authentication
router.use(protect);

// ========================================
// 1. CREATE TICKET
// ========================================

router.post(
    "/",
    [
        body("title")
            .trim()
            .notEmpty()
            .withMessage("Ticket title is required")
            .isLength({ max: 100 })
            .withMessage("Title cannot exceed 100 characters"),

        body("description")
            .trim()
            .notEmpty()
            .withMessage("Description is required"),

        body("category")
            .isIn(["Hardware", "Software", "Network", "Other"])
            .withMessage("Invalid ticket category"),

        body("priority")
            .optional()
            .isIn(["Low", "Medium", "High"])
            .withMessage("Invalid priority")
    ],
    validateRequest,
    createTicket
);

// ========================================
// 2. ADMIN DASHBOARD STATISTICS
// ========================================

router.get(
    "/stats",
    adminOnly,
    getTicketStats
);

// ========================================
// 3. GET ALL TICKETS
// ========================================

router.get("/", getTickets);

// ========================================
// 4. UPDATE TICKET STATUS (ADMIN ONLY)
// ========================================

router.patch(
    "/:id/status",
    adminOnly,
    [
        body("status")
            .isIn(["Open", "In Progress", "On Hold", "Resolved"])
            .withMessage("Invalid ticket status")
    ],
    validateRequest,
    updateTicketStatus
);

// ========================================
// 5. ASSIGN TICKET (ADMIN ONLY)
// ========================================

router.patch(
    "/:id/assign",
    adminOnly,
    [
        body("assignedTo")
            .isMongoId()
            .withMessage("A valid user ID is required")
    ],
    validateRequest,
    assignTicket
);

// ========================================
// 6. ADD COMMENT
// ========================================

router.post(
    "/:ticketId/comments",
    [
        body("message")
            .trim()
            .notEmpty()
            .withMessage("Comment cannot be empty")
            .isLength({ max: 1000 })
            .withMessage("Comment cannot exceed 1000 characters")
    ],
    validateRequest,
    addComment
);

// ========================================
// 7. GET TICKET COMMENTS
// ========================================

router.get(
    "/:ticketId/comments",
    getComments
);

// ========================================
// 8. GET INDIVIDUAL TICKET
// ========================================

router.get("/:id", getTicketById);

// ========================================
// 9. UPDATE TICKET
// ========================================

router.put(
    "/:id",
    [
        body("title")
            .optional()
            .trim()
            .notEmpty()
            .withMessage("Title cannot be empty")
            .isLength({ max: 100 })
            .withMessage("Title cannot exceed 100 characters"),

        body("description")
            .optional()
            .trim()
            .notEmpty()
            .withMessage("Description cannot be empty"),

        body("category")
            .optional()
            .isIn(["Hardware", "Software", "Network", "Other"])
            .withMessage("Invalid category"),

        body("priority")
            .optional()
            .isIn(["Low", "Medium", "High"])
            .withMessage("Invalid priority"),

        body("status")
            .optional()
            .isIn(["Open", "In Progress", "On Hold", "Resolved"])
            .withMessage("Invalid status")
    ],
    validateRequest,
    updateTicket
);

// ========================================
// 10. DELETE TICKET
// ========================================

router.delete("/:id", deleteTicket);

// ========================================
// EXPORT ROUTER
// ========================================

module.exports = router;
