// insights.ts
export interface Insight {
  id: number;
  template: string;
}

export const insights: Insight[] = [
  { id: 1, template: "Yesterday you consumed {yesterday_power_consumption} kWh, compared to {day_before_yesterday_power_consumption} kWh the previous day — a difference of {difference} kWh." },
  { id: 2, template: "Great job! You saved {saved_power} kWh yesterday — preventing {saved_carbon_footprint} kg CO₂ emissions." },
  { id: 3, template: "Your usage increased by {extra_power_consumption} kWh, adding {extra_carbon_footprint} kg CO₂ to the environment." },
  { id: 4, template: "Your savings of {saved_power} kWh is equivalent to planting {tree_equivalent_for_saved_power} trees annually." },
  { id: 5, template: "The energy you saved could power {number_of_led_equivalent_for_saved_power} LED bulbs for an hour." },
  { id: 6, template: "Turning off your AC for just one hour daily could save energy equivalent to planting {tree_equivalent_to_ac} trees per year." },
  { id: 7, template: "Reducing just 2% of yesterday’s usage ({yesterday_power_consumption} kWh) lets you charge your mobile for {mobile_charging_equivalent} days." },
  { id: 8, template: "Your savings yesterday can power your Wi-Fi router for {router_charging_equivalent} days." },
  { id: 9, template: "Your average daily consumption is {daily_avg} kWh, projecting to {monthly_avg} kWh/month and {yearly_avg} kWh/year." },
  { id: 10, template: "Your highest yearly consumption was in {max_year} with {max_consumption} kWh, while the lowest was in {min_year}." },
  { id: 11, template: "The highest consumption month was {max_month}, while the lowest was {min_month}." },
  { id: 12, template: "Your average weekly consumption is {weekly_avg} kWh." },
  { id: 13, template: "Your daily peak usage occurs between {peak_start} and {peak_end}, averaging {peak_avg} kWh." },
  { id: 14, template: "Your lowest energy usage occurs between {low_start} and {low_end}, making it ideal for running heavy appliances." },
  { id: 15, template: "Weekend usage is {weekend_vs_weekday_diff_pct}% {higher_or_lower} than weekdays." },
  { id: 16, template: "Weekday usage rises from {morning_rise_hour}:00, peaks at {peak_start_hour}:00–{peak_end_hour}:00, and drops to {night_base_kw} kW at night." },
  { id: 17, template: "You consumed {on_peak_percentage}% of your power during on-peak hours compared to {off_peak_percentage}% off-peak." },
  { id: 18, template: "On-peak electricity costs {rate_ratio}× more than off-peak. Shifting loads could save you {estimated_saving_percent}%." },
  { id: 19, template: "You shifted {shifted_kwh} kWh from on-peak to off-peak this week — saving {weekly_saving} cents." },
  { id: 20, template: "By saving {saved_power} kWh, you avoided {saved_carbon_footprint} kg CO₂, powered {number_of_led_equivalent_for_saved_power} LEDs, and reduced environmental impact." },
];
