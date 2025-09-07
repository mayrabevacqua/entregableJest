import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('NotebooksController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/notebooks (POST) debería crear una notebook', async () => {
    const dto = { title: 'Lenovo', content: 'No enciende' };
    const res = await request(app.getHttpServer()).post('/notebooks').send(dto).expect(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe(dto.title);
    expect(res.body.content).toBe(dto.content);
  });

  it('/notebooks (GET) debería devolver un array de notebooks', async () => {
    const res = await request(app.getHttpServer()).get('/notebooks').expect(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(0);
  });
});
