const { itemDetail, itemImages } = require('../models');

exports.addItemDetail = async (req, res) => {
  try {
    const data = await itemDetail.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getItemDetail = async (req, res) => {
  try {
    const itemData = await itemDetail.findAll();
    res.json(itemData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.addItemImge = async (req, res) => {
  try {
    const data = await itemImages.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getItemImage = async (req, res) => {
  try {
    const itemData = await itemImages.findAll();
    res.json(itemData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.ItemDetailById = async (req, res) => {
  try {
    const ItemDetailID = await itemDetail.findOne({ where: { itemId: req.body.itemId } });
    res.status(201).json(ItemDetailID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.ItemImageById = async (req, res) => {
  try {
    const ItemImageID = await itemImages.findOne({ where: { imageId: req.body.imageId } });
    res.status(201).json(ItemImageID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
