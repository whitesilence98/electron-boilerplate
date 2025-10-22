import useCameraHook from "./camera.hook";

import "./camera.css";
import PlayButton from "@/app/components/ui/play-button";

const Camera = () => {
   const {videoRef, canvasRef, stream, photos, takePhoto, stopCamera, startCamera, downloadPhoto} = useCameraHook();

   return (
      <div className="camera-container">
         <div className="camera-preview">
            <video ref={videoRef} autoPlay playsInline muted className="video-element" />
            <canvas ref={canvasRef} style={{display: "none"}} />
            <div className="camera-controls">
               <PlayButton onClick={startCamera} disabled={stream} />
               <PlayButton onClick={stopCamera} disabled={!stream} />
               <PlayButton onClick={takePhoto} disabled={!stream} />
            </div>
         </div>

         {photos.length > 0 && (
            <div className="photo-gallery">
               <h2>Photos ({photos.length})</h2>
               <div className="photos-grid">
                  {photos.map((photo, index) => (
                     <div key={index} className="photo-item">
                        <img src={photo} alt={`Capture ${index + 1}`} />
                        <button onClick={() => downloadPhoto(photo, index)}>Download</button>
                     </div>
                  ))}
               </div>
            </div>
         )}
      </div>
   );
};

export {Camera};
