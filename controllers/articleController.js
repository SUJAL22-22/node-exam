const Article = require("../models/Article");
const User = require("../models/User");

exports.getAllArticles = async (req, res) => {
  const articles = await Article.find()
    .populate("author")
    .populate({
      path: "comments",
      populate: { path: "author" }
    });

  res.render("articleList", { articles, user: req.user });
};

exports.getMyArticles = async (req, res) => {
  const articles = await Article.find({ author: req.user.id });
  res.render("myArticles", { articles, user: req.user });
};

exports.getNewArticle = (req, res) => {
  res.render("articleForm", { user: req.user });
};

exports.createArticle = async (req, res) => {
  const article = await Article.create({
    title: req.body.title,
    content: req.body.content,
    author: req.user.id
  });

  await User.findByIdAndUpdate(req.user.id, {
    $push: { articles: article._id }
  });

  res.redirect("/");
};

exports.deleteArticle = async (req, res) => {
  const article = await Article.findById(req.params.id);

  if (
    article.author.toString() !== req.user.id &&
    req.user.role !== "admin"
  ) {
    return res.send("Access Denied");
  }

  await Article.findByIdAndDelete(req.params.id);
  res.redirect("/");
};

exports.getEditArticle = async (req, res) => {
  const article = await Article.findById(req.params.id);

  if (
    article.author.toString() !== req.user.id &&
    req.user.role !== "admin"
  ) {
    return res.send("Access Denied");
  }

  res.render("editArticle", { article, user: req.user });
};

exports.updateArticle = async (req, res) => {
  const article = await Article.findById(req.params.id);

  if (
    article.author.toString() !== req.user.id &&
    req.user.role !== "admin"
  ) {
    return res.send("Access Denied");
  }

  await Article.findByIdAndUpdate(req.params.id, {
    title: req.body.title,
    content: req.body.content
  });

  res.redirect("/");
};