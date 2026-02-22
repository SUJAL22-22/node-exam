const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const commentController = require("../controllers/commentController");

router.post("/comments/:articleId", protect, commentController.addComment);
router.get("/comments/delete/:id/:articleId", protect, commentController.deleteComment);

module.exports = router;