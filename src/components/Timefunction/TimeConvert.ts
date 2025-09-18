type TimeUnit = {
  unit: string;
  singular: string;
  value: number;
};

export function timeAgo(createdAt: string | Date): string {
  const now = new Date();
  const past = new Date(createdAt);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  const timeUnits: TimeUnit[] = [
    { unit: "seconds", singular: "second", value: 60 },
    { unit: "minutes", singular: "minute", value: 60 },
    { unit: "hours", singular: "hour", value: 24 },
    { unit: "days", singular: "day", value: 7 },
    { unit: "weeks", singular: "week", value: 4 },
    { unit: "months", singular: "month", value: 12 },
    { unit: "years", singular: "year", value: Infinity },
  ];

  let timeValue = diffInSeconds;
  let unit = timeUnits[0].unit;

  for (let { unit: plural, singular, value } of timeUnits) {
    const nextTimeValue = Math.floor(timeValue / value);
    if (nextTimeValue < 1) {
      unit = timeValue === 1 ? singular : plural;
      break;
    }
    timeValue = nextTimeValue;
    unit = nextTimeValue === 1 ? singular : plural;
  }

  return `${timeValue} ${unit} ago`;
}
