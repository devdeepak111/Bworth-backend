const { tokenPolicy } = require('../models');

exports.addTokenPolicy = async (req, res) => {
  try {
    const AddAllTokenPolicies = await tokenPolicy.create(req.body);
    if (!AddAllTokenPolicies) {
      return res.status(204).json({
        message: "No content to add"
      });
    }
    res.status(201).json({
      message: "API success",
      data: AddAllTokenPolicies
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllTokenPolicies = async (req, res) => {
  try {
    const AllTokenPolicies = await tokenPolicy.findAll();
    if (AllTokenPolicies.length === 0) {
      return res.status(404).json({
        message: "No Token Policies found"
      });
    }
    res.json({
      message: "API success",
      data: AllTokenPolicies
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTokenPolicyById = async (req, res) => {
  try {
    const policy = await tokenPolicy.findOne({
      where: { loginId: req.query.loginId },
      attributes: ['id', 'policyContent']
    });

    if (!policy) {
      return res.status(404).json({
        message: "Token Policy not found"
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
