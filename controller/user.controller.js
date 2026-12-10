const { users, userMaster, useraddress } = require('../models');

exports.addUser = async (req, res) => {
  try {
    const user = await users.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllUser = async (req, res) => {
  try {
    const usersData = await users.findAll();
    res.json(usersData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getUserById = async (req, res) => {
  try {
    const userByID = await users.findOne({ where: { userId: req.body.userId } });
    res.status(201).json(userByID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getUserAddressById = async (req, res) => {
  try {
    const userByAddressID = await useraddress.findOne({ where: { userId: req.body.userId } });
    res.status(201).json(userByAddressID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.addUserType = async (req, res) => {
  try {
    const data = await userMaster.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllUsertype = async (req, res) => {
  try {
    const usersData = await userMaster.findAll();
    res.json(usersData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getUserMasterById = async (req, res) => {
  try {
    const userByMasterID = await userMaster.findOne({ where: { userTypeId: req.body.userTypeId } });
    res.status(201).json(userByMasterID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};


exports.addUserAddress = async (req, res) => {
  try {
    const userAdd = await useraddress.create(req.body);
    res.status(201).json(userAdd);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllUserAddress = async (req, res) => {
  try {
    const usersData = await useraddress.findAll();
    res.json(usersData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
