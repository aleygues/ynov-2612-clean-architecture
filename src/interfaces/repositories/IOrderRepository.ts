import { OrderEntity } from "../../entities";

export interface IOrderRepository {
  create(order: OrderEntity): Promise<void>;
  findById(id: number): Promise<OrderEntity | null>;
  findAll(): Promise<OrderEntity[]>;
  update(order: OrderEntity): Promise<void>;
  delete(id: number): Promise<void>;
}
