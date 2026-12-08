import express from "express";
import ctrl from "../controllers/project.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();

router
  .route("/api/projects")
  .get(ctrl.list)
  .post(authCtrl.requireSignin, authCtrl.isAdmin, ctrl.create)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, ctrl.removeAll);

router
  .route("/api/projects/:id")
  .get(ctrl.read)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, ctrl.update)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, ctrl.remove);

router.param("id", ctrl.itemByID);
export default router;
