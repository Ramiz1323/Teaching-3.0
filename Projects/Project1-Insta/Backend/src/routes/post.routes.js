const { createPostController } = require("../controllers/post.controller");

const postRouter = require("express").Router();


postRouter.post("/", createPostController);

module.exports = postRouter;