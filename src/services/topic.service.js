


const mongoose = require("mongoose");
const Topic = require("../models/TopicModel");



exports.CreateTopicService = async (data) => {
    return await Topic.create(data);
};




exports.GetAllTopicsService = async (userId) => {

    return await Topic.aggregate([
        {
            $match: {
                UserId: new mongoose.Types.ObjectId(userId)
            }
        },
        {
            $lookup: {
                from: "links",
                localField: "_id",
                foreignField: "topicId",
                as: "links",
            },
        },

        {
            $project: {
                topicName: 1,
                topicImportance: 1,
                linkCount: { $size: "$links" },
            },
        },
    ]);

};

