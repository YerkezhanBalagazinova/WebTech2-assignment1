import { Router } from "express";
import * as movies from "../controllers/movieController.js";
import validateId from "../middleware/validateId.js";

const router = Router();
router.get("/", movies.getMovies);
router.get("/:id", validateId, movies.getMovie);
router.post("/", movies.addMovie);
router.put("/:id", validateId, movies.editMovie);
router.delete("/:id", validateId, movies.removeMovie);

export default router;
