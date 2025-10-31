import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import movieRoutes from "./Routes/movieRoutes.js";
import reviewRoutes from "./Routes/reviewRoutes.js";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";

dotenv.config();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "task-frontend")));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
   .then(() => console.log("✅ MongoDB connected successfully"))
   .catch(err => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/movies", movieRoutes);
app.use("/api/reviews", reviewRoutes);

// Fetch full movie detailss
app.get("/api/search", async (req, res) => {
   const { title } = req.query;
   if (!title) return res.json([]);

   try {
      const response = await fetch(
         `https://api.themoviedb.org/3/search/movie?api_key=${process.env.API_KEY}&query=${encodeURIComponent(title)}&language=en-US&page=1&include_adult=false`
      );

      const data = await response.json();
      const sortedResults = (data.results || []).sort((a, b) => b.popularity - a.popularity);
      res.json(sortedResults);
   } catch (err) {
      console.error("❌ Error fetching movie from TMDb:", err);
      res.status(500).json([]);
   }
});

// Autocomplete suggestions
app.get("/api/suggest", async (req, res) => {
   const { query } = req.query;
   if (!query || query.length < 3) return res.json([]);

   try {
      const response = await fetch(
         `https://api.themoviedb.org/3/search/movie?api_key=${process.env.API_KEY}&query=${encodeURIComponent(query)}&language=en-US&page=1&include_adult=false`
      );

      const data = await response.json();
      const sortedResults = (data.results || []).sort((a, b) => b.popularity - a.popularity);
      res.json(sortedResults);
   } catch (err) {
      console.error("❌ Autocomplete error:", err);
      res.status(500).json([]);
   }
});

// Serve frontend
app.get("/", (req, res) => {
   res.sendFile(path.join(__dirname, "task-frontend", "index.html"));
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
