import app from './app';
import config from './config/config';
import { connectMongo } from './db/connection';
import { startConsumer } from './broker/consumer';

connectMongo()
  .then(() => startConsumer())
  .then(() =>
    app.listen(config.port, () => console.log(`Service B on :${config.port}`)),
  );
