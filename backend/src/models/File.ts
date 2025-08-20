import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  path: { type: String, required: true },
  status: { type: String, enum: ['pending', 'scanned'], default: 'pending' },
  result: { type: String, enum: ['clean', 'infected', null], default: null },
  uploadedAt: { type: Date, default: Date.now },
  scannedAt: { type: Date, default: null },
});

const FileModel = mongoose.model('File', fileSchema);

export default FileModel;
