const { minioClient, BUCKET_NAME } = require('../../config/storage');
const { v4: uuidv4 } = require('uuid');
const File = require('./file.model');

const uploadFile = async (file, ownerId, encryptedKey) => {
    const fileId = uuidv4();
    const objectName = `${ownerId}/${fileId}-${file.originalname}`;

    try {
        // Upload to MinIO (Will fail if offline)
        await minioClient.putObject(BUCKET_NAME, objectName, file.buffer);

        // Save metadata to MongoDB
        const fileMetadata = new File({
            file_id: fileId,
            owner_id: ownerId, 
            file_name: file.originalname,
            object_name: objectName,
            encrypted_key: encryptedKey,
            size: file.size
        });

        return await fileMetadata.save();
    } catch (err) {
        console.error('[SECURE-INTEL-SHARE] Storage failure during upload:', err.message);
        throw new Error('Storage service currently unavailable. Please verify MinIO status.');
    }
};

const getFileMetadata = async (fileId) => {
    return await File.findOne({ file_id: fileId });
};

const getFileStream = async (objectName) => {
    return await minioClient.getObject(BUCKET_NAME, objectName);
};

module.exports = { uploadFile, getFileMetadata, getFileStream };
