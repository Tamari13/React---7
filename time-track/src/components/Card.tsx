import React from "react";
import { BsThreeDots } from "react-icons/bs";
import type { ActivityData } from "../types/types";

type Props = {
  activity: ActivityData;
  timeframe: "Daily" | "Weekly" | "Monthly";
}

const Card = ({ activity, timeframe }: Props) => {
  const { title, color, icon, timeframes } = activity;
  const { current, previous } = timeframes[timeframe];

  const prevLabel =
    timeframe === "Daily" ? "Yesterday" :
    timeframe === "Weekly" ? "Last Week" :
    "Last Month";

  return (
    <div className={`${color} pt-12 rounded-xl overflow-hidden relative`}>
      <img className="h-[70px] w-auto absolute top-0 right-4 opacity-40" src={icon} alt={title} />

      <div className="flex flex-col bg-[#1C204B] rounded-t-xl p-6 gap-7 relative z-10  hover:bg-[#33397A] cursor-pointer">
        <div className="flex justify-between">
          <p>{title}</p>
          <BsThreeDots className="text-2xl" />
        </div>

        <div >
          <h2 className="text-5xl font-thin">{current}hrs</h2>
          <p className="text-[#BBC0FF] text-sm">
            {prevLabel} - {previous}hrs
          </p>
        </div>
      </div>
    </div>
  );
};

export default Card;
