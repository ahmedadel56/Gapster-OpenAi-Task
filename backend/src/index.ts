import { Blob } from 'buffer';

if (typeof globalThis.Blob === 'undefined') {
  (globalThis as any).Blob = Blob;
}

class FakeFormData {
  constructor() {}
  append(key: string, value: any) {}
}
(globalThis as any).FormData = FakeFormData;

import fetch, { Headers, Request, Response } from 'node-fetch';

if (!globalThis.fetch) {
  (globalThis as any).fetch = fetch;
  (globalThis as any).Headers = Headers;
  (globalThis as any).Request = Request;
  (globalThis as any).Response = Response;
}

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import todoRoutes from './api/routes/todo.routes.js';
import { errorMiddleware } from './middleware/error.middleware.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(
  cors({
    origin: 'http://localhost:3000',
  }),
);
app.use(express.json());

app.use('/api', todoRoutes);

app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
