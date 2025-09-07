import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';

describe('NotebooksController', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        {
          provide: NotebooksService,
          useValue: {
            findAll: jest.fn(),
            create: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAll debería devolver un array', async () => {
    const result = [{ id: 1, title: 'HP', content: 'Pantalla rota' }];
    jest.spyOn(service, 'findAll').mockResolvedValue(result);
    expect(await controller.findAll()).toBe(result);
  });

  it('create debería crear una notebook', async () => {
    const dto = { title: 'HP', content: 'Pantalla rota' };
    const created = { id: 1, ...dto };
    jest.spyOn(service, 'create').mockResolvedValue(created);
    expect(await controller.create(dto)).toBe(created);
  });
});
