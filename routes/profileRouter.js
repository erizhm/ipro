const express = require('express')
const router = express.Router()
const ProfileController = require('../controllers/profileController')
const upload = require('../helpers/upload')

router.get('/me', ProfileController.getProfile)
router.put('/me', ProfileController.updateProfile)
router.patch('/me', upload.single('photos'), ProfileController.updateProfile)

module.exports = router

