
const {
  AddNewLinkService,
  HideLinkStatusChangeService,
  GetAllLinksInATopicService,
  SearchLinksService,
} = require("../services/link.service");

exports.AddNewLink = async (req, res) => {
  try {
    const UserId = req.user.id;
    const data = { UserId, ...req.body }
    const link = await AddNewLinkService(data);
    res.status(201).json(link);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.HideLinkStatusChange = async (req, res) => {
  try {
    const link = await HideLinkStatusChangeService(req.params.id);
    res.json(link);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.GetAllLinksInATopic = async (req, res) => {

  try {
    const UserId = req.user.id
    const { topicId } = req.params;
    const { cursor } = req.query;

    const links = await GetAllLinksInATopicService(UserId, topicId, cursor);

    res.json(links);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};


exports.SearchLinks = async (req, res) => {
  try {
    console.log("search working", req.query)
    const userId = req.user.id;
    const data = {
      ...req.query,
      UserId: userId
    }
    const result = await SearchLinksService(data);

    res.json(result);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
};