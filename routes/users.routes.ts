import { Router } from 'express';
import * as usersController from '../controllers/users.controller.ts';
import {
  validateCreateUser,
  validatePatchUser,
} from '../middleware/users.validation.ts';

const router = Router();

router.get('/', usersController.listUsers);
router.get('/:id', usersController.getUser);
router.post('/', validateCreateUser, usersController.createUser);
router.patch('/:id', validatePatchUser, usersController.updateUser);
router.delete('/:id', usersController.deleteUser);

export default router;