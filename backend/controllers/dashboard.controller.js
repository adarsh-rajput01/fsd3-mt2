const Item = require('../models/Item');

// GET /api/dashboard - Get item report statistics
const getDashboardStats = async (req, res) => {
  try {
    const [totalReports, totalLost, totalFound, totalOpen, totalClaimed, totalReturned] =
      await Promise.all([
        Item.countDocuments(),
        Item.countDocuments({ reportType: 'Lost' }),
        Item.countDocuments({ reportType: 'Found' }),
        Item.countDocuments({ status: 'Open' }),
        Item.countDocuments({ status: 'Claimed' }),
        Item.countDocuments({ status: 'Returned' }),
      ]);

    return res.status(200).json({
      totalReports,
      totalLost,
      totalFound,
      totalOpen,
      totalClaimed,
      totalReturned,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || 'Failed to load dashboard statistics',
    });
  }
};

module.exports = {
  getDashboardStats,
};
