import { EntityManager } from "typeorm";
import { OrderEntity } from "../../entities";
import { IOrderRepository } from "../../interfaces/repositories";

export class OrderRepository implements IOrderRepository {
  constructor(protected dbManager: EntityManager) {}

  async create(order: OrderEntity): Promise<void> {
    await this.dbManager.save(order);
  }

  async findById(id: number): Promise<OrderEntity | null> {
    const order = await this.dbManager.findOne(OrderEntity, { where: { id } });
    return order || null;
  }

  async findAll(): Promise<OrderEntity[]> {
    return await this.dbManager.find(OrderEntity);
  }

  async update(order: OrderEntity): Promise<void> {
    await this.dbManager.save(order);
  }

  async delete(id: number): Promise<void> {
    await this.dbManager.delete(OrderEntity, { id });
  }
}
