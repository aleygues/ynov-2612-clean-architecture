// /src/infrastructure/express/ExpressOrderRouter.ts
import type { Express, Request, Response } from "express";
import type { EntityManager } from "typeorm";
import { ClientController } from "../../controllers/ClientController";

export class ExpressClientRouter {
  protected clientController: ClientController;

  constructor(
    protected app: Express,
    entityManager: EntityManager,
  ) {
    this.clientController = new ClientController(entityManager);
  }

  registerRoutes() {
    this.app.post(
      "/clients/validations",
      async (req: Request, res: Response) => {
        const response = await this.clientController.validateClient(req);
        res.status(response.statusCode).json(response.body);
      },
    );
  }
}
