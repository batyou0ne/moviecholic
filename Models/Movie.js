import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
   title: {type: String, required:true},
   director: String,
   year: {type: Number, required: true},
   genre: {type:[String]},
   poster: String,
   averageRating:{type:Number,default:0},
   createdAt: {type:Date,default:Date.now},
   reviews: {type: mongoose.Schema.Types.ObjectId, ref: "Review"}
})

export default mongoose.model("Movie",movieSchema);