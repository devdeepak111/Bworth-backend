'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class myOrder extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  myOrder.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    loginId: DataTypes.BIGINT,
    confirmation: DataTypes.BOOLEAN,
    description: DataTypes.STRING,
    orderAmount: DataTypes.DECIMAL,
    orderDate: DataTypes.STRING,
    orderTime: DataTypes.STRING,
    orderImage: DataTypes.JSON
  }, {
    sequelize,
    modelName: 'myOrder',
  });
  return myOrder;
};