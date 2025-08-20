import amqp from 'amqplib';

let channel: amqp.Channel;

export const connectRabbitMQ = async () => {
  try {
    const connection = await amqp.connect(process.env.RABBITMQ_URI || '');
    channel = await connection.createChannel();
    await channel.assertQueue('scanQueue', { durable: false });
    console.log('Connected to RabbitMQ');
  } catch (err) {
    console.error('RabbitMQ connection error:', err);
  }
};

export const getChannel = () => channel;
