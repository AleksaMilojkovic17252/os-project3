import app from './app';
import { connectBroker } from './broker/publisher';
import config from './config/config';
import { startAggregationLoop } from './jobs/aggregationLoop';

connectBroker().then(() => {
  startAggregationLoop();
  app.listen(config.port, () => console.log(`Service A on :${config.port}`));
});
