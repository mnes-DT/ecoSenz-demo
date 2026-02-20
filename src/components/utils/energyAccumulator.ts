// utils/energyAccumulator.ts

export interface DeviceEnergyData {
  timeStamp: string;
  activeEnergy: number;
}

export interface AccumulatedEnergy {
  time: string;
  totalEnergy: number;
}

export const accumulateRoomEnergy = (
  devicesData: Record<string, DeviceEnergyData[]>
): AccumulatedEnergy[] => {
  const energyMap: Record<string, number> = {};

  Object.values(devicesData).forEach((deviceArray) => {
    deviceArray.forEach(({ timeStamp, activeEnergy }) => {
      if (!energyMap[timeStamp]) {
        energyMap[timeStamp] = 0;
      }
      energyMap[timeStamp] += activeEnergy;
    });
  });

  return Object.keys(energyMap)
    .sort()
    .map((time) => ({
      time,
      totalEnergy: Number(energyMap[time].toFixed(4)),
    }));
};
