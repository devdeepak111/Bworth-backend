'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class bestOffers extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  bestOffers.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    offerImage: DataTypes.STRING,
    discount: DataTypes.STRING,
    categoryType: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'bestOffers',
  });
  return bestOffers;
};