'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class orderDetail extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  orderDetail.init({
    loginId: DataTypes.BIGINT,
    itemTotal: DataTypes.BIGINT,
    orderImage: DataTypes.STRING,
    orderDescription: DataTypes.STRING,
    color: DataTypes.STRING,
    size: DataTypes.STRING,
    quantity: DataTypes.BIGINT,
    price: DataTypes.BIGINT,
    MrpTotal: DataTypes.BIGINT,
    coin: DataTypes.BIGINT,
    billTotal: DataTypes.BIGINT,
    orderId: DataTypes.STRING,
    paymentMode: DataTypes.STRING,
    deliveryAddress: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'orderDetail',
  });
  return orderDetail;
};