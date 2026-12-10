const { SellerManagement ,transactionList, wardrobeClothes,pickupToken,dropToken} = require('../models'); // Only sellerManagement model is used

exports.addSellerManagement = async (req, res) => {
  try {
    const { loginId, userName, coins,weight } = req.body;
    console.log("userCoin is",userName);
    console.log("coins is",coins);
      console.log("weight is",weight);

    if (!loginId) {
      return res.status(400).json({ message: "loginId is required" });
    }

    // Check if userName already exists in SellerManagement
    let sellerManagementRecord = await SellerManagement.findOne({ where: { userName } });
    
    // If userName exists, update the existing record
    if (sellerManagementRecord) {
      sellerManagementRecord = await sellerManagementRecord.update(req.body);
    } else {
      // const wardrobeRecord = await wardrobeClothes.findOne({ where: { loginId } });
      // if (!wardrobeRecord) {
      //   return res.status(404).json({ message: "loginId not found in wardrobeClothes" });
      // }

      // const totalQuantity = wardrobeRecord.totalQuantity;
 const pickupTokenRecord = await pickupToken.findOne({ where: { loginId } });
      const dropTokenRecord = await dropToken.findOne({ where: { loginId } });

      if (!pickupTokenRecord && !dropTokenRecord) {
        return res.status(404).json({ message: "loginId not found in pickupToken or dropToken" });
      }

      // Calculate the total quantity using pickupToken and dropToken records
      const pickupQuantity = pickupTokenRecord ? pickupTokenRecord.quantity || 0 : 0;
      const dropQuantity = dropTokenRecord ? dropTokenRecord.quantity || 0 : 0;
      const totalQuantity = pickupQuantity + dropQuantity;

      // Create new SellerManagement entry with quantity set to totalQuantity
      sellerManagementRecord = await SellerManagement.create({
        ...req.body,
        quantity: totalQuantity
      });
    }

    // Check if entry exists in TransactionList for the loginId, update if it does
    const transactionRecord = await transactionList.findOne({ where: { loginId } });
    // if (transactionRecord) {
    //   // Update transactionAmount by adding coins to existing amount
    //   transactionRecord.transactionAmount += coins;
    //   // += coins;
    //   await transactionRecord.save();
    // } else {
      // If no record exists, create a new transaction record
      await transactionList.create({
        loginId,
        transactionAmount: coins,
        // transactionDescription: 'BOC Earned',
          transactionDescription: 'Cashback Earned',
        orderId:userName,
    additional: '+',
    apply: 'false'
      });
    // }

       // Check for userName in pickupToken and dropToken by matching with orderId
    const pickupTokenRecord = await pickupToken.findOne({ where: { orderId: userName } });
    if (pickupTokenRecord) {
      pickupTokenRecord.coin = coins; // update coins
      pickupTokenRecord.weight = weight; // update weight
      await pickupTokenRecord.save();
    }

    const dropTokenRecord = await dropToken.findOne({ where: { orderId: userName } });
    if (dropTokenRecord) {
      dropTokenRecord.coin = coins; // update coins
      dropTokenRecord.weight = weight; // update weight
      await dropTokenRecord.save();
    }


    res.status(201).json({
      message: sellerManagementRecord ? "Seller Management updated successfully" : "Seller Management created successfully",
      data: sellerManagementRecord
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};



// exports.addSellerManagement = async (req, res) => {
//   try {
//     const { loginId, userName, coins,weight } = req.body;
//     console.log("userCoin is",userName);
//     console.log("coins is",coins);
//       console.log("weight is",weight);

//     if (!loginId) {
//       return res.status(400).json({ message: "loginId is required" });
//     }

//     // Check if userName already exists in SellerManagement
//     let sellerManagementRecord = await SellerManagement.findOne({ where: { userName } });
    
//     // If userName exists, update the existing record
//     if (sellerManagementRecord) {
//       sellerManagementRecord = await sellerManagementRecord.update(req.body);
//     } else {
//       // const wardrobeRecord = await wardrobeClothes.findOne({ where: { loginId } });
//       // if (!wardrobeRecord) {
//       //   return res.status(404).json({ message: "loginId not found in wardrobeClothes" });
//       // }

//       // const totalQuantity = wardrobeRecord.totalQuantity;
//  const pickupTokenRecord = await pickupToken.findOne({ where: { loginId } });
//       const dropTokenRecord = await dropToken.findOne({ where: { loginId } });

//       if (!pickupTokenRecord && !dropTokenRecord) {
//         return res.status(404).json({ message: "loginId not found in pickupToken or dropToken" });
//       }

//       // Calculate the total quantity using pickupToken and dropToken records
//       const pickupQuantity = pickupTokenRecord ? pickupTokenRecord.quantity || 0 : 0;
//       const dropQuantity = dropTokenRecord ? dropTokenRecord.quantity || 0 : 0;
//       const totalQuantity = pickupQuantity + dropQuantity;

//       // Create new SellerManagement entry with quantity set to totalQuantity
//       sellerManagementRecord = await SellerManagement.create({
//         ...req.body,
//         quantity: totalQuantity
//       });
//     }

//     // Check if entry exists in TransactionList for the loginId, update if it does
//     const transactionRecord = await transactionList.findOne({ where: { loginId } });
//     if (transactionRecord) {
//       // Update transactionAmount by adding coins to existing amount
//       transactionRecord.transactionAmount = coins;
//       // += coins;
//       await transactionRecord.save();
//     } else {
//       // If no record exists, create a new transaction record
//       await transactionList.create({
//         loginId,
//         transactionAmount: coins,
//         // transactionDescription: 'BOC Earned',
//           transactionDescription: 'Cashback Earned',
//         orderId:userName,
//     additional: '+',
//     apply:"false"
//       });
//     }

//        // Check for userName in pickupToken and dropToken by matching with orderId
//     const pickupTokenRecord = await pickupToken.findOne({ where: { orderId: userName } });
//     if (pickupTokenRecord) {
//       pickupTokenRecord.coin = coins; // update coins
//       pickupTokenRecord.weight = weight; // update weight
//       await pickupTokenRecord.save();
//     }

//     const dropTokenRecord = await dropToken.findOne({ where: { orderId: userName } });
//     if (dropTokenRecord) {
//       dropTokenRecord.coin = coins; // update coins
//       dropTokenRecord.weight = weight; // update weight
//       await dropTokenRecord.save();
//     }


//     res.status(201).json({
//       message: sellerManagementRecord ? "Seller Management updated successfully" : "Seller Management created successfully",
//       data: sellerManagementRecord
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };



exports.getAllSellerManagements = async (req, res) => {
  try {
    const allSellerManagements = await SellerManagement.findAll({});

    if (!allSellerManagements || allSellerManagements.length === 0) {
      return res.status(404).json({ message: "No seller management records found" });
    }

    res.status(201).json({
      message: "API success",
      data: allSellerManagements
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
