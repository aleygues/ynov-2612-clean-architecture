import { ClientEntity } from "../../entities";
import { IValidator } from "../../interfaces";
import zod from "zod";

export class ClientValidator implements IValidator<ClientEntity, boolean> {
  protected zodSchema = zod.object({});

  async validate(client: ClientEntity): Promise<boolean> {
    return this.zodSchema.safeParse(client).success;
  }
}
