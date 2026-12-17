import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getVisitorId, getSessionId, getDeviceType, getBrowser, getOS, getTrafficSource } from "./Tracking.js";

const API_URL = import.meta.env.VITE_API_URL;

const usePageTracking = () => {
    const location = useLocation();

    useEffect(() => {
        const trackPage = async()=>{
            try{
                const trackingData = {
                    visitorId: getVisitorId(),
                    sessionId: getSessionId(),
                    pagePath: location.pathname + location.search,
                    pageTitle: document.title,
                    referrer: document.referrer,
                    source: getTrafficSource(),
                    deviceType: getDeviceType(),
                    browser: getBrowser(),
                    os: getOS()
                };

                await fetch(`${API_URL}/traffic/tracking`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(trackingData)
                });

            } catch (error) {
                console.error(
                    "Website tracking error:",
                    error
                );
            }
        };
        trackPage();
    }, [location.pathname, location.search]);
};

export default usePageTracking;