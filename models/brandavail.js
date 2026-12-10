'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class brandAvails extends Model {
    static associate(models) {
      // Define the association here
      brandAvails.belongsTo(models.brandsList, {
        foreignKey: 'brandId',
        as: 'brandAvails'
      });
    }
  }
  brandAvails.init({
    brandId: DataTypes.BIGINT,
    availability: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'brandAvails',
  });

  return brandAvails;
};
