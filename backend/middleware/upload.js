import multer from 'multer';

// Use memory storage to process PDF buffer directly without saving to disk
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
       cb(null, true);
    } else {
       cb(new Error('Only PDF files are allowed!'), false);
    }
  }
});

export default upload;
