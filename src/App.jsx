import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { motion, AnimatePresence, useAnimationControls } from "framer-motion";
import SmoothMarquee from "./MarqueeItem";

const CORRECT_OTP = "357951";

const OTP = () => {
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [otpState, setOtpState] = useState("idle"); // idle | error | success
  const [buttonState, setButtonState] = useState("idle"); // idle | loading | verified
  const shakeControls = useAnimationControls();
  const inputRefs = useRef([]);

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (isNaN(e.key)) {
      return;
    }

    const copy = [...otp];
    copy[index] = e.key;
    setOtp(copy);
    if (index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const verifyOTP = () => {
    const code = otp.join("");
    if (code.length < 6) return;

   
    setButtonState("loading");

    
    setTimeout(() => {
      if (code === CORRECT_OTP) {
        setOtpState("success");
        setButtonState("verified");
      } else {
        setOtpState("error");
        setButtonState("idle");
        shakeControls.start({
          x: [0, 6, -6, 6, -6, 0],
          transition: { duration: 0.3 },
        });
      }
    }, 1500); 
  };

  const handleButtonClick = () => {
    if (buttonState === "idle" && otp.join("").length === 6) {
      verifyOTP();
    }
  };

  useEffect(() => {
    if (otp.join("").length === 6 && buttonState === "idle") {
      // Auto-verify when OTP is complete
      verifyOTP();
    }
  }, [otp]);

  useEffect(() => {
    if (otpState === "error") {
      const timer = setTimeout(() => {
        setOtpState("idle");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [otpState]);

  const getInputClass = () => {
    const base = "flex h-14 w-12 items-center justify-center rounded-xl  text-xl font-medium transition-all duration-200 ease-in-out shadow-border";
    
    if (otpState === "error") {
      return `${base} border-red-500 bg-red-50 text-red-600 animate-pulse`;
    }
    if (otpState === "success") {
      return `${base} border-green-500 bg-green-50 animate-pulse text-green-600`;
    }
    return `${base} bg-white `;
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden font-sans antialiased text-slate-900">
      {/* --- LEFT PANEL --- */}
      <div className="flex w-1/2 flex-col bg-white px-20 py-12">
        <button className="flex font-[para] items-center  gap-2 text-sm font-medium text-gray-900 hover:text-gray-800 transition-colors">
          <ArrowLeft className="mb-1" size={16} />
          Back
        </button>

        <div className="mt-20 max-w-md">
          <div className="mb-8 h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-200">
            <div className="h-6 w-6 border-4 border-white rounded-sm rotate-45 flex items-center justify-center">
              <div className="h-2 w-2 bg-white rounded-full"></div>
            </div>
          </div>

          <h1
            className="mb-3 text-4xl font-[f2] font-light text-shadow-lg tracking-tight text-black"
            
          >
            Confirmation
          </h1>

          <p className="mb-10 font-[para] text-gray-800 leading-relaxed">
            Keep track of brands that book creators, how often, and for what.
          </p>

          {/* OTP INPUTS */}
          <motion.div animate={shakeControls} className="mb-8 flex gap-3">
            {otp.map((val, idx) => (
              <div
                key={idx}
               className={getInputClass()}
                style={{
                  border:
                    otpState === "error"
                      ? "1px solid #ef4444"
                      : otpState === "success"
                      ? "1px solid #03c951 "
                      : undefined,
                }}
              >
                <input
                  ref={(el) => (inputRefs.current[idx] = el)}
                  value={val}
                  disabled={otpState === "success"}
                  onChange={(e) => handleChange(e, idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="h-full font-[f2] font-semibold w-full bg-transparent text-center outline-none"
                />
              </div>
            ))}
          </motion.div>

          <motion.button
            onClick={handleButtonClick}
            disabled={buttonState === "loading" || buttonState === "verified"}
            className={`w-full rounded-xl  ${ buttonState === "verified" ? "bg-black shadow-brand" : "bg-black shadow-brand"} h-13 items-center justify-center font-semibold text-white  hover:scale-[0.99] font-[f2] transition-transform duration-75 cursor-pointer relative overflow-hidden`}
           
          >
           <AnimatePresence mode="wait">
              {buttonState === "idle" && (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration:0.1,ease:"easeInOut" }}
                >
                  Verify Account
                </motion.span>
              )}

              {buttonState === "loading" && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0.5,y:30 }}
                  animate={{ opacity: 1, scale: 1 ,y:0}}
                  exit={{ opacity: 0, scale: 0.,y:-30 }}
                   transition={{ duration:0.1,ease:"easeInOut" }}
                  className="flex items-center justify-center"
                >
                  <Loader2 className="animate-spin" size={20} />
                </motion.div>
              )}

              {buttonState === "verified" && (
                <motion.div
                  key="verified"
                  className="flex items-center justify-center gap-2"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  >
                    <Check size={20} strokeWidth={3} />
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    Verified
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

        

         <button className="mt-6 font-[para] w-full text-sm font-medium text-gray-900 hover:text-gray-800 transition-colors">
            Didn't receive code? <span className="text-indigo-600 hover:underline">Resend</span>
          </button>
        </div>
      </div>

      {/* --- RIGHT PANEL --- */}
      <div className="relative flex w-1/2 flex-col justify-center px-20 overflow-hidden bg-slate-900">
      <div className="absolute inset-0 h-full w-full"><img className="h-full w-full" src="./bg.png"></img></div>
        {/* <div className="absolute top-0 left-0 w-full h-full z-0">
          <iframe
            src="https://my.spline.design/glasswave-6HLEnvJfCRsq1aKT2xqlgme7"
            frameBorder="0"
            width="100%"
            height="100%"
          ></iframe>
        </div> */}

        <SmoothMarquee />

        <div className="absolute bottom-10 left-20 right-20 z-10">
          <blockquote className="max-w-lg">
            <p className="mb-6 font-[para] text-sm leading-snug text-gray-200 font-semibold">
              "Sourcify gave us visibility we didn't know was possible. Within
              days, we identified high-intent brands."
            </p>
            <footer>
              <div className="text-sm font-[f2] font-bold text-white">
                Amelia Grant
              </div>
              <div className="text-xs font-[para] text-gray-500">
                Head of Marketing @Digitas
              </div>
            </footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default OTP;