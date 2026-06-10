import Note from "./notes.model.js";

// 1. POST /notes — create note
export const createNote = async (req, res, next) => {
  try {
    const { title, content, userId } = req.body;
    const note = await Note.create({ title, content, userId });
    res.status(201).json({ message: "Note created", note });
  } catch (err) {
    next(err);
  }
};

// 2. PATCH /notes/:noteId — update note (owner only)
export const updateNote = async (req, res, next) => {
  try {
    const { noteId } = req.params;
    const { userId, ...rest } = req.body;

    const note = await Note.findById(noteId);
    if (!note) return res.status(404).json({ message: "Note not found" });
    if (note.userId.toString() !== userId)
      return res.status(403).json({ message: "You are not the owner" });

    const updated = await Note.findByIdAndUpdate(noteId, rest, { new: true });
    res.json({ message: "updated", note: updated });
  } catch (err) {
    next(err);
  }
};

// 3. PUT /notes/replace/:noteId — replace entire note (owner only)
export const replaceNote = async (req, res, next) => {
  try {
    const { noteId } = req.params;
    const { userId, title, content } = req.body;

    const note = await Note.findById(noteId);
    if (!note) return res.status(404).json({ message: "Note not found" });
    if (note.userId.toString() !== userId)
      return res.status(403).json({ message: "You are not the owner" });

    // replaceOne replaces the entire document
    const replaced = await Note.findOneAndReplace(
      { _id: noteId },
      { title, content, userId },
      { new: true, runValidators: true }
    );
    res.json(replaced);
  } catch (err) {
    next(err);
  }
};

// 4. PATCH /notes/all — update title of all notes for logged-in user
export const updateAllNotesTitles = async (req, res, next) => {
  try {
    const { userId, title } = req.body;
    const result = await Note.updateMany({ userId }, { title });
    if (result.matchedCount === 0)
      return res.status(404).json({ message: "No note found" });

    res.json({ message: "All notes updated" });
  } catch (err) {
    next(err);
  }
};

// 5. DELETE /notes/:noteId — delete single note (owner only)
export const deleteNote = async (req, res, next) => {
  try {
    const { noteId } = req.params;
    const { userId } = req.body;

    const note = await Note.findById(noteId);
    if (!note) return res.status(404).json({ message: "Note not found" });
    if (note.userId.toString() !== userId)
      return res.status(403).json({ message: "You are not the owner" });

    await Note.findByIdAndDelete(noteId);
    res.json({ message: "deleted", note });
  } catch (err) {
    next(err);
  }
};

// 6. GET /notes/paginate-sort?page=1&limit=3
export const paginateNotes = async (req, res, next) => {
  try {
    const { userId } = req.body;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 3;
    const skip = (page - 1) * limit;

    const notes = await Note.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json(notes);
  } catch (err) {
    next(err);
  }
};

// 7. GET /notes/:id — get note by id (owner only)
export const getNoteById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    const note = await Note.findById(id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    if (note.userId.toString() !== userId)
      return res.status(403).json({ message: "You are not the owner" });

    res.json(note);
  } catch (err) {
    next(err);
  }
};

// 8. GET /notes/note-by-content?content=...
export const getNoteByContent = async (req, res, next) => {
  try {
    const { userId } = req.body;
    const { content } = req.query;

    const note = await Note.findOne({ userId, content });
    if (!note) return res.status(404).json({ message: "No note found" });

    res.json(note);
  } catch (err) {
    next(err);
  }
};

// 9. GET /notes/note-with-user — populate user email, select title/userId/createdAt
export const getNotesWithUser = async (req, res, next) => {
  try {
    const { userId } = req.body;

    const notes = await Note.find({ userId })
      .select("title userId createdAt")
      .populate("userId", "email");

    res.json(notes);
  } catch (err) {
    next(err);
  }
};

// 10. GET /notes/aggregate?title=...
export const aggregateNotes = async (req, res, next) => {
  try {
    const { userId } = req.body;
    const { title } = req.query;

    const matchStage = { userId: { $toObjectId: userId } };
    if (title) matchStage.title = { $regex: title, $options: "i" };

    const notes = await Note.aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },
      {
        $project: {
          title: 1,
          userId: 1,
          createdAt: 1,
          "user.name": 1,
          "user.email": 1,
        },
      },
    ]);

    res.json(notes);
  } catch (err) {
    next(err);
  }
};

// 11. DELETE /notes — delete all notes for logged-in user
export const deleteAllNotes = async (req, res, next) => {
  try {
    const { userId } = req.body;
    await Note.deleteMany({ userId });
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};
