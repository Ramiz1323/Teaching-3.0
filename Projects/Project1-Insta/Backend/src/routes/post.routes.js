const { createPostController, getPostController, getPostDetailsController } = require("../controllers/post.controller");
const postRouter = require("express").Router();
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() })

/**
 * POST - /api/posts
 */
postRouter.post("/", upload.single("image"), createPostController);

/**
 * GET - /api/posts
 */
postRouter.get("/", getPostController)

/**
 * GET -/api/posts/details/:postId
 */
postRouter.get("/details/:postId", getPostDetailsController)

module.exports = postRouter;