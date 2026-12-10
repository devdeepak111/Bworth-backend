'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class dropToken extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  dropToken.init({
    loginId: DataTypes.BIGINT,
    orderId: DataTypes.STRING,
    warmClothes: DataTypes.BIGINT,
    bedsheets: DataTypes.BIGINT,
    anyClothes: DataTypes.BIGINT,
    totalQuantity: DataTypes.BIGINT,
    confirmation: DataTypes.BOOLEAN,
    weight: DataTypes.BIGINT,
    coin: DataTypes.BIGINT,
  }, {
    sequelize,
    modelName: 'dropToken',
  });
  return dropToken;
};