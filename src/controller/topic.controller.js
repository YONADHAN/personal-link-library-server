
const {
  CreateTopicService,
  GetAllTopicsService,
} = require("../services/topic.service");

exports.CreateTopic = async (req, res) => {
  try {
    const UserId = req.user.id;
    const data = { ...req.body, UserId }
    const topic = await CreateTopicService(data);
    res.status(201).json(topic);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



exports.GetAllTopics = async (req, res) => {
  try {
    const UserId = req.user.id
    const topics = await GetAllTopicsService(UserId);
    res.json(topics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};