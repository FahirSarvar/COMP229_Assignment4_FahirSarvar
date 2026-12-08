import express from "express";
import ctrl from "../controllers/qualification.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();

router
  .route("/api/qualifications")
  .get(ctrl.list)
  .post(authCtrl.requireSignin, authCtrl.isAdmin, ctrl.create)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, ctrl.removeAll);

router
  .route("/api/qualifications/:id")
  .get(ctrl.read)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, ctrl.update)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, ctrl.remove);

router.param("id", ctrl.itemByID);
export default router;
