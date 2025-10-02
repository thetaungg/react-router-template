import type { Config } from '@react-router/dev/config';

export default {
    prerender: async () => {
        return ["/"];
      },
} satisfies Config;
