import app from './app';
import dotenv from 'dotenv';
import { connectRabbitMQ } from './config/rabbitmq';
import { startWorker } from './queue/worker';

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  await connectRabbitMQ();
  await startWorker();
});
