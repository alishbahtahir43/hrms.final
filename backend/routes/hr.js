import express from "express";
import { deleteHR, getHR, getHRs, registerHR, updateHR } from "../controllers/hrController.js";
import verifyUser from "../middleware/authMiddleware.js";

const router = express.Router();

router.post('/register', verifyUser, registerHR);
router.get('/', verifyUser, getHRs);
router.get('/:id', verifyUser, getHR);
router.put('/:id', verifyUser, updateHR);
router.delete('/:id', verifyUser, deleteHR);

export default router;
