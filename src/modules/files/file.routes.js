const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() }); // Store in memory to process/stream
const fileController = require('./file.controller');
const jwtMiddleware = require('../../middlewares/jwt.middleware');

router.post('/upload', jwtMiddleware, upload.single('file'), fileController.upload);
router.get('/download/:id', jwtMiddleware, fileController.download);

module.exports = router;
