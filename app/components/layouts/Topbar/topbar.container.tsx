import React from "react";

const DropDownMenu = () => {
   return (
      <div
         id="dropdown"
         className="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700">
         <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
            <li>
               <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
                  Dashboard
               </a>
            </li>
            <li>
               <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
                  Settings
               </a>
            </li>
            <li>
               <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
                  Earnings
               </a>
            </li>
            <li>
               <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
                  Sign out
               </a>
            </li>
         </ul>
      </div>
   );
};

const Topbar = () => {
   return (
      <div className="flex items-center p-4 gap-[20px]">
         <button
            className="w-[200px] flex items-center justify-between bg-accent rounded-lg px-2.5 py-2.5"
            type="button">
            <div className="flex items-center">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     strokeWidth={2}
                     d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
               </svg>
               <p className="pl-[20px]">Text</p>
            </div>
            <div className="flex items-center">
               <div className="inline-block w-[0.75px] h-[20px] self-stretch bg-gray-500" />
               <svg
                  className="w-2.5 h-2.5 ms-[10px]"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 10 6">
                  <path
                     stroke="currentColor"
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     strokeWidth={2}
                     d="m1 1 4 4 4-4"
                  />
               </svg>
            </div>
         </button>
         <svg
            className="w-2.5 h-2.5 ms-[10px]"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 10 6">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m1 1 4 4 4-4" />
         </svg>
         <svg
            className="w-2.5 h-2.5 ms-[10px]"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 10 6">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m1 1 4 4 4-4" />
         </svg>
         <svg
            className="w-2.5 h-2.5 ms-[10px]"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 10 6">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m1 1 4 4 4-4" />
         </svg>
      </div>
   );
};

export {Topbar, DropDownMenu};
