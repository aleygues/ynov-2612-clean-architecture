import { ClientEntity } from "../entities";
import { IUseCase, IValidator, IClientRepository } from "../interfaces";

export class CreateClientUseCase implements IUseCase<ClientEntity, boolean> {
  constructor(
    protected repository: IClientRepository,
    protected validator: IValidator<ClientEntity, boolean>,
  ) {}

  async execute(client: ClientEntity): Promise<boolean> {
    const isValid = await this.validator.validate(client);
    if (!isValid) {
      return false;
    } else {
      await this.repository.update(client);
      return true;
    }
  }
}
