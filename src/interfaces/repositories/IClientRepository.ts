import { ClientEntity } from "../../entities";

export interface IClientRepository {
  create(client: ClientEntity): Promise<void>;
  findById(id: number): Promise<ClientEntity | null>;
  findAll(): Promise<ClientEntity[]>;
  update(client: ClientEntity): Promise<void>;
  delete(id: number): Promise<void>;
}
