const VISITOR_KEY = "netcore_visitor_id";
const SESSION_KEY = "netcore_session_id";
const SOURCE_KEY = "netcore_traffic_source";

// Generate unique ID
const generateId = () => {
    return crypto.randomUUID();
};

// Get or create visitor ID
export const getVisitorId = () => {
    let visitorId = localStorage.getItem(VISITOR_KEY);

    if(!visitorId){
        visitorId = generateId();
        localStorage.setItem(VISITOR_KEY, visitorId);
    }
    return visitorId;
};

// Get or create session ID
export const getSessionId = () => {
    let sessionId = sessionStorage.getItem(SESSION_KEY);

    if(!sessionId){
        sessionId = generateId();
        sessionStorage.setItem(SESSION_KEY, sessionId);
    }
    return sessionId;
};

// Detect device
export const getDeviceType = () => {
    const ua = navigator.userAgent;

    if(/iPad|Tablet/i.test(ua)) return "tablet";

    if(/Mobi|Android|iPhone|iPod/i.test(ua)){
        return "mobile";
    }
    return "desktop";
};

// Detect browser
export const getBrowser = () => {
    const ua = navigator.userAgent;

    if (ua.includes("Edg/")) return "Edge";
    if (ua.includes("Firefox/")) return "Firefox";
    if (ua.includes("OPR/")) return "Opera";
    if (ua.includes("Chrome/")) return "Chrome";
    if (ua.includes("Safari/")) return "Safari";

    return "unknown";
};

// Detect operating system
export const getOS = () => {
    const ua = navigator.userAgent;

    if(/Windows/i.test(ua)) return "Windows";
    if(/Android/i.test(ua)) return "Android";
    if(/iPhone|iPad|iPod/i.test(ua)) return "iOS";
    if(/Mac OS/i.test(ua)) return "macOS";
    if(/Linux/i.test(ua)) return "Linux";

    return "unknown";
};

// Determine traffic source
export const getTrafficSource = () => {
    const savedSource = sessionStorage.getItem(SOURCE_KEY);

    if (savedSource) return savedSource;

    const params = new URLSearchParams(window.location.search);

    const utmSource = params.get("utm_source");

    let source = "direct";

    if(utmSource) {
        source = utmSource.toLowerCase();
    }else if (document.referrer){
        try{
            const referrerHost = new URL(document.referrer).hostname;
            const currentHost = window.location.hostname;

            if (referrerHost !== currentHost){
                source = referrerHost.replace(/^www\./, "");
            }
        } catch {
            source = "direct";
        }
    }
    sessionStorage.setItem(SOURCE_KEY, source);
    return source;
};
