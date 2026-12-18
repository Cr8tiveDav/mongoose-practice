import { Book } from '../models/Books.js';

// Create a book
export const createBook = async (req, res) => {
  try {
    const { title, author, pages, genres, rating } = req.body;

    const existingBook = await Book.findOne({ title, author });
    if (existingBook) {
      return res.status(409).json({ error: 'Book already exist' });
    }

    const book = new Book({ title, author, pages, genres, rating });
    await book.save();
    const { _id, __v, ...bookResponse } = book.toObject();
    console.log(bookWithoutID);

    res
      .status(201)
      .json({ message: 'Book created successfully', book: bookResponse });
  } catch (err) {
    res.status(500).json({ error: `Error creating book: ${err.message}` });
  }
};
