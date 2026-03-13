import { useEffect } from "react";

export default function UnicornStudioBackground() {
  useEffect(() => {
    // Prevent loading script multiple times
    if (window.UnicornStudio?.isInitialized) return;

    const script = document.createElement("script");
    script.src =
      "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.2/dist/unicornStudio.umd.js";
  
    script.async = true;

    script.onload = () => {
      if (!window.UnicornStudio?.isInitialized) {
        window.UnicornStudio.init();
        window.UnicornStudio.isInitialized = true;
      }
    };

    document.body.appendChild(script);
  }, []);

  return (
   
     <div
      data-us-project="3eLGLP7pmQS4ozfklmrX"
      className="absolute inset-0 -z-10"
    />
  );
}


// https://my.spline.design/hellodistortingintro-KK1UjacLdIpYX67NFsvuRTYC