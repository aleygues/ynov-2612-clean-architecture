import { OrderEntity } from "../../entities";
import { IValidator } from "../../interfaces";
import zod from "zod";

export class OrderValidator implements IValidator<OrderEntity, boolean> {
  protected zodSchema = zod.object({
    price: zod.number().positive(),
  });

  async validate(order: OrderEntity): Promise<boolean> {
    return this.zodSchema.safeParse(order).success;
  }
}
