import type { ClientEntity, OrderEntity } from "../../../entities";
import {
  BaseEntity,
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TypeormClientEntity } from "./TypeormClientEntity";

@Entity()
export class TypeormOrderEntity extends BaseEntity implements OrderEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  price!: number;

  @ManyToOne(() => TypeormClientEntity, (client) => client.orders)
  client!: ClientEntity;
}
