import { OrderEntity } from "../entities";
import { IUseCase, IValidator, IOrderRepository } from "../interfaces";

export class ValidateOrderUseCase implements IUseCase<OrderEntity, boolean> {
  constructor(
    protected repository: IOrderRepository,
    protected validator: IValidator<OrderEntity, boolean>,
  ) {}

  async execute(order: OrderEntity): Promise<boolean> {
    const isValid = await this.validator.validate(order);
    if (!isValid) {
      return false;
    } else {
      await this.repository.update(order);
      return true;
    }
  }
}
