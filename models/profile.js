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
      allowNull: false
    },
    lookingFor: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'both'
    },
    photos: {
      type: DataTypes.TEXT,
    },
    dateOfBirth: {
      type: DataTypes.DATE,
      allowNull: false
    },
    education: {
      type: DataTypes.STRING,
    },
    interest: {
      type: DataTypes.TEXT,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false
    },
    aiFormulaic: {
      type: DataTypes.TEXT,
    }
  }, {
    sequelize,
    modelName: 'Profile',
  });
  return Profile;
};