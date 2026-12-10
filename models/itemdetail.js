'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class itemDetail extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  itemDetail.init(
    {
      itemId: DataTypes.BIGINT,
      itemPrice: DataTypes.FLOAT,
      itemDiscountPrice: DataTypes.FLOAT,
      categoryId: DataTypes.BIGINT,
      itemColor: DataTypes.STRING,
      itemSize: DataTypes.STRING,
      brandId: DataTypes.BIGINT,
      isActive: DataTypes.BOOLEAN,
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
      createdBy: DataTypes.BIGINT,
      updatedBy: DataTypes.BIGINT,
    },
    {
      sequelize,
      modelName: 'itemDetail',
    }
  );
  return itemDetail;
};
