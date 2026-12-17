import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import type { Mocked } from "jest-mock";
import { ClientEntity, OrderEntity } from "../entities";
import { IOrderRepository, IValidator } from "../interfaces";
import { ValidateOrderUseCase } from "./ValidateOrderUseCase";

describe("ValidateOrderUseCase", () => {
  let repositoryMock: Mocked<IOrderRepository>;
  let validatorMock: Mocked<IValidator<OrderEntity, boolean>>;
  let useCase: ValidateOrderUseCase;
  let order: OrderEntity;

  beforeEach(() => {
    repositoryMock = {
      create: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };
    validatorMock = {
      validate: jest.fn(),
    };
    useCase = new ValidateOrderUseCase(repositoryMock, validatorMock);
    order = new OrderEntity({
      id: 1,
      price: 100,
      client: new ClientEntity({ id: 1 }),
    });
  });

  it("returns true and updates the order when it is valid", async () => {
    validatorMock.validate.mockResolvedValue(true);
    repositoryMock.update.mockResolvedValue(undefined);

    const result = await useCase.execute(order);

    expect(result).toBe(true);
    expect(validatorMock.validate).toHaveBeenCalledTimes(1);
    expect(validatorMock.validate).toHaveBeenCalledWith(order);
    expect(repositoryMock.update).toHaveBeenCalledTimes(1);
    expect(repositoryMock.update).toHaveBeenCalledWith(order);
  });

  it("returns false and does not update the order when it is invalid", async () => {
    validatorMock.validate.mockResolvedValue(false);

    const result = await useCase.execute(order);

    expect(result).toBe(false);
    expect(validatorMock.validate).toHaveBeenCalledTimes(1);
    expect(validatorMock.validate).toHaveBeenCalledWith(order);
    expect(repositoryMock.update).not.toHaveBeenCalled();
  });
});
