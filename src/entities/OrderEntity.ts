// /src/entities/OrderEntity.ts
import type { ClientEntity } from "./ClientEntity";
import { Entity } from "./Entity";

export class OrderEntity extends Entity {
  id!: number;
  price!: number;
  client!: ClientEntity;
}
