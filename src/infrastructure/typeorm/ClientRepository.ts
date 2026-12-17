import { EntityManager } from "typeorm";
import { ClientEntity } from "../../entities";
import { IClientRepository } from "../../interfaces/repositories";

export class ClientRepository implements IClientRepository {
  constructor(protected dbManager: EntityManager) {}

  async create(order: ClientEntity): Promise<void> {
    await this.dbManager.save(order);
  }

  async findById(id: number): Promise<ClientEntity | null> {
    const order = await this.dbManager.findOne(ClientEntity, { where: { id } });
    return order || null;
  }

  async findAll(): Promise<ClientEntity[]> {
    return await this.dbManager.find(ClientEntity);
  }

  async update(order: ClientEntity): Promise<void> {
    await this.dbManager.save(order);
  }

  async delete(id: number): Promise<void> {
    await this.dbManager.delete(ClientEntity, { id });
  }
}
