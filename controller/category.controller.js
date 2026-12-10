const {
  categoryMaster,
  subCategoryMaster,
  subSubCategoryMaster,
  superCategoryMaster,
} = require('../models');

exports.addCategory = async (req, res) => {
  try {
    const category = await categoryMaster.create(req.body);
    res.status(201).json(category);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllCategory = async (req, res) => {
  try {
    const categoryData = await categoryMaster.findAll();
    res.json(categoryData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.addSubCategory = async (req, res) => {
  try {
    const subcategory = await subCategoryMaster.create(req.body);
    res.status(201).json(subcategory);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllSubCategory = async (req, res) => {
  try {
    const subcategoryData = await subCategoryMaster.findAll();
    res.json(subcategoryData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.addSubSubCategory = async (req, res) => {
  try {
    const subSubcategory = await subSubCategoryMaster.create(
      req.body
    );
    res.status(201).json(subSubcategory);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllSubSubCategory = async (req, res) => {
  try {
    const subSubcategoryData = await subSubCategoryMaster.findAll();
    res.json(subSubcategoryData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.addSuperCategory = async (req, res) => {
  try {
    const supercategory = await superCategoryMaster.create(req.body);
    res.status(201).json(supercategory);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllSuperCategory = async (req, res) => {
  try {
    const supercategoryData = await superCategoryMaster.findAll();
    res.json(supercategoryData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getCategoryById = async (req, res) => {
  try {
    const CategoryID = await categoryMaster.findOne({ where: { categoryId: req.body.categoryId } });
    res.status(201).json(CategoryID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getSubCategoryById = async (req, res) => {
  try {
    const SubCategoryID = await subCategoryMaster.findOne({ where: { categoryId: req.body.categoryId } });
    res.status(201).json(SubCategoryID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getSubSubCategoryById = async (req, res) => {
  try {
    const SubSubCategoryID = await subSubCategoryMaster.findOne({ where: { categoryId: req.body.categoryId } });
    res.status(201).json(SubSubCategoryID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getSuperCategoryById = async (req, res) => {
  try {
    const SuperCategoryID = await superCategoryMaster.findOne({ where: { categoryId: req.body.categoryId } });
    res.status(201).json(SuperCategoryID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
