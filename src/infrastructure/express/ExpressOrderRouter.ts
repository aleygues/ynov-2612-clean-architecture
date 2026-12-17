// /src/infrastructure/express/ExpressOrderRouter.ts
import type { Express, Request, Response } from "express";
import type { EntityManager } from "typeorm";
import { OrderController } from "../../controllers/OrderController";

export class ExpressOrderRouter {
  protected orderController: OrderController;

  constructor(
    protected app: Express,
    entityManager: EntityManager,
  ) {
    this.orderController = new OrderController(entityManager);
  }

  registerRoutes() {
    this.app.post(
      "/orders/validations",
      async (req: Request, res: Response) => {
        const response = await this.orderController.validateOrder(req);
        res.status(response.statusCode).json(response.body);
      },
    );
  }
}
