import {useRef, useState, useEffect} from "react";

const useCameraHook = () => {
   const videoRef = useRef(null as any);
   const canvasRef = useRef(null as any);
   const [stream, setStream] = useState(null as any);
   const [facingMode, setFacingMode] = useState("user"); // 'user' or 'environment'
   const [photos, setPhotos] = useState([] as any);

   // Start camera
   const startCamera = async () => {
      try {
         // Stop existing stream
         if (stream) {
            stream.getTracks().forEach(track => track.stop());
         }

         const constraints = {
            video: {
               facingMode: facingMode,
               width: {ideal: 1280},
               height: {ideal: 720},
            },
         };

         const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
         setStream(mediaStream);

         if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
         }
      } catch (error) {
         console.error("Error accessing camera:", error);
      }
   };

   // Stop camera
   const stopCamera = () => {
      if (stream) {
         stream.getTracks().forEach(track => track.stop());
         setStream(null);
         if (videoRef.current) {
            videoRef.current.srcObject = null;
         }
      }
   };

   // Take photo
   const takePhoto = () => {
      if (!videoRef.current || !canvasRef.current) return;

      const video: any = videoRef.current;
      const canvas: any = canvasRef.current;
      const context = canvas.getContext("2d");

      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Draw video frame to canvas
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Convert to data URL and save
      const photoData = canvas.toDataURL("image/jpeg");
      setPhotos(prev => [photoData, ...prev]);
   };

   // Switch camera
   const switchCamera = () => {
      setFacingMode(prev => (prev === "user" ? "environment" : "user"));
   };

   // Download photo
   const downloadPhoto = (photoData, index) => {
      const link = document.createElement("a");
      link.download = `photo-${index + 1}.jpg`;
      link.href = photoData;
      link.click();
   };

   // Start camera on component mount
   useEffect(() => {
      startCamera();

      // Cleanup on unmount
      return () => {
         stopCamera();
      };
   }, [facingMode]);
   return {
      videoRef,
      canvasRef,
      stream,
      facingMode,
      photos,
      takePhoto,
      stopCamera,
      startCamera,
      switchCamera,
      downloadPhoto,
   };
};

export default useCameraHook;
