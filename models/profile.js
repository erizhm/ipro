'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Profile extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Profile.belongsTo(models.User, { foreignKey: 'userId' });
    }
  }
  Profile.init({
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    firstName: {
      type: DataTypes.STRING,
    },
    lastName: {
      type: DataTypes.STRING,
    },
    gender: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Gender cannot be empty'
        },
        notNull: {
          msg: 'Gender is required'
        },
      }
    },
    lookingFor: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'both',
      validate: {
        notEmpty: {
          msg: 'Please specify your preference'
        },
        notNull: {
          msg: 'Preference is required'
        },
      }
    },
    photos: {
      type: DataTypes.TEXT,
    },
    dateOfBirth: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Date of Birth cannot be empty'
        },
        notNull: {
          msg: 'Date of Birth is required'
        },
      }
    },
    education: {
      type: DataTypes.STRING,
    },
    interest: {
      type: DataTypes.TEXT,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Please enter your city'
        },
        notNull: {
          msg: 'Please enter your city'
        },
      }
    }
  }, {
    sequelize,
    modelName: 'Profile',
  });
  return Profile;
};