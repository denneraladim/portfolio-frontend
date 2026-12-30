import { register } from 'node:module';

register('./env-loader.mjs', import.meta.url);
