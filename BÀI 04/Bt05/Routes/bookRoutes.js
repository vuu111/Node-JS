const express = require('express');
const router = express.Router();
const bookController = require('../Controllers/bookController');

router.get('/', bookController.listBooks);
router.get('/books', bookController.listBooks);
router.get('/search', bookController.listBooks);

router.get('/books/add', bookController.showAddForm);
router.post('/books/add', bookController.addBook);

router.get('/books/:ma', bookController.detailBook);
router.get('/books/:ma/edit', bookController.showEditForm);
router.post('/books/:ma/edit', bookController.editBook);
router.post('/books/:ma/delete', bookController.deleteBook);

module.exports = router;
