import { Router } from 'express';
import * as postsController from '../controllers/posts.controller.ts';
import {
  validateCreatePost,
  validatePatchPost,
} from '../middleware/posts.validation.ts';

const router = Router();

router.get('/', postsController.listPosts);
router.post('/', validateCreatePost, postsController.createPost);

router.get('/:id', postsController.getPost);
router.patch('/:id', validatePatchPost, postsController.updatePost);
router.delete('/:id', postsController.deletePost);

export default router;