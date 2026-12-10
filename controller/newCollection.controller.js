const { newCollection } = require('../models');

exports.addNewCollection = async (req, res) => {
  try {
    const newCollectionItem = await newCollection.create(req.body);
    res.status(201).json(newCollectionItem);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllNewCollections = async (req, res) => {
  try {
    const allNewCollections = await newCollection.findAll({attributes: ['id', 'productImage','productType','categoryType']});
    res.json({
      message: "API success",
      data: allNewCollections
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getNewCollectionById = async (req, res) => {
  try {
    // Find the newCollection by the provided collectionId
    const collection = await newCollection.findOne({ where: { id: req.query.id } });

    if (!collection) {
      return res.status(404).json({ message: "New Collection not found" });
    }

    // Return the found newCollection
    res.status(200).json(collection);
  } catch (error) {
    // Handle unexpected errors
    res.status(500).send(error.message);
  }
};
