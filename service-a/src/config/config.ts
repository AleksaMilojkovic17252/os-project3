interface Config {
  port: number;
  databaseUrl: string;
  rabbitmqUrl: string;
  queueName: string;
}

const config: Config = {
  port: Number(process.env.PORT) || 3000,
  databaseUrl: process.env.DATABASE_URL || "postgresql://aleksa:aleksa1234@localhost:5435/ingest",
  rabbitmqUrl: process.env.RABBITMQ_URL || "amqp://aleksa:aleksa1234@localhost:5672",
  queueName: process.env.QUEUE_NAME || 'aggregates',
};

export default config;
