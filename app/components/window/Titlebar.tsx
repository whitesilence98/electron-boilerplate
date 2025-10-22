import {useEffect} from "react";
import {useWindowContext} from "./WindowContext";
import {useTitlebarContext} from "./TitlebarContext";
import {TitlebarMenu} from "./TitlebarMenu";
import {useConveyor} from "@/app/hooks/use-conveyor";

const SVG_PATHS = {
   close: "M 0,0 0,0.7 4.3,5 0,9.3 0,10 0.7,10 5,5.7 9.3,10 10,10 10,9.3 5.7,5 10,0.7 10,0 9.3,0 5,4.3 0.7,0 Z",
   maximize: "M 0,0 0,10 10,10 10,0 Z M 1,1 9,1 9,9 1,9 Z",
   minimize: "M 0,5 10,5 10,6 0,6 Z",
} as const;

export const Titlebar = () => {
   const {title, icon, titleCentered, menuItems} = useWindowContext().titlebar;
   const {menusVisible, setMenusVisible, closeActiveMenu} = useTitlebarContext();
   const {window: wcontext} = useWindowContext();

   useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
         if (e.altKey && menuItems?.length && !e.repeat) {
            if (menusVisible) closeActiveMenu();
            setMenusVisible(!menusVisible);
         }
      };

      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
   }, [menusVisible, closeActiveMenu, setMenusVisible, menuItems]);

   return (
      <div className={`window-titlebar ${wcontext?.platform ? `platform-${wcontext.platform}` : ""}`}>
         {wcontext?.platform === "win32" && (
            <div className="window-titlebar-icon">
               <img src={icon} />
            </div>
         )}

         <div
            className="window-titlebar-title"
            {...(titleCentered && {"data-centered": true})}
            style={{visibility: menusVisible ? "hidden" : "visible"}}>
            {title}
         </div>
         {menusVisible && <TitlebarMenu />}
         {wcontext?.platform === "win32" && <TitlebarControls />}
      </div>
   );
};

// const DarkModeToggle = () => {
//    const [isDarkMode, setIsDarkMode] = useState(false);

//    useEffect(() => {
//       setIsDarkMode(document.documentElement.classList.contains("dark"));
//    }, []);

//    const toggleDarkMode = () => {
//       document.documentElement.classList.toggle("dark");
//       setIsDarkMode(!isDarkMode);
//    };

//    return (
//       <div className="flex justify-center items-center gap-2 text-sm cursor-pointer" onClick={toggleDarkMode}>
//          <Badge variant="secondary" onClick={toggleDarkMode}>
//             <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
//                />
//                <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                />
//                Change theme
//             </svg>
//          </Badge>
//       </div>
//    );
// };

const TitlebarControls = () => {
   const {window: wcontext} = useWindowContext();

   return (
      <div className="window-titlebar-controls">
         {/* <div className="flex justify-center items-center gap-4 opacity-50 hover:opacity-80 transition-opacity">
            <DarkModeToggle />
         </div> */}
         {wcontext?.minimizable && <TitlebarControlButton label="minimize" svgPath={SVG_PATHS.minimize} />}
         {wcontext?.maximizable && <TitlebarControlButton label="maximize" svgPath={SVG_PATHS.maximize} />}
         <TitlebarControlButton label="close" svgPath={SVG_PATHS.close} />
      </div>
   );
};

const TitlebarControlButton = ({svgPath, label}: {svgPath: string; label: string}) => {
   const {windowMinimize, windowMaximizeToggle, windowClose} = useConveyor("window");

   const handleAction = () => {
      const actions = {
         minimize: windowMinimize,
         maximize: windowMaximizeToggle,
         close: windowClose,
      };
      actions[label as keyof typeof actions]?.();
   };

   return (
      <div aria-label={label} className="titlebar-controlButton" onClick={handleAction}>
         <svg width="10" height="10">
            <path fill="currentColor" d={svgPath} />
         </svg>
      </div>
   );
};

export interface TitlebarProps {
   title: string;
   titleCentered?: boolean;
   icon?: string;
   menuItems?: TitlebarMenu[];
}
