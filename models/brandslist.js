'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class brandsList extends Model {
    static associate(models) {
      // Define the association here
      brandsList.hasMany(models.brandAvails, {
        foreignKey: 'brandId',
        as: 'brandAvails' // This alias should match the one used in your query
      });
    }
  }
  brandsList.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    brandImage: DataTypes.STRING,
    brandName: DataTypes.STRING,
    categoryType: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'brandsList',
  });

  return brandsList;
};
