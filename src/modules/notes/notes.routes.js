import { Router } from "express";
import {
  createNote,
  updateNote,
  replaceNote,
  updateAllNotesTitles,
  deleteNote,
  paginateNotes,
  getNoteById,
  getNoteByContent,
  getNotesWithUser,
  aggregateNotes,
  deleteAllNotes,
} from "./notes.controller.js";

const router = Router();

// IMPORTANT: specific routes must come BEFORE param routes (:id, :noteId)
router.post("/", createNote);                        // 1
router.patch("/all", updateAllNotesTitles);          // 4
router.get("/paginate-sort", paginateNotes);         // 6
router.get("/note-by-content", getNoteByContent);    // 8
router.get("/note-with-user", getNotesWithUser);     // 9
router.get("/aggregate", aggregateNotes);            // 10
router.delete("/", deleteAllNotes);                  // 11

router.patch("/:noteId", updateNote);                // 2
router.put("/replace/:noteId", replaceNote);         // 3
router.delete("/:noteId", deleteNote);               // 5
router.get("/:id", getNoteById);                     // 7

export default router;
