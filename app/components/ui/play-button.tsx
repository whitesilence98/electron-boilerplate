import React from "react";

import "./play-button.css";

const PlayButton = ({...props}) => {
   return (
      <div className="wrapper" {...props}>
         <div className="player circle">
            <div className="buffering circle animated" />
            {/* <div className="triangle" /> */}
         </div>
      </div>
   );
};

export default PlayButton;
