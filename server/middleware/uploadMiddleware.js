const { upload } = require('../config/cloudinary');

/**
 * Multer upload middleware configured with Cloudinary storage.
 * Re-exports the upload instance for use in routes.
 */
module.exports = { upload };
