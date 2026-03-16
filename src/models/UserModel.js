const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
    {
        GoogleId: {
            type: String,
            required: true,
        },
        UserName: {
            type: String,
        },
        Role: {
            type: String,
            enum: ["Admin","User"],
            default:"User"
        }
    },
    {
        timestamps: true
    }
)


module.exports = mongoose.model("User", UserSchema);