import React from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useAnimationFrame,
} from "framer-motion";

const COLORS = [
  "bg-red-500/20",
  "bg-blue-500/20",
  "bg-green-500/20",
  "bg-purple-500/20",
  "bg-orange-500/20",
  "bg-pink-500/20",
  "bg-teal-500/20",
];

const RAW_LEADS = [
  { id: 1, initial: "M", email: "maxmanroe@crocs.com" },
  { id: 2, initial: "O", email: "oliverbrown@gap.com" },
  { id: 3, initial: "J", email: "johnworks@sephora.com" },
  { id: 4, initial: "R", email: "ryanoffice@calvinklein.com" },
  { id: 5, initial: "S", email: "sydneymain@gap.com" },
];

const ITEM_HEIGHT = 60;
const GAP = 12; 
const SPEED = 50; 
const CONTAINER_HEIGHT = 350;


const leads = [...RAW_LEADS, ...RAW_LEADS, ...RAW_LEADS];

export default function SmoothMarquee() {
  return (
    <div
      className="relative w-full max-w-[400px] mask-y-from-50% mx-auto overflow-hidden  rounded-xl "
      style={{ height: CONTAINER_HEIGHT }}
    >
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
        }}
      />
      {leads.map((lead, index) => (
        <MarqueeItem key={`${lead.id}-${index}`} lead={lead} index={index} />
      ))}
    </div>
  );
}

function MarqueeItem({ lead, index }) {
  const initialY = index * (ITEM_HEIGHT + GAP);
  const baseY = useMotionValue(initialY);

  useAnimationFrame((_, delta) => {
    const moveBy = (SPEED * delta) / 1000;
    let next = baseY.get() - moveBy;
    const totalHeight = leads.length * (ITEM_HEIGHT + GAP);


    if (next < -ITEM_HEIGHT) {
      next += totalHeight;
    }

    baseY.set(next);
  });

  const center = CONTAINER_HEIGHT / 2;

 
  const distance = useTransform(baseY, (y) =>
    Math.abs(y + ITEM_HEIGHT / 2 - center),
  );

  
  const scale = useTransform(distance, [0, center], [1, 0.65]);
  const opacity = useTransform(distance, [0, center], [1, 0.01]);

 
  const bgColor = COLORS[(lead.id - 1) % COLORS.length];

  return (
    <motion.div
      style={{
        y: baseY,
        scale,
        opacity,
      }}
      className="absolute left-0 right-0 mx-auto w-[95%] h-[55px]
        flex items-center justify-between rounded-xl
        border border-white/5 bg-[#212931] p-2 backdrop-blur-3xl cursor-pointer "
    >
      <div className="flex items-center gap-4">
        <div
          className={`h-10 w-10 font-[f2] flex items-center justify-center rounded-[8px] ${bgColor} text-sm font-bold text-white shadow-lg`}
        >
          {lead.initial}
        </div>
        <div className="flex flex-col">
          <span className="text-sm  font-[f3] font-medium text-gray-200">
            {lead.email}
          </span>
        </div>
      </div>
      <span className="text-[10px] font-[f2] font-semibold uppercase tracking-wider text-white/30 bg-white/5 px-2 py-1 rounded">
        Lead
      </span>
    </motion.div>
  );
}
