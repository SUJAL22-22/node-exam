const express = require("express");
const router = express.Router();
const articleController = require("../controllers/articleController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", articleController.getAllArticles);
router.get("/my-articles", protect, articleController.getMyArticles);

router.get("/articles/new", protect, articleController.getNewArticle);
router.post("/articles", protect, articleController.createArticle);

router.get("/articles/delete/:id", protect, articleController.deleteArticle);

router.get("/articles/edit/:id", protect, articleController.getEditArticle);
router.post("/articles/update/:id", protect, articleController.updateArticle);

module.exports = router;