// backend/config/minio-phase4.js (Phase 4 spec)
const Minio = require('minio');
require('dotenv').config();

const minioClient = new Minio.Client({
    endPoint: process.env.MINIO_ENDPOINT || 'localhost',
    port: parseInt(process.env.MINIO_PORT) || 9000,
    useSSL: process.env.MINIO_USE_SSL === 'true',
    accessKey: process.env.MINIO_ACCESS_KEY || 'minioadmin',
    secretKey: process.env.MINIO_SECRET_KEY || 'minioadmin123'
});

// Auto-create the bucket if it doesn't exist
const bucketName = 'case-files';

minioClient.bucketExists(bucketName, function(err, exists) {
    if (err) {
        return console.log('❌ MinIO Error:', err);
    }
    if (!exists) {
        minioClient.makeBucket(bucketName, 'us-east-1', function(err) {
            if (err) return console.log('❌ Error creating bucket:', err);
            console.log(`✅ MinIO Bucket '${bucketName}' created successfully.`);
        });
    } else {
        console.log(`✅ MinIO Bucket '${bucketName}' already exists.`);
    }
});

module.exports = { minioClient, bucketName };
