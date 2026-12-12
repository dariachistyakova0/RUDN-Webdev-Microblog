import { Router } from 'express';
import * as commentsController from '../controllers/comments.controller.ts';
import { validatePatchComment } from '../middleware/comments.validation.ts';

const router = Router();

router.patch('/:id', validatePatchComment, commentsController.updateComment);
router.delete('/:id', commentsController.deleteComment);

export default router;