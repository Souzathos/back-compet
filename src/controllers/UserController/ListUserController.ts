import { Request, Response } from "express";
import ListUserService from "../../services/UserService/ListUserServices";

export default class ListUserController {
    async listUser(req:Request, res:Response) {
        try {
            const listUserService = new ListUserService();

            const users = await listUserService.execute();

            return res.status(200).json({
                sucess: true,
                data: users
            })
        } catch(error) {
            console.log(error)

            return res.status(500).json({
                sucess: false,
                message: "Erro ao buscar usuários"
            })
        }

    }
}