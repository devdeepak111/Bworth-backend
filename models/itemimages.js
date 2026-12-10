'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class itemImages extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  itemImages.init(
    {
      imageId: DataTypes.BIGINT,
      itemId: DataTypes.BIGINT,
      itemImageUrl: DataTypes.STRING,
      isActive: DataTypes.BOOLEAN,
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
      createdBy: DataTypes.BIGINT,
      updatedBy: DataTypes.BIGINT,
    },
    {
      sequelize,
      modelName: 'itemImages',
    }
  );
  return itemImages;
};
