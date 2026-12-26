const { createPostController, getPostController, getPostDetailsController, likePostController } = require("../controllers/post.controller");
const postRouter = require("express").Router();
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() })
const identifyUser = require("../middlewares/auth.middleware.js")

/**
 * POST - /api/posts
 * Create a post
 */
postRouter.post("/", upload.single("image"), identifyUser,  createPostController);

/**
 * GET - /api/posts
 */
postRouter.get("/", identifyUser, getPostController)

/**
 * GET -/api/posts/details/:postId
 */
postRouter.get("/details/:postId", identifyUser, getPostDetailsController)

/**
 * POST - /api/posts/like/:postId
 */
postRouter.post("/like/:postId", identifyUser, likePostController)


// postRouter.post("/unlike/:postId", )

module.exports = postRouter;