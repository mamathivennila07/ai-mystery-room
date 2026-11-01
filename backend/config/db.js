import mongoose from 'mongoose';
import dns from 'node:dns';

export async function connectDatabase(uri = process.env.MONGODB_URI) {
  if (!uri) throw new Error('MONGODB_URI is required');
  const dnsServers = String(process.env.MONGODB_DNS_SERVERS || '').split(',').map((server) => server.trim()).filter(Boolean);
  if (dnsServers.length) dns.setServers(dnsServers);
  await mongoose.connect(uri);
  console.log('MongoDB connected');
}
