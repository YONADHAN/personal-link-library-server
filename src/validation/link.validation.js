const { z } = require("zod");

const objectIdSchema = z
    .string({
        required_error: "ObjectId is required",
        invalid_type_error: "ObjectId must be a string",
    })
    .trim()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid ObjectId format");

const addNewLinkSchema = z.object({
    body: z.object({
        linkName: z
            .string({ required_error: "linkName is required" })
            .trim()
            .min(1, "linkName cannot be empty")
            .max(200, "linkName must be at most 200 characters long"),
        linkUrl: z
            .string({ required_error: "linkUrl is required" })
            .trim()
            .regex(/^https?:\/\/.+/, "Please use a valid URL"),
        topicId: objectIdSchema,
        notes: z.string().trim().optional(),
        tags: z.array(z.string().trim().toLowerCase()).optional(),
        relatedLinks: z.array(objectIdSchema).optional(),
        linkSource: z
            .enum([
                "WatchTower",
                "Awake",
                "Book",
                "Literature",
                "LifeAndMinistry",
                "Video",
                "Bible",
                "External",
            ])
            .optional(),
        whereToApply: z
            .enum([
                "Ministry",
                "Life",
                "Congregation",
                "Field Work",
                "Study/Return Visit",
            ])
            .optional(),
        linkImportance: z
            .number()
            .int()
            .min(1)
            .max(6)
            .optional(),
        hidden: z.boolean().optional(),
    }),
});

const hideLinkSchema = z.object({
    params: z.object({
        id: objectIdSchema,
    }),
});

const getAllLinksSchema = z.object({
    params: z.object({
        topicId: objectIdSchema,
    }),
    query: z.object({
        cursor: z.string().trim().optional(),
    }),
});

const searchLinksSchema = z.object({
    query: z.object({
        q: z
            .string({ required_error: "Search query 'q' is required" })
            .trim()
            .min(1, "Search query cannot be empty"),
    }),
});

module.exports = {
    addNewLinkSchema,
    hideLinkSchema,
    getAllLinksSchema,
    searchLinksSchema,
};
