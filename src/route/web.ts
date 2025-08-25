import { Application, Router, Request, Response } from "express";
import * as homeControllers from "../controllers/homeControllers";

const router: Router = Router();

const initWebRoutes = (app: Application): void => {
  router.get("/", (req: Request, res: Response) => {
    return res.send("Hello world");
  });

  router.get("/home", homeControllers.getHomePage);
  router.get("/about", homeControllers.getAboutPage);
  router.get("/crud", homeControllers.getCRUD);
  router.post("/post-crud", homeControllers.postCRUD);
  router.get("/get-crud", homeControllers.getFindAllCrud);
  router.get("/edit-crud", homeControllers.getEditCRUD);
  router.post("/put-crud", homeControllers.putCRUD);
  router.get("/delete-crud", homeControllers.deleteCRUD);

  app.use("/", router);
};

export default initWebRoutes;
