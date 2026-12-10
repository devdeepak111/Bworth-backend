'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class addFacebookLogin extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  addFacebookLogin.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,   // Auto-incrementing
      primaryKey: true,  // Set as primary key
    },
    algorithm: DataTypes.STRING,
    expires: DataTypes.BIGINT,
    issued_at: DataTypes.BIGINT,
    user_id: DataTypes.BIGINT
  }, {
    sequelize,
    modelName: 'addFacebookLogins',
  });
  return addFacebookLogin;
};