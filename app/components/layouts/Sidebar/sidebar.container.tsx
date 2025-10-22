import React, {useState} from "react";
import {motion, AnimatePresence} from "framer-motion";

const Sidebar = () => {
   const [isCollapsed, setIsCollapsed] = useState(false);
   const [settings, setSettings] = useState({
      whiteBalance: 4600,
      brightness: 0,
      contrast: 32,
      hue: 0,
      saturation: 58,
      sharpness: 3,
      gamma: 72,
      backlight: 1,
   });

   const toggleCollapse = () => {
      setIsCollapsed(!isCollapsed);
   };

   const handleSliderChange = (key, value) => {
      setSettings(prev => ({
         ...prev,
         [key]: parseInt(value),
      }));
   };

   const panelVariants = {
      expanded: {
         width: 400,
         opacity: 1,
         transition: {
            type: "spring",
            stiffness: 300,
            damping: 30,
         },
      },
      collapsed: {
         width: 0,
         opacity: 0,
         transition: {
            type: "spring",
            stiffness: 300,
            damping: 30,
         },
      },
   };

   const SettingRow = ({label, value, min = 0, max = 100}) => (
      <div className="flex items-center justify-between py-3 border-t first:border-t-0">
         <span className="font-medium text-sm">{label}</span>
         <div className="flex items-center space-x-4">
            <div className="relative w-32">
               <input
                  type="range"
                  min={min}
                  max={max}
                  value={value}
                  onChange={e => handleSliderChange(label.toLowerCase().replace(" ", ""), e.target.value)}
                  className="w-full h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-600 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-lg"
               />
            </div>
            <span className="w-12 text-right text-gray-600 font-mono text-sm">{value}</span>
         </div>
      </div>
   );
   return null;

   return (
      <div className="flex p-4">
         <motion.div
            className="rounded-lg shadow-lg border p-6 flex flex-col h-fit"
            variants={panelVariants as any}
            key="box">
            {/* <div className="flex items-center justify-between mb-6">
               <h2 className="text-lg">Adjustments</h2>
            </div> */}
            <AnimatePresence>
               {!isCollapsed && (
                  <motion.div initial="collapsed" animate="expanded" exit="collapsed">
                     <div className="flex border-b mb-4">
                        <button className="pb-2 px-1 font-mediumborder-b-2 border-blue-600 text-sm">Basic</button>
                        <button className="pb-2 px-1 font-medium ml-4 hover:text-gray-700 text-sm">Advanced</button>
                     </div>

                     <div className="space-y-0">
                        <SettingRow label="White Balance" value={settings.whiteBalance} min={1000} max={10000} />
                        <SettingRow label="Brightness" value={settings.brightness} min={-100} max={100} />
                        <SettingRow label="Contrast" value={settings.contrast} />
                        <SettingRow label="HUE" value={settings.hue} min={-180} max={180} />
                        <SettingRow label="Saturation" value={settings.saturation} />
                        <SettingRow label="Sharpness" value={settings.sharpness} />
                        <SettingRow label="Gamma" value={settings.gamma} min={0} max={100} />
                        <SettingRow label="Backlight" value={settings.backlight} />
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>

            {/* Collapsed State - Show only icon */}
         </motion.div>
         <div className="w-15 flex flex-col items-center justify-center h-full">
            <svg
               className="w-6 h-6 mb-2"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24"
               onClick={toggleCollapse}>
               <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
               />
               <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
               />
            </svg>
         </div>
      </div>
   );
};

export {Sidebar};
