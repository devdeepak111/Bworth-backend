'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class cartQuantity extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  cartQuantity.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    cartId: DataTypes.BIGINT,
    price: DataTypes.INTEGER,
    isActive: DataTypes.BOOLEAN,
    createdBy: DataTypes.BIGINT,
    updatedBy: DataTypes.BIGINT
  }, {
    sequelize,
    modelName: 'cartQuantity',
  });
  return cartQuantity;
};