const { privacyPolicy } = require('../models');

exports.addPrivacyPolicy = async (req, res) => {
  try {
    const AddAllPrivacyPolicies = await privacyPolicy.create(req.body);
    if (!AddAllPrivacyPolicies) {
      return res.status(204).json({
        message: "No content to add"
      });
    }
    res.status(201).json({
      message: "API success",
      data: AddAllPrivacyPolicies
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllPrivacyPolicies = async (req, res) => {
  try {
    const AllPrivacyPolicies = await privacyPolicy.findAll();
    if (AllPrivacyPolicies.length === 0) {
      return res.status(404).json({
        message: "No Privacy Policies found"
      });
    }
    res.json({
      message: "API success",
      data: AllPrivacyPolicies
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getPrivacyPolicyById = async (req, res) => {
  try {
    const policy = await privacyPolicy.findOne({
      where: { loginId: req.query.loginId },
      attributes: ['id', 'policyContent']
    });

    if (!policy) {
      return res.status(404).json({
        message: "Privacy Policy not found"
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
