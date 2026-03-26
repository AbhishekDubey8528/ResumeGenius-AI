import History from '../models/History.js';

export const getUserHistory = async (req, res) => {
  try {
    const history = await History.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(history);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

export const getHistoryById = async (req, res) => {
  try {
    const history = await History.findById(req.params.id);

    if (history && history.user.toString() === req.user._id.toString()) {
      res.json(history);
    } else {
      res.status(404).json({ message: 'History not found or unauthorized' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};
