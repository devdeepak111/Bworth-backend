'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class categoryMaster extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  categoryMaster.init(
    {
      categoryId: DataTypes.STRING,
      categoryName: DataTypes.STRING,
      parentCategoryId: DataTypes.BIGINT,
      isActive: DataTypes.BOOLEAN,
      parentCategoryName: DataTypes.STRING,
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
      createdBy: DataTypes.BIGINT,
      updatedBy: DataTypes.BIGINT,
    },
    {
      sequelize,
      modelName: 'categoryMaster',
    }
  );
  return categoryMaster;
};
