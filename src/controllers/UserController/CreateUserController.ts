import CreateUserService from "../../services/UserService/CreateUserService";
import { Request, Response } from "express";

export default class CreateUserController {
    async createUser(req:Request, res: Response) {
        try {
            const { nome, mensagem, cargo, senha} = req.body;

            const createUserService = new CreateUserService()

            const user = await createUserService.execute({
                nome, mensagem, cargo, senha
            })

            return res.status(201).json({
                message: "Usuário criado com sucesso!",
                sucess: true,
                data: user
            })
        } catch(error) {
            console.log(error)

            return res.status(500).json({
                message: "Erro ao criar usuário",
                sucess: false,
                data: error
            })
        }
    }

}