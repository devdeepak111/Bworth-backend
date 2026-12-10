'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class brandDiscount extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  brandDiscount.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    brandId: DataTypes.BIGINT,
    brandDiscount: DataTypes.STRING,
    isActive: DataTypes.BOOLEAN,
    createdBy: DataTypes.BIGINT,
    updatedBy: DataTypes.BIGINT
  }, {
    sequelize,
    modelName: 'brandDiscount',
  });
  return brandDiscount;
};