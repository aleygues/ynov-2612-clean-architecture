// /src/controllers/ClientController.ts
import type { EntityManager } from "typeorm";
import type {
  IClientRepository,
  IValidator,
  IResponse,
  IRequest,
} from "../interfaces";
import type { ClientEntity } from "../entities";
import { CreateClientUseCase } from "../use-cases";
import { ClientValidator } from "../infrastructure/validation/ClientValidator";
import { ClientRepository } from "../infrastructure/typeorm/ClientRepository";

export class ClientController {
  protected clientRepository: IClientRepository;
  protected clientValidator: IValidator<ClientEntity, boolean>;

  constructor(entityManager: EntityManager) {
    this.clientRepository = new ClientRepository(entityManager);
    this.clientValidator = new ClientValidator();
  }

  async validateClient(req: IRequest): Promise<IResponse> {
    const validateClientUseCase = new CreateClientUseCase(
      this.clientRepository,
      this.clientValidator,
    );
    const client: ClientEntity = req.body;
    const isValid = await validateClientUseCase.execute(client);
    if (isValid) {
      return { statusCode: 200, body: { message: "Client is valid" } };
    } else {
      return { statusCode: 400, body: { message: "Client is invalid" } };
    }
  }
}
