import express from "express";
import { ExpressOrderRouter } from "./infrastructure/express/ExpressOrderRouter";
import { dataSource } from "./infrastructure/typeorm/datasource";
import { ExpressClientRouter } from "./infrastructure/express/ExpressClientRouter";

export class Main {
  public async run() {
    await dataSource.initialize();
    const entityManager = dataSource.manager;
    const app = express();
    app.use(express.json());

    const clientRouter = new ExpressClientRouter(app, entityManager);
    clientRouter.registerRoutes();

    const orderRouter = new ExpressOrderRouter(app, entityManager);
    orderRouter.registerRoutes();

    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  }
}
