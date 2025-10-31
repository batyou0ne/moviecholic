import express from "express";
import Movie from "../Models/Movie.js";

const router = express.Router();

//GET
router.get("/", async (req, res) => {
   const movies = await Movie.find();
   res.json(movies);
});

//GET single movie
router.get("/:id", async (req, res) => {
   const movie = await Movie.find();
   res.json(movie);
});

//POST
router.post("/", async (req, res) => {
  try {
    const { title, year, genre, poster } = req.body;
    if (!title || !year) return res.status(400).json({ error: "Title and year are required" });

    const movie = new Movie({ title, year, genre, poster });
    const savedMovie = await movie.save();

    res.status(201).json(savedMovie);
  } catch (err) {
    console.error("Error saving movie:", err);
    res.status(500).json({ error: "Server error" });
  }
});


//PUT
router.put("/:id", async (req, res) => {
   const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
   res.json(movie);
});

//DELETE
router.delete("/:id", async (req, res) => {
   await Movie.findByIdAndDelete(req.params.id);
   res.sendStatus(204);
});

export default router;