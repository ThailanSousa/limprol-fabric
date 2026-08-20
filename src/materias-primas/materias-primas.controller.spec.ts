import { Test, TestingModule } from '@nestjs/testing';
import { MateriasPrimasController } from './materias-primas.controller';
import { MateriasPrimasService } from './materias-primas.service';

describe('MateriasPrimasController', () => {
  let controller: MateriasPrimasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MateriasPrimasController],
      providers: [MateriasPrimasService],
    }).compile();

    controller = module.get<MateriasPrimasController>(MateriasPrimasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
