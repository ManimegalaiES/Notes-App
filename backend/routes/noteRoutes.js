import express from "express";
import { createNote, getNotes } from "../controllers/noteController.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateNoteDto:
 *       type: object
 *       required:
 *         - title
 *         - content
 *       properties:
 *         title:
 *           type: string
 *           example: My First Note
 *         content:
 *           type: string
 *           example: This is the content of my first note.
 *
 *     NoteResponseDto:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         title:
 *           type: string
 *         content:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 */
/**
 * @swagger
 * /api/notes:
 *   post:
 *     summary: Create a new note
 */

router.post("/", createNote);

/**
 * @swagger
 * /notes:
 *   get:
 *     summary: Get notes with pagination
 *     tags: [Notes]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Number of notes per page
 *     responses:
 *       200:
 *         description: Paginated notes list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/NoteResponseDto'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                     pages:
 *                       type: integer
 */
router.get("/", getNotes);

export default router;
