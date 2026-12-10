const { bestOffers } = require('../models');

exports.addBestOffer = async (req, res) => {
  try {
    const newBestOffer = await bestOffers.create(req.body);
    res.status(201).json(newBestOffer);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllBestOffers = async (req, res) => {
  try {
    const allBestOffers = await bestOffers.findAll({attributes: ['id', 'offerImage','discount','categoryType']});
    res.json({
      message: "API success",
      data: allBestOffers
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getBestOfferById = async (req, res) => {
  try {
    // Find the bestOffer by the provided offerId
    const offer = await bestOffers.findOne({ where: { offerId: req.query.offerId } });

    if (!offer) {
      return res.status(404).json({ message: "Best Offer not found" });
    }

    // Return the found bestOffer
    res.status(200).json(offer);
  } catch (error) {
    // Handle unexpected errors
    res.status(500).send(error.message);
  }
};
