import { Test, TestingModule } from '@nestjs/testing';
import { CardsetsController } from './cardsets.controller.js';

describe('CardsetsController', () => {
  let controller: CardsetsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CardsetsController],
    }).compile();

    controller = module.get<CardsetsController>(CardsetsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
