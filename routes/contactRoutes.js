import express from "express";
import * as contactCtrl from "../controllers/contactController.js";
import { verifyCsrfToken } from "../middleware/csrf.js";

const router = express.Router();

router.get("/", contactCtrl.showForm);
router.post("/", (req, res, next) => {
    if (req.body?.ansicht !== "tester-sprachwechsel") return next("route");
    return verifyCsrfToken(req, res, next);
}, contactCtrl.showForm);
router.post("/", contactCtrl.processForm);
router.post('/kurzanfrage', contactCtrl.webdesignBerlinUpload, contactCtrl.processWebdesignBerlinForm);
router.get("/ics/:id", contactCtrl.downloadIcs);


export default router;
