interface EnergyPoint {
  time: string;
  totalEnergy: number;
}

const getTotalEnergy = (data: EnergyPoint[]): number => {
  return Number(
    data.reduce((sum, item) => sum + item.totalEnergy, 0).toFixed(4)
  );
};

export default getTotalEnergy;
