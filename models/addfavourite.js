'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class addFavourite extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  addFavourite.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    productId: DataTypes.STRING,
    loginId: DataTypes.BIGINT,
    favourite: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'addFavourite',
  });
  return addFavourite;
};