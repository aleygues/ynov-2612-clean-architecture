// /src/controllers/OrderController.ts
import type { EntityManager } from "typeorm";
import type {
  IOrderRepository,
  IValidator,
  IResponse,
  IRequest,
} from "../interfaces";
import type { OrderEntity } from "../entities";
import { OrderRepository } from "../infrastructure/typeorm/OrderRepository";
import { ValidateOrderUseCase } from "../use-cases";
import { OrderValidator } from "../infrastructure/validation/OrderValidator";

export class OrderController {
  protected orderRepository: IOrderRepository;
  protected orderValidator: IValidator<OrderEntity, boolean>;

  constructor(entityManager: EntityManager) {
    this.orderRepository = new OrderRepository(entityManager);
    this.orderValidator = new OrderValidator();
  }

  async validateOrder(req: IRequest): Promise<IResponse> {
    const validateOrderUseCase = new ValidateOrderUseCase(
      this.orderRepository,
      this.orderValidator,
    );
    const order: OrderEntity = req.body;
    const isValid = await validateOrderUseCase.execute(order);
    if (isValid) {
      return { statusCode: 200, body: { message: "Order is valid" } };
    } else {
      return { statusCode: 400, body: { message: "Order is invalid" } };
    }
  }
}
