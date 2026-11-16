const express = require('express');
const router = express.Router();

const { getAll, getById, create, update, remove } = require('../controller/controller');
const { validateNot } = require('../middleware/validation');

router.get('/',  getAll);
router.get('/:id', getById);
router.post('/', validateNot, create);
router.put('/:id', validateNot, update);
router.delete('/:id', remove);

module.exports = router;