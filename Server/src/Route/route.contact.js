import { Router } from "express";
import { uploadcontact, getcontacts, updatecontact, deletecontact} from "../Controller/controller.contact.js";

const router = Router();

router.post('/upload', uploadcontact);
router.get('/contacts', getcontacts);
router.post('/updatecontact', updatecontact);
router.post('/deletecontact', deletecontact);

export default router;