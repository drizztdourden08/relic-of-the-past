/* @layer renderer-app @kind logic */
const asHour = (hour: number): string => `${Math.floor(hour)}:${String(Math.round((hour % 1) * 60)).padStart(2, '0')}`;

export { asHour };
