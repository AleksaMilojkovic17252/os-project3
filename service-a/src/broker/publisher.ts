import amqp, { Channel } from 'amqplib';
import config from '../config/config';

let channel: Channel;

export async function connectBroker(retries = 15): Promise<void> {
  for (let i = 0; i < retries; i++) {
    try {
      const conn = await amqp.connect(config.rabbitmqUrl);
      channel = await conn.createChannel();
      await channel.assertQueue(config.queueName, { durable: true });
      console.log('Connected to RabbitMQ');
      return;
    } catch (err) {
      console.error(err)
      console.log(`RabbitMQ not ready, retry ${i + 1}/${retries}...`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  throw new Error('Could not connect to RabbitMQ');
}

export function publishAggregate(payload: unknown): void {
  channel.sendToQueue(config.queueName, Buffer.from(JSON.stringify(payload)), {
    persistent: true,
  });
}
