'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Profiles', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      userId: {
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        type: Sequelize.INTEGER
      },
      firstName: {
        type: Sequelize.STRING
      },
      lastName: {
        type: Sequelize.STRING
      },
      gender: {
        allowNull: false,
        type: Sequelize.STRING
      },
      lookingFor: {
        allowNull: false,
        type: Sequelize.STRING,
        defaultValue: 'both'
      },
      photos: {
        type: Sequelize.TEXT
      },
      dateOfBirth: {
        allowNull: false,
        type: Sequelize.DATE
      },
      education: {
        type: Sequelize.STRING
      },
      interest: {
        type: Sequelize.TEXT
      },
      city: {
        allowNull: false,
        type: Sequelize.STRING
      },
      aiFormulaic: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Profiles');
  }
};