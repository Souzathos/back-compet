import { AppDataSource } from "../../database/data-source";
import User from "../../database/entities/User";
import bcrypt from "bcrypt";


export default class CreateUserService {
  async execute({ nome, mensagem, cargo, senha }: any) {
    try {
      const userRepository = AppDataSource.getRepository(User);
      const hashedPassword = await bcrypt.hash(senha, 10);

      const user = userRepository.create({
        nome,
        mensagem,
        cargo,
        senha: hashedPassword
      });
      

      await userRepository.save(user);
      
      return user;
      
    } catch (error) {
      console.error("Erro no service:", error);

      throw new Error("Erro ao criar usuário");
    }
  }
}