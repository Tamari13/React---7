import React, { useState } from 'react';
import Card from "./card";
import Userimg from '../assets/jimimg.png';
import Workicon from '../assets/workicn.svg';
import Playicon from '../assets/playicn.svg';
import Studyicon from '../assets/studyicn.svg';
import Exerciseicon from '../assets/exerciseicn.svg';
import Socialicon from '../assets/socialicn.svg';
import Selfcareicon from '../assets/careicn.svg';
import type { ActivityData } from '../types/types';

const activities: ActivityData[] = [
    {
        title: "Work",
        color: "bg-[#FF8B64]",
        icon: Workicon,
        timeframes: {
            Daily: { current: 10, previous: 7 },
            Weekly: { current: 32, previous: 36 },
            Monthly: { current: 100, previous: 108 },
        }
    },

    {
        title: "Play",
        color: "bg-[#55C2E6]",
        icon: Playicon,
        timeframes: {
            Daily: { current: 2, previous: 2 },
            Weekly: { current: 10, previous: 8 },
            Monthly: { current: 34, previous: 29},
        }
    },

    {
        title: "Study",
        color: "bg-[#FF5E7D]",
        icon: Studyicon,
        timeframes: {
            Daily: { current: 2, previous: 4 }, 
            Weekly: { current: 4, previous: 7 },
            Monthly: { current: 15, previous: 20 },
        }
    },

    {
        title: "Exercise",
        color: "bg-[#4BCF83]",
        icon: Exerciseicon,
        timeframes: {
            Daily: { current: 0, previous: 1 },
            Weekly: { current: 4, previous: 5 },    
            Monthly: { current: 24, previous: 18 },
        }
    },

    {
        title: "Social",
        color: "bg-[#733FF3]",  
        icon: Socialicon,
        timeframes: {
            Daily: { current: 1, previous: 2 }, 
            Weekly: { current: 5, previous: 10 },
            Monthly: { current: 20, previous: 20 },
        }
    },

    {
        title: "Self Care",
        color: "bg-[#F1C65B]",  
        icon: Selfcareicon,
        timeframes: {
            Daily: { current: 0, previous: 1 },
            Weekly: { current: 2, previous: 2 },
            Monthly: { current: 7, previous: 11 },
        }
    },

];



const Task1 = () => {
  const [timeOption, setTimeOption] = useState<TimeframeOption>("Weekly");
  type TimeframeOption = keyof ActivityData["timeframes"];

  return (
    <div className="min-h-screen w-full bg-[#131a31] text-white flex flex-col items-center justify-center py-12 px-4Z">
      <div className="w-full max-w-[1100px] grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Jeremi */}
        <div className="bg-[#1C204B] row-span-2 rounded-xl overflow-hidden">
          <div className="bg-[#5747EA] px-6 pt-8 pb-15 rounded-xl flex flex-col gap-2 lg:flex-col">
            <div className="w-20 h-20 rounded-full ring-3">
              <img src={Userimg} alt="Jeremi img" className="w-full h-full rounded-full border-white" />
            </div>

            <div className="flex flex-col mt-9">
              <p className="text-[#BBC0FF] lg:text-base">Report for</p>
              <h2 className="text-3xl font-thin">Jeremy <br /> Robson</h2>
            </div>
          </div>

          <div className="flex lg:flex-col flex-row gap-2 px-6 pt-3 mt-2 justify-evenly">
            {["Daily", "Weekly", "Monthly"].map((item) => (
              <button
                key={item}
                onClick={() => setTimeOption(item as any)}
                className={`text-left cursor-pointer hover:text-white ${
                  timeOption === item ? "text-white" : "text-[#BBC0FF]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* 6-card */}
        {activities.map((activity) => (
          <Card key={activity.title} activity={activity} timeframe={timeOption} />
        ))}
      </div>
    </div>
  );
};

export default Task1;