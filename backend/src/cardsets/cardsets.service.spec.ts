import { Test, TestingModule } from '@nestjs/testing';
import { CardsetsService } from './cardsets.service.js';

describe('CardsetsService', () => {
  let service: CardsetsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CardsetsService],
    }).compile();

    service = module.get<CardsetsService>(CardsetsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
