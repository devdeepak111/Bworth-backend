'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class cancelOrder extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  cancelOrder.init({
    loginId: DataTypes.BIGINT,
    orderId: DataTypes.STRING,
    cancelAction: DataTypes.STRING,
    cancelReason: DataTypes.STRING,
    cancelComment: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'cancelOrder',
  });
  return cancelOrder;
};