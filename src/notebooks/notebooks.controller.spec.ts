import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { Notebook } from './entities/notebook.entity';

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

  it('debería estar definido', () => {
    expect(controller).toBeDefined();
  });

  // Testea findAll
  it('findAll debería devolver un array de notebooks', async () => {
    const notebooks = [
      { id: 1, title: 'Notebook 1', content: 'Test content' },
    ] as unknown as Notebook[];

    jest.spyOn(service, 'findAll').mockResolvedValue(notebooks);

    expect(await controller.findAll()).toBe(notebooks);
  });

  // Testea create
  it('create debería devolver el notebook creado', async () => {
    const dto = { title: 'New Notebook', content: 'Contenido de prueba' };
    const notebook = { id: 1, ...dto } as unknown as Notebook;

    jest.spyOn(service, 'create').mockResolvedValue(notebook);

    expect(await controller.create(dto)).toBe(notebook);
  });
});
