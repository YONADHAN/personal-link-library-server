const { z } = require("zod");

const createTopicSchema = z.object({
    body: z.object({
        topicName: z
            .string({
                required_error: "topicName is required",
                invalid_type_error: "topicName must be a string",
            })
            .trim()
            .min(3, "topicName must be at least 3 characters long")
            .max(100, "topicName must be at most 100 characters long"),
        topicImportance: z
            .number({
                invalid_type_error: "topicImportance must be a number",
            })
            .int("topicImportance must be an integer")
            .min(1, "topicImportance must be at least 1")
            .max(6, "topicImportance must be at most 6")
            .optional(),
    }),
});

const getAllTopicsSchema = z.object({
    query: z.object({
        cursor: z.string().trim().optional(),
    }),
});

module.exports = {
    createTopicSchema,
    getAllTopicsSchema,
};
