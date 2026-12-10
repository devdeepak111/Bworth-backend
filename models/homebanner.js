'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class homeBanner extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  homeBanner.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    loginId: DataTypes.BIGINT,
    bannerImage: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'homeBanner',
  });
  return homeBanner;
};