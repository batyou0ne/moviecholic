import express from "express";
import Review from "../Models/Review.js";

const router = express.Router();

//GET single movie
router.get("/:id",async (req,res) =>{
   const review = await Review.find();
   res.json(tasks);
});

//POST
router.post("/", async(req,res) => {
   const {title,year,genre,posterUrl,createdAt} = req.body;
   const review = new Review({title,year,genre,posterUrl,createdAt});
   await review.save();
   res.status(201).json(review);
});


//DELETE
router.delete("/:id",async (req,res)=>{
   await review.findByIdAndDelete(req.params.id);
   res.sendStatus(204);
});

export default router;