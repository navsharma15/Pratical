const express = require('express');

const router = express.Router();


router.get('/', (req, res) => {
    res.json({ message: 'Get all orders' });
});


router.get('/:id', (req, res) => {
    const { id } = req.params;
    res.json({ message: `Get order ${id}` });
});


router.post('/', (req, res) => {
    res.status(201).json({ message: 'Order created' });
});


router.put('/:id', (req, res) => {
    const { id } = req.params;
    res.json({ message: `Update order ${id}` });
});

router.delete('/:id', (req, res) => {
    const { id } = req.params;
    res.status(204).send();
});

module.exports = router;