'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class dropLocation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  dropLocation.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    loginId: DataTypes.BIGINT,
    address: DataTypes.STRING,
    lat: DataTypes.BIGINT,
    long: DataTypes.BIGINT,
    pinCode: DataTypes.STRING,
    vendorId: DataTypes.STRING,
    vendorName: DataTypes.STRING,
    phone: DataTypes.BIGINT
  }, {
    sequelize,
    modelName: 'dropLocation',
  });
  return dropLocation;
};