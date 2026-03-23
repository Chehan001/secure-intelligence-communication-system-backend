const fileService = require('./file.service');

const upload = async (req, res) => {
    try {
        if (!req.file) throw new Error('No file uploaded');
        const { encryptedKey } = req.body; // Key from client-side encryption
        const file = await fileService.uploadFile(req.file, req.user.id, encryptedKey);
        res.json({ message: 'File uploaded securely', file });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const download = async (req, res) => {
    try {
        const { id } = req.params;
        const fileMetadata = await fileService.getFileMetadata(id);
        if (!fileMetadata) return res.status(404).json({ message: 'File not found' });

        // Check Access (RBAC/Clearance) implementation here

        const dataStream = await fileService.getFileStream(fileMetadata.object_name);
        dataStream.pipe(res);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { upload, download };
