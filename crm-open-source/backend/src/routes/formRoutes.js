import express from 'express';
import { authenticate } from '../middlewares/authMiddleware.js';
import { listForms, createForm, submitForm } from '../controllers/formController.js';
const router = express.Router();

router.get('/', authenticate, listForms);
router.post('/', authenticate, createForm);
router.post('/submit', authenticate, submitForm);

export default router;
