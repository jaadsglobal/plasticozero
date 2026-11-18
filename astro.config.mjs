import {defineConfig} from 'astro/config';
const site=(process.env.PUBLIC_SITE_URL||process.env.NEXT_PUBLIC_SITE_URL||'https://nuria-gelabert-oceano.jaads-global-0510.chatgpt.site').replace(/\/$/,'').replace('://www.','://');
export default defineConfig({site,output:'static',trailingSlash:'never',build:{format:'file'}});
