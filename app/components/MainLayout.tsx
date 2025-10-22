import {useState} from "react";

import {motion, AnimatePresence} from "framer-motion";
import {Fans, Camera} from "./welcome/contents";
import "./styles.css";
import {Sidebar, Topbar} from "./layouts";

export default function WelcomeKit() {
   const [activePath, setActivePath] = useState<number>(5);

   const handlePathHover = (index: number) => {
      setActivePath(index);
   };

   const handlePathReset = () => {
      setActivePath(5);
   };

   const content = () => {
      switch (activePath) {
         // case 0:
         //   return <ElectronContent />
         // case 1:
         //   return <ReactContent />
         // case 2:
         //   return <Motherboard />
         // case 3:
         //   return <ShadContent />
         // case 4:
         //   return <System />
         // case 5:
         //   return <EraContent />
         default:
            return <Camera />;
      }
   };

   return (
      <>
         <div className="flex">
            <div className="flex-1">
               <Topbar />
               <div className="welcome-content flex flex-col gap-5">
                  <div className="flex gap-5 items-center flex-1">
                     <AnimatePresence mode="wait">
                        <motion.div
                           key={"content-" + activePath}
                           style={{zIndex: 2, flex: 1}}
                           initial={{opacity: 0}}
                           animate={{opacity: 1}}
                           exit={{opacity: 0}}
                           transition={{
                              duration: 0.2,
                              ease: "easeInOut",
                           }}>
                           {content()}
                        </motion.div>
                     </AnimatePresence>
                  </div>
               </div>
            </div>
            <Sidebar />
         </div>
      </>
   );
}
