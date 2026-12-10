'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class brandAvailability extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  brandAvailability.init({
    brandId: DataTypes.BIGINT,
    availability: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'brandAvailability',
  });
  return brandAvailability;
};