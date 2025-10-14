import { useState, useEffect } from "react";

const useOnlineStatus = () => {
  // Initialize from browser state to avoid incorrect initial UI
  const [onlineStatus, setOnlineStatus] = useState(true);

  useEffect(() => {
    
    window.addEventListener("offline", () => {setOnlineStatus(false)});
    window.addEventListener("online", () => {setOnlineStatus(true)});
    
  }, []);

  return onlineStatus;
};

export default useOnlineStatus;