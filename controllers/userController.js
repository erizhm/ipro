const { User, Profile } = require('../models')
const { signToken } = require('../helpers/jwt.js')
const { comparePassword } = require('../helpers/bcrypt.js')

class UserController {

    static async register(req, res, next) {
        try {
            const { email, password, gender, lookingFor, dateOfBirth, city } = req.body

            const newUser = await User.create({ email, password })

            await Profile.create({ gender, lookingFor, dateOfBirth, city, userId: newUser.id })

            res.status(201).json({ message: 'User created successfully' })
        } catch (err) {
            next(err)
        }
    }

    static async login(req, res, next) {
        try {
            const { email, password } = req.body

            if (!email || !password) {
                throw { name: "BadRequest", message: 'Email and password are required' }
            }

            const user = await User.findOne({ where: { email } })
            
            if (!user) {
                throw { name: "Unauthorized" , message: 'Invalid email or password' }
            }

            const isPasswordValid = comparePassword(password, user.password)

            if (!isPasswordValid) {
                throw { name: "Unauthorized" , message: 'Invalid email or password' }
            }

            const access_token = signToken({ id: user.id, email: user.email })
            
            res.status(200).json({ access_token })
        } catch (err) {
            next(err)
        }
    }
    


}

module.exports = UserController