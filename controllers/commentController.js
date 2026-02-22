const Comment = require("../models/Comment");
const Article = require("../models/Article");

exports.addComment = async (req, res) => {
  const comment = await Comment.create({
    text: req.body.text,
    author: req.user.id,
    article: req.params.articleId
  });

  await Article.findByIdAndUpdate(req.params.articleId, {
    $push: { comments: comment._id }
  });

  res.redirect("/");
};

exports.deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);

  if (
    comment.author.toString() !== req.user.id &&
    req.user.role !== "admin"
  ) {
    return res.send("Access Denied");
  }

  await Comment.findByIdAndDelete(req.params.id);

  await Article.findByIdAndUpdate(req.params.articleId, {
    $pull: { comments: req.params.id }
  });

  res.redirect("/");
};