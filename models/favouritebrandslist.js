'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class favouriteBrandsList extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  favouriteBrandsList.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    brandImage: DataTypes.STRING,
    brandName: DataTypes.STRING,
    categoryType: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'favouriteBrandsList',
  });
  return favouriteBrandsList;
};