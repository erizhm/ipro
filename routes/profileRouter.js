const express = require('express')
const router = express.Router()
const ProfileController = require('../controllers/profileController')
const upload = require('../helpers/upload')

router.get('/:id', ProfileController.getProfileById)
router.get('/me', ProfileController.getMyProfile)
router.put('/me', ProfileController.updateMyProfile)
router.patch('/me', upload.single('photos'), ProfileController.updateMyProfile)
router.get('/discovery', ProfileController.getAllProfiles)

module.exports = router

