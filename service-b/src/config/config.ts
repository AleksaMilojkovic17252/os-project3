interface Config {
  port: number;
  mongoUrl: string;
  rabbitmqUrl: string;
  queueName: string;
}

const config: Config = {
  port: Number(process.env.PORT) || 3001,
  mongoUrl: process.env.MONGO_URL || 'mongodb://aleksa:aleksa1234@localhost:27017/analytics?authSource=admin',
  rabbitmqUrl: process.env.RABBITMQ_URL || "amqp://aleksa:aleksa1234@localhost:5672",
  queueName: process.env.QUEUE_NAME || 'aggregates',
};

export default config;
