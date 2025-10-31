import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
   movie: {type:  mongoose.Schema.Types.ObjectId, ref:"Movie"},
   rating: {type: Number,min:1,max:5, required: true},
   comment: {type:[String]},
   createdAt: {type:Date,default:Date.now},
})

export default mongoose.model("Review", reviewSchema);