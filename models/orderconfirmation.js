'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class orderConfirmation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  orderConfirmation.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    loginId: DataTypes.BIGINT,
    confirmation: DataTypes.BOOLEAN,
    subtotal: DataTypes.BIGINT,
    superCoins:DataTypes.BIGINT,
    orderId: DataTypes.STRING,
    merchantTransactionId: DataTypes.STRING,
    transitionId: DataTypes.STRING,
    awb_number: DataTypes.STRING,
    sc_confirmation_no: DataTypes.STRING,
    invociePdfUrl: DataTypes.STRING,

  }, {
    sequelize,
    modelName: 'orderConfirmation',
  });
  return orderConfirmation;
};
