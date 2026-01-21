const { Profile, User } = require('../models')
const cloudinary = require('cloudinary').v2
const { Op } = require('sequelize')

class ProfileController {
    static async getMyProfile(req, res, next) {
        try {
            const userId = req.user.id

            const profile = await Profile.findOne({
                where: { userId: userId },
                include: [{ model: User, attributes: ['email'] }]
            })

            if (!profile) throw { name: "NotFound", message: "Profile not found" }

            res.status(200).json(profile)
        } catch (err) {
            next(err)
        }
    }

    // static async updateProfile(req, res, next) {
    //     try {
    //         const userId = req.user.id
    //         const { firstName, lastName, gender, lookingFor, photos, dateOfBirth, education, interest, city } = req.body

    //         const profile = await Profile.findOne({ where: { userId } })
    //         if (!profile) throw { name: "NotFound", message: "Profile not found" }

    //         await profile.update({
    //             firstName, lastName, gender, lookingFor, photos, dateOfBirth, education, interest, city
    //         })

    //         res.status(200).json({ message: "Profile updated successfully", profile })
    //     } catch (err) {
    //         next(err)
    //     }
    // }

    // static async updateProfile(req, res, next) {
    //     try {
    //         const userId = req.user.id
    //         const { firstName, lastName, gender, lookingFor, dateOfBirth, education, interest, city } = req.body

    //         const profile = await Profile.findOne({ where: { userId } })
    //         if (!profile) throw { name: "NotFound", message: "Profile not found" }

    //         let updateData = {
    //             firstName, lastName, gender, lookingFor, dateOfBirth, education, interest, city
    //         }

    //         if (req.file) {
    //             updateData.photos = req.file.path
    //         }

    //         await profile.update(updateData)

    //         res.status(200).json({
    //             message: "Profile updated successfully",
    //             profile
    //         })
    //     } catch (err) {
    //         next(err)
    //     }
    // }

    static async updateMyProfile(req, res, next) {
        try {
            const userId = req.user.id
            const { firstName, lastName, gender, lookingFor, education, interest, city, dateOfBirth } = req.body

            const profile = await Profile.findOne({ where: { userId } })

            if (!profile) throw { name: "NotFound", message: "Profile not found" };

            let photoUrl = profile.photos

            if (req.file) {
                const uploadResult = await new Promise((resolve, reject) => {
                    const stream = cloudinary.uploader.upload_stream(
                        { folder: "bucinhub_images" },
                        (error, result) => {
                            if (error) return reject(error)
                            resolve(result)
                        }
                    )
                    stream.end(req.file.buffer)
                })

                photoUrl = uploadResult.secure_url
            }

            await profile.update({
                firstName,
                lastName,
                gender,
                lookingFor,
                photos: photoUrl,
                dateOfBirth,
                education,
                interest,
                city
            })

            res.status(200).json({
                message: "Profile updated successfully",
                profile
            })
        } catch (err) {
            next(err)
        }
    }

    static async getAllProfiles(req, res, next) {
        try {
            const userId = req.user.id

            const myProfile = await Profile.findOne({ where: { userId } })
            if (!myProfile) throw { name: "NotFound", message: "Please create your profile first" }

            const discovery = await Profile.findAll({
                where: {
                    userId: { [Op.ne]: userId },
                    gender: myProfile.lookingFor,
                },
                attributes: ['userId', 'firstName', 'lastName', 'photos', 'city', 'interest'],
                include: [{ model: User, attributes: ['email'] }]
            })

            res.status(200).json(discovery)
        } catch (err) {
            next(err)
        }
    }

    static async getProfileById(req, res, next) {
        try {
            const { id } = req.params

            const profile = await Profile.findOne({
                where: { userId: id },
                include: [{
                    model: User,
                    attributes: ['email']
                }]
            })

            if (!profile) throw { name: "NotFound", message: "User profile not found" };

            res.status(200).json(profile)
        } catch (err) {
            next(err)
        }
    }
}

module.exports = ProfileController

