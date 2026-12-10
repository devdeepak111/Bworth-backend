const { transactionList } = require('../models');

exports.addTransactionList = async (req, res) => {
  try {
    const newTransactionList = await transactionList.create(req.body);
    res.status(201).json({
      success: true,
      message: "Transaction list added successfully",
      data: newTransactionList,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAllTransactionLists = async (req, res) => {
  try {
    const allTransactionLists = await transactionList.findAll();
    res.status(200).json({
      success: true,
      message: "Transaction lists fetched successfully",
      data: allTransactionLists,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


exports.getTransactionListById = async (req, res) => {
  try {
    const { loginId } = req.body; // Extract loginId from the request body

    const transaction = await transactionList.findAll({
      where: { loginId },
    });

    if (transaction.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Transaction list not found",
      });
    }

    // Adjust this logic to handle both adding and subtracting
    const count = transaction.reduce((acc, item) => {
      // ADD where apply === 'false' and additional === '+'
      if (item.dataValues.transactionDescription === 'Cashback Earned' ) {
        acc += Number(item.dataValues.transactionAmount);
      }
      // SUBTRACT where apply === 'true' and additional === '-'
      else if (item.dataValues.transactionDescription === 'BWC Redeem' ) {
        acc -= Number(item.dataValues.transactionAmount);
      }
      return acc;
    }, 0);

    console.log('count: ', count);

    res.status(200).json({
      success: true,
      message: "Transaction list fetched successfully",
      data: transaction,
      total: count,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// exports.getTransactionListById = async (req, res) => {
//   try {
//     const transaction = await transactionList.findAll({
//       where: { loginId: req.query.loginId },
//     });

//     if (transaction.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "Transaction list not found",
//       });
//     }

//     // Adjust this logic to handle both adding and subtracting
//     const count = transaction.reduce((acc, item) => {
//       // ADD where apply === 'false' and additional === '+'
//       if (item.dataValues.apply === 'false' && item.dataValues.additional === '+') {
//         acc += Number(item.dataValues.transactionAmount);
//       }
//       // SUBTRACT where apply === 'true' and additional === '-'
//       else if (item.dataValues.apply === 'true' && item.dataValues.additional === '-') {
//         acc -= Number(item.dataValues.transactionAmount);
//       }
//       return acc;
//     }, 0);

//     console.log('count: ', count);

//     res.status(200).json({
//       success: true,
//       message: "Transaction list fetched successfully",
//       data: transaction,
//       total: count,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };



