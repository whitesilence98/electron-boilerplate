// In your React component
import React from "react";
import {useFanData} from "./fans.hooks";

const Fans = () => {
   const {fanInformation, loading, error} = useFanData() as any;

   if (loading) return <div>Loading fan data...</div>;
   if (error) return <div>Error: {error}</div>;
   if (!fanInformation) return <div>No fan data available</div>;

   return (
      <div>
         <h3>Fan Information</h3>
         <p>CPU Temperature: {fanInformation.cpu}°C</p>
         <p>GPU Temperature: {fanInformation.gpu}°C</p>
         <p>GPU Fan Speed: {fanInformation.gpuFan}%</p>

         <h4>CPU Fans:</h4>
         <ul>
            {/* {fanInformation.cpuFan.map((speed, index) => (
               <li key={index}>
                  Fan {index + 1}: {speed} RPM
               </li>
            ))} */}
         </ul>
      </div>
   );
};

export {Fans};
