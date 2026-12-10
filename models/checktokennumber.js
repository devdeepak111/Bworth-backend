'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class checkTokenNumber extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  checkTokenNumber.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    checktokenNumber: DataTypes.STRING,
    isActive: DataTypes.BOOLEAN,
    createdBy: DataTypes.BIGINT,
    updatedBy: DataTypes.BIGINT
  }, {
    sequelize,
    modelName: 'checkTokenNumber',
  });
  return checkTokenNumber;
};