const { addFacebookLogin } = require('../models');

exports.addFacebookLogin = async (req, res) => {
  try {
    const { algorithm, expires, issued_at, user_id } = req.body;

    const existingUser = await addFacebookLogin.findOne({
      where: { user_id }
    });

    if (existingUser) {
      return res.status(200).json({
        message: `User with user_id ${user_id} already exists in the database. No data was added or updated.`
      });
    }

    const newFacebookLogin = await addFacebookLogin.create(req.body);

    res.status(201).json({
      message: "Data successfully added to the database.",
      data: newFacebookLogin
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};


exports.deleteAddFacebookLogin = async (req, res) => {
  try {
    const deleteCount = await addFacebookLogin.destroy({
      where: { user_id:req.query.user_id}
    });

    if (deleteCount === 0) {
      return res.status(404).json({ message: "No records found to delete" });
    }

    res.status(200).json({
      message: "data deleted successfully",
      deletedCount: deleteCount
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};