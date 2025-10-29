import { Test, TestingModule } from '@nestjs/testing';
import { MeuEndpointsController } from './meu-endpoints.controller';

describe('MeuEndpointsController', () => {
  let controller: MeuEndpointsController;
  

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MeuEndpointsController],
    }).compile();

    controller = module.get<MeuEndpointsController>(MeuEndpointsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
