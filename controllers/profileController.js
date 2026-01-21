const { Profile, User } = require('../models')
const cloudinary = require('cloudinary').v2

class ProfileController {
    static async getProfile(req, res, next) {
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

    static async updateProfile(req, res, next) {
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
}

module.exports = ProfileController