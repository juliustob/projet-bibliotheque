import { Router } from 'express';
import * as ctrl from './books.controller.js';

export const router = Router();

router.get('/books', ctrl.list);
router.get('/books/:id', ctrl.get);
router.post('/books', ctrl.create);
router.put('/books/:id', ctrl.update);
router.delete('/books/:id', ctrl.remove);

router.get('/books/:id/availability', ctrl.availability);
router.post('/books/:id/_decrement', ctrl.decrement);
router.post('/books/:id/_increment', ctrl.increment);
