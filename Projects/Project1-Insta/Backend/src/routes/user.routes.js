const { followUserController, unfollowUserController } = require('../controllers/user.controller');
const identifyUser = require('../middlewares/auth.middleware');

const userRouter = require('express').Router();

/**
 * @route POST - /api/users/follow/:username
 * @description Follow a user
 * @access Private
 */
userRouter.post('/follow/:username', identifyUser, followUserController)

/**
 * @route POST - /api/users/unfollow/:username
 * @description Unfollow a user
 * @access Private
 */
userRouter.post('/unfollow/:username', identifyUser, unfollowUserController)

// userRouter.get("/profile", )
// userRouter.get("/status", )
// userRouter.get("/status/accept/:username", )
// userRouter.get("/status/reject/:username", )
// userRouter.get("/suggested", )


module.exports = userRouter;