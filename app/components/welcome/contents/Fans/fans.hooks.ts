import {useState, useEffect} from "react";

// const UPDATE_PERIOD_IN_MILLISECONDS = 10000; // 10 seconds

const apiElectron = (window as any).apiElectron;

export const useFanData = () => {
   const [fanInformation, setFanInformation] = useState({} as any);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
      const fetchFanData = async () => {
         try {
            setLoading(true);
            const info = await apiElectron?.system?.getFanInformation();
            setFanInformation(info);
         } catch (err: any) {
            setError(err.message);
         }
         setLoading(false);
      };
      fetchFanData();
      // const interval = setInterval(fetchFanData, UPDATE_PERIOD_IN_MILLISECONDS);
      // return () => clearInterval(interval);
   }, []);

   return {fanInformation, loading, error};
};
