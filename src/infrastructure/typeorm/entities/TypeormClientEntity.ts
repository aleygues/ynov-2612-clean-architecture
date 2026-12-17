import type { ClientEntity, OrderEntity } from "../../../entities";
import { BaseEntity, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { TypeormOrderEntity } from "./TypeormOrderEntity";

@Entity()
export class TypeormClientEntity extends BaseEntity implements ClientEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToMany(() => TypeormOrderEntity, (order) => order.client)
  orders!: OrderEntity[];
}
