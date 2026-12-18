import express from 'express';
import { validate } from '../middlewares/validate.js';
import { createBookSchema } from '../validators/bookValidator.js';
import { createBook } from '../controllers/bookController.js';

export const bookRouter = express.Router();

// Register the controller to express router
bookRouter.post('/create', validate(createBookSchema), createBook);
