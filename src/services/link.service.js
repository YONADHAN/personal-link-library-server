
const Link = require("../models/LinkModel");


exports.AddNewLinkService = async (data) => {
    return await Link.create(data);
};

exports.HideLinkStatusChangeService = async (id) => {
    const link = await Link.findById(id);

    link.hidden = !link.hidden;

    return await link.save();
};


exports.GetAllLinksInATopicService = async (userId, topicId, cursor) => {

    const limit = 10;

    const query = {
        UserId: userId,
        topicId,
        hidden: false,
    };

    if (cursor) {
        query._id = { $lt: cursor };
    }

    const links = await Link.find(query)
        .sort({ _id: -1 })
        .limit(limit);

    return links;
};
exports.SearchLinksService = async ({ q, UserId }) => {

    if (!q || q.trim().length === 0) {
        return [];
    }

    const textResults = await Link.find(
        {
            UserId,
            hidden: false,
            $text: { $search: q }
        },
        {
            score: { $meta: "textScore" }
        }
    ).sort({ score: { $meta: "textScore" } });

    if (textResults.length > 0) {
        return textResults;
    }

    const regex = new RegExp(q, "i");

    return await Link.find({
        UserId,
        hidden: false,
        $or: [
            { linkName: regex },
            { notes: regex },
            { tags: regex }
        ]
    });
};