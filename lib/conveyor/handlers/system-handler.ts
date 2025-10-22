import {handle} from "@/lib/main/shared";

const si = require("systeminformation");

export const registerSystemHandlers = () => {
   handle("get-motherboard-info", async () => {
      const systemInfo = await si.system();
      return {
         manufacturer: systemInfo.manufacturer,
         model: systemInfo.model,
         version: systemInfo.version,
         serial: systemInfo.serial,
         uuid: systemInfo.uuid,
         sku: systemInfo.sku,
      };
   });

   // Get fan speeds and temperatures
   handle("get-fan-information", async () => {
      return Promise.all([si.cpuTemperature(), si.graphics(), si.diskLayout()]).then(([sensors, graphics, disks]) => {
         console.log("🐉 ~ registerSystemHandlers ~ graphics:", {sensors, graphics, disks});
         const fanData = {
            cpu: sensors?.main || 0,
            cpuFan: sensors?.fan || [],
            gpu: graphics?.controllers?.[0]?.temperatureGpu || 0,
            gpuFan: graphics?.controllers?.[0]?.fanSpeed || 0,
            mainFan: sensors?.fan || [],
         };
         return fanData;
      });
   });
};
