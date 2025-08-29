import Joi from "joi";

// Validation schema for creating a note
export const createNoteSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  content: Joi.string().min(5).required(),
});
