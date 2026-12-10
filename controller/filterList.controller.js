const { filterList } = require('../models');

exports.addFilterList = async (req, res) => {
  try {
    const addAllFilterLists = await filterList.create(req.body);
    res.status(201).json({
      message: "API success",
      data: addAllFilterLists
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllFilterLists = async (req, res) => {
  try {
    const allFilterLists = await filterList.findAll({
      attributes: ['id','filterName', 'categoryType']
    });
    res.json({
      message: "API success",
      data: allFilterLists
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getFilterListById = async (req, res) => {
  try {
    const filterId = await filterList.findAll({
      where: { id: req.query.id },
      attributes: ['id', 'filterName', 'categoryType']
    });

    if (!filterId || filterId.length === 0) {
      return res.status(404).json({ message: "Filter list not found" });
    }

    res.status(200).json({
      message: "API success",
      data: filterId
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteFilterList = async (req, res) => {

  
  try {
    // Attempt to delete the brand by ID
    const deletedBrand = await filterList.destroy({
      where: { id:req.query.id}
    });
    
      if (deletedBrand === 0) {
      return res.status(404).json({ message: "No records found to delete" });
    }
    
    res.status(200).json({
      message: "Brand deleted successfully",
      data: deletedBrand
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};


