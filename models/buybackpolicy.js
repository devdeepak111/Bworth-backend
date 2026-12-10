'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class buyBackPolicy extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  buyBackPolicy.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    policyHeading: DataTypes.STRING,
    policyDescription: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'buyBackPolicy',
  });
  return buyBackPolicy;
};