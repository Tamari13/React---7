
export type Timeframe = {
  current: number;
  previous: number;
};

export type ActivityData = {
  title: string;
  color: string;
  icon: string;
  timeframes: {
    Daily: Timeframe;
    Weekly: Timeframe;
    Monthly: Timeframe;
  };
};