import { Router } from 'express';
import * as ctrl from './loans.controller.js';

export const router = Router();

router.post('/loans', ctrl.create);
router.patch('/loans/:id/return', ctrl.markReturn);
router.get('/loans/:id', ctrl.get);
router.get('/loans', ctrl.list);
router.get('/users/:userId/loans', ctrl.listByUser);
