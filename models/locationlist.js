'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class locationList extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  locationList.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    loginId: DataTypes.BIGINT,
    address: DataTypes.STRING,
    lat: DataTypes.STRING,
    long: DataTypes.STRING,
    pinCode: DataTypes.BIGINT,
  }, {
    sequelize,
    modelName: 'locationList',
  });
  return locationList;
};