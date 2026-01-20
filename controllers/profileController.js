const { Profile, User } = require('../models');

class ProfileController {
    static async getProfile(req, res, next) {
        try {           
            const userId = req.user.id
            console.log("Mencari profil untuk userId:", userId);
            const profile = await Profile.findOne({
                where: { userId: userId },
                include: [{ model: User, attributes: ['email'] }]
            })

            if (!profile) throw { name: "NotFound" , message: "Profile not found" }
            res.status(200).json(profile)
        } catch (err) {
            next(err)
        }
    }

    static async updateProfile(req, res, next) {
        try {
            const userId = req.user.id
            const { firstName, lastName, gender, photos, dateOfBirth, education, interest, city } = req.body

            const profile = await Profile.findOne({ where: { userId } })
            if (!profile) throw { name: "NotFound" }

            let aiFormulaic = profile.aiFormulaic;
            if (education !== profile.education || interest !== profile.interest) {
            }

            await profile.update({
                firstName, lastName, gender, photos, dateOfBirth, education, interest, city, aiFormulaic
            })

            res.status(200).json({ message: "Profile updated successfully", profile })
        } catch (err) {
            next(err);
        }
    }
}

module.exports = ProfileController;