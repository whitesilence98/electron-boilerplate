import {z} from "zod";

export const systemIpcSchema = {
   "get-motherboard-info": {
      args: z.tuple([]),
      return: z.object({}),
   },
   "get-fan-information": {
      args: z.tuple([]),
      return: z.object({}),
   },
};
