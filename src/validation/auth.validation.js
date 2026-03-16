const { z } = require("zod");

const googleLoginSchema = z.object({
    body: z.object({
       credential: z
            .string({
                required_error: "token is required",
                invalid_type_error: "token must be a string",
            })
            .trim()
            .min(1, "token cannot be empty"),
    }),
});

module.exports = {
    googleLoginSchema,
};
