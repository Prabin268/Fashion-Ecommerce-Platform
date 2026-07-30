import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    filename: function (req, file, callback) {
        // Prefix with a timestamp + random suffix so concurrent uploads
        // never collide or overwrite each other, and strip any path
        // separators from the original name to avoid path traversal.
        const safeName = path.basename(file.originalname).replace(/[^a-zA-Z0-9.\-_]/g, "_");
        const uniquePrefix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
        callback(null, `${uniquePrefix}-${safeName}`);
    }
})

const upload = multer({ storage })

export default upload