'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class brandMaster extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  brandMaster.init(
    {
      brandId: DataTypes.BIGINT,
      brandName: DataTypes.STRING,
      brandImage: DataTypes.STRING,
      isActive: DataTypes.BOOLEAN,
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
      createdBy: DataTypes.BIGINT,
      updatedBy: DataTypes.BIGINT,
    },
    {
      sequelize,
      modelName: 'brandMaster',
    }
  );
  return brandMaster;
};
