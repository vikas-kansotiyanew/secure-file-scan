import { Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import FileModel from '../models/File';
import { enqueueScanJob } from '../queue/worker';

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (_req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

// File filter: only accept .pdf, .docx, .jpg, .png
const fileFilter = (_req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowed = ['.pdf', '.docx', '.jpg', '.jpeg', '.png'];
  const ext = path.extname(file.originalname).toLowerCase();
  cb(null, allowed.includes(ext));
};

// Max file size: 5MB
export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
}).single('file');

// Upload handler
export const uploadFile = async (req: Request, res: Response) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

  const file = await FileModel.create({
    filename: req.file.originalname,
    path: req.file.path,
    status: 'pending',
    result: null,
    uploadedAt: new Date(),
    scannedAt: null,
  });

  // Push to scan queue
  enqueueScanJob(file._id.toString());

  res.status(201).json({ message: 'File uploaded & scan scheduled', file });
};

// Get all uploaded files
export const getFiles = async (_req: Request, res: Response) => {
  try {
    const files = await FileModel.find().sort({ uploadedAt: -1 });
    res.json(files);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching files', error: err });
  }
};
