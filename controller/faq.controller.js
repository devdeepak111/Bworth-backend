const { FAQ } = require('../models');

exports.addFAQ = async (req, res) => {
  try {
    const AddAllFAQs = await FAQ.create(req.body);
    if (!AddAllFAQs) {
      return res.status(204).json({
        message: "No content to add"
      });
    }
    res.status(201).json({
      message: "API success",
      data: AddAllFAQs
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllFAQs = async (req, res) => {
  try {
    const AllFAQs = await FAQ.findAll();
    if (AllFAQs.length === 0) {
      return res.status(404).json({
        message: "No FAQs found"
      });
    }
    res.json({
      message: "API success",
      data: AllFAQs
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getFAQById = async (req, res) => {
  try {
    const faq = await FAQ.findOne({
      where: { loginId: req.query.loginId },
      attributes: ['id', 'question', 'answer']
    });

    if (!faq) {
      return res.status(404).json({
        message: "FAQ not found"
      });
    }

    res.status(200).json({
      message: "API success",
      data: faq
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
