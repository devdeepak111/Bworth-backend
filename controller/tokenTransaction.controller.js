const { tokenTransaction } = require('../models');

exports.addTokenTransaction = async (req, res) => {
  try {
    const AddAllTokenTransactions = await tokenTransaction.create(req.body);
    if (!AddAllTokenTransactions) {
      return res.status(204).json({
        message: "No content to add"
      });
    }
    res.status(201).json({
      message: "API success",
      data: AddAllTokenTransactions
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllTokenTransactions = async (req, res) => {
  try {
    const AllTokenTransactions = await tokenTransaction.findAll();
    if (AllTokenTransactions.length === 0) {
      return res.status(404).json({
        message: "No Token Transactions found"
      });
    }
    res.json({
      message: "API success",
      data: AllTokenTransactions
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTokenTransactionById = async (req, res) => {
  try {
    const transaction = await tokenTransaction.findAll({
      where: { loginId: req.query.loginId },
      attributes: ['id', 'transactionCode', 'description','address','dateTime']
    });

    if (!transaction) {
      return res.status(404).json({
        message: "Token Transaction not found"
      });
    }

    res.status(200).json({
      message: "API success",
      data: transaction
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
