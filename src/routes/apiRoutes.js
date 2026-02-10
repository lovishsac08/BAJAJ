const express = require('express');
const router = express.Router();
const { handleBfhlRequest, healthCheck } = require('../controllers/apiController');

router.post('/bfhl', handleBfhlRequest);
router.get('/health', healthCheck);

module.exports = router;
