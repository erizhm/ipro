const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');
const authenticate = require('../middlewares/authentication.js')

const profileRouter = require('./profileRouter.js');
const interactRouter = require('./interactRouter.js');

router.use('/profile', authenticate, profileRouter);
router.use('/bond', authenticate, interactRouter);

router.post('/register', UserController.register)
router.post('/login', UserController.login)
router.post('/google-login', UserController.googleLogin)

module.exports = router