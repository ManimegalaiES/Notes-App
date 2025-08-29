import Note from "../models/Note.js";
import { createNoteSchema } from "../dtos/createNoteDto.js";
import { NoteResponseDto } from "../dtos/noteResponseDto.js";
import { ErrorResponseDto } from "../dtos/errorResponseDto.js";

// POST /notes
export const createNote = async (req, res, next) => {
  try {
    // Validate request body
    const { error, value } = createNoteSchema.validate(req.body);
    if (error) {
      return next(new ErrorResponseDto(error.details[0].message, 400));
    }

    const newNote = await Note.create(value);
    const response = new NoteResponseDto(newNote);

    res.status(201).json({ success: true, data: response });
  } catch (err) {
    next(err);
  }
};

// GET /notes with pagination
export const getNotes = async (req, res, next) => {
  try {
    let { page = 1, limit = 5 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    const notes = await Note.find().skip(skip).limit(limit).sort({ createdAt: -1 });
    const total = await Note.countDocuments();

    const response = notes.map((note) => new NoteResponseDto(note));

    res.json({
      success: true,
      data: response,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
};
