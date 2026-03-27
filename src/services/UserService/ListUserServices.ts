import { AppDataSource } from "../../database/data-source";
import User from "../../database/entities/User";

export default class ListUserService {
    async execute() {
        
        try {
            const userRepository = AppDataSource.getRepository(User)

            const users = await userRepository.find();

            const usersWithoutPassword = users.map(({ senha, ...user }) => user);

            return usersWithoutPassword;
        } catch(error) {
            console.error   (error)
            throw new Error("Erro ao buscar usuários");
        }
    }
}