import axios from 'axios';
import { storage } from '#imports';

export async function getApiClient() {
  const server = await storage.getItem<string>('sync:server') ?? '';
  const username = await storage.getItem<string>('sync:username') ?? '';
  const apikey = await storage.getItem<string>('sync:apikey') ?? '';

  return axios.create({
    baseURL: 'https://api.mxroute.com',
    headers: {
      'X-Server': server,
      'X-Username': username,
      'X-API-Key': apikey,
    },
  });
}
