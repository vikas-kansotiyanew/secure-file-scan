import { Router } from 'express';
import { upload, uploadFile, getFiles } from '../controllers/uploadController';

const router = Router();

router.post('/upload', upload, uploadFile);

router.get('/files', getFiles);

export default router;
