import { Router } from "express";
import CreateUserController from "../controllers/UserController/CreateUserController";
import { Request, Response } from "express";
import ListUserController from "../controllers/UserController/ListUserController";


const routes = Router();

const createUserController = new CreateUserController();
const listUserController = new ListUserController()

routes.post("/usuarios", (req:Request, res:Response) => {
    return createUserController.createUser(req, res);
})

routes.get("/usuarios", (req:Request, res:Response) => {
    return listUserController.listUser(req, res)
})
export default routes;