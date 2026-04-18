import { Router } from "express";
import upload from "../Controller/controller.contact.js";

const router = Router();

router.get('/upload', upload);

export default router;