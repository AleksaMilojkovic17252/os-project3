import amqp from 'amqplib';
import config from '../config/config';
import { Aggregate } from '../models/Aggregate';

export const startConsumer = async (retries = 15) => {
  for (let i = 0; i < retries; i++) {
    try {
      const conn = await amqp.connect(config.rabbitmqUrl);
      const channel = await conn.createChannel();
      await channel.assertQueue(config.queueName, { durable: true });
      channel.prefetch(10);

      channel.consume(config.queueName, (msg) => {
        if (!msg) return;
        handleMessage(msg, channel);
      });
      console.log('Consumer started');
      return;
    } catch (err) {
      console.error(err);
      console.log(`RabbitMQ not ready, retry ${i + 1}/${retries}...`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  throw new Error('Could not connect to RabbitMQ');
};

interface IncomingAggregate {
  sensor_id: string;
  avg_temperature: number;
  avg_humidity: number;
  sample_count: number;
  window_end: string;
}

const handleMessage = async (
  msg: amqp.ConsumeMessage,
  channel: amqp.Channel,
) => {
  try {
    const payload = JSON.parse(msg.content.toString()) as IncomingAggregate;
    await Aggregate.create({
      sensor_id: payload.sensor_id,
      avg_temperature: payload.avg_temperature,
      avg_humidity: payload.avg_humidity,
      sample_count: payload.sample_count,
      window_end: new Date(payload.window_end),
    });
    channel.ack(msg);
  } catch (err) {
    console.error('Bad message, dropping:', (err as Error).message);
    channel.nack(msg, false, false);
  }
};
