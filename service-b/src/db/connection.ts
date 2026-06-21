import mongoose from 'mongoose';
import config from '../config/config';

export async function connectMongo(retries = 15): Promise<void> {
  for (let i = 0; i < retries; i++) {
    try {
      await mongoose.connect(config.mongoUrl);
      console.log('Connected to MongoDB');
      return;
    } catch (err) {
      console.error(err);

      console.log(`MongoDB not ready, retry ${i + 1}/${retries}...`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  throw new Error('Could not connect to MongoDB');
}
