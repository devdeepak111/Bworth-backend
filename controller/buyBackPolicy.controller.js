const { buyBackPolicy } = require('../models');

exports.addBuyBackPolicy = async (req, res) => {
  try {
    const AddAllBuyBackPolicies = await buyBackPolicy.create(req.body);
    if (!AddAllBuyBackPolicies) {
      return res.status(204).json({
        message: "No content to add"
      });
    }
    res.status(201).json({
      message: "API success",
      data: AddAllBuyBackPolicies
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllBuyBackPolicies = async (req, res) => {
  try {
    const AllBuyBackPolicies = await buyBackPolicy.findAll();
    if (AllBuyBackPolicies.length === 0) {
      return res.status(404).json({
        message: "No Buy Back Policies found"
      });
    }
    res.json({
      message: "API success",
      data: AllBuyBackPolicies
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getBuyBackPolicyById = async (req, res) => {
  try {
    const policy = await buyBackPolicy.findOne({
      where: { loginId: req.query.loginId },
      attributes: ['id', 'policyContent']
    });

    if (!policy) {
      return res.status(404).json({
        message: "Buy Back Policy not found"
      });
    }

    res.status(200).json({
      message: "API success",
      data: policy
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
