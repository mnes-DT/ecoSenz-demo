export const energyTipTemplates = {
comparison: [
"Yesterday your energy use was {yesterday_power_consumption} kWh, compared to {day_before_yesterday_power_consumption} kWh the previous day — an increase of {extra_power_consumption} kWh, resulting in {extra_carbon_footprint} kg of additional CO₂ emissions.",
"Compared to the previous day, you reduced consumption by {saved_power} kWh — a meaningful efficiency improvement.",
"Your daily usage trend shows stable consumption — consistency is key to long-term efficiency.",
],
savings: [
"You saved {saved_power} kWh yesterday — preventing {saved_carbon_footprint} kg of CO₂ emissions.",
"Your savings equal planting {tree_equivalent_for_saved_power} trees annually.",
"Each kWh saved is a silent climate victory — great progress!",
"Saving {saved_power} kWh powers {number_of_led_equivalent_for_saved_power} LED bulbs efficiently.",
],
applianceEquivalents: [
"Turning off the AC for one hour daily equals planting {tree_equivalent_to_ac} trees annually.",
"That same action can power {led_equivalent_to_ac} LED bulbs per hour.",
"You saved enough energy to power your Wi-Fi router for {router_charging_equivalent_to_power_savings} days.",
"A 2% reduction could charge your mobile for {mobile_charging_equivalent_to_power_savings_by_two_percent} days.",
],
peakAnalysis: [
"Peak consumption occurs between {peak_start} and {peak_end}, averaging {peak_avg} kWh.",
"Lowest usage is between {low_start} and {low_end}, averaging {low_avg} kWh.",
"Weekday peak demand typically occurs from {weekday_peak_start}:00 to {weekday_peak_end}:00.",
"Weekend peak demand usually falls between {weekend_peak_start}:00 and {weekend_peak_end}:00.",
],
peakBehavior: [
"You consume {on_peak_percentage}% of your energy during on-peak hours.",
"On-peak average usage: {on_peak_avg_kw} kW vs off-peak {off_peak_avg_kw} kW.",
"Shifting heavy loads to off-peak hours could significantly reduce your bill.",
"Your on-peak usage trend is increasing by {percent_increase}% — consider optimizing load timing.",
"Great job — on-peak usage decreased by {percent_decrease}%!",
],
costSavings: [
"On-peak electricity costs {avg_on_peak_rate} cents/unit — nearly {rate_ratio}x more than off-peak.",
"You could save up to {estimated_saving_percent}% by shifting appliance usage.",
"This week’s peak shift saved you {weekly_saving} cents.",
"Maintaining this pattern could save {monthly_saving} cents monthly.",
],
weeklyMonthly: [
"Average daily consumption: {daily_avg} kWh.",
"Projected monthly usage: {monthly_avg} kWh.",
"Projected yearly usage: {yearly_avg} kWh.",
"Highest weekly usage occurred between {start_max_week} and {end_max_week}.",
"Lowest weekly usage occurred between {start_min_week} and {end_min_week}.",
],
yearly: [
"Highest yearly consumption was in {max_year} at {max_consumption} kWh.",
"Lowest yearly consumption was in {min_year} at {min_consumption} kWh.",
],
smartSuggestions: [
"Pre-cool rooms before peak hours to reduce on-peak load.",
"Delay heavy appliances like washing machines to off-peak periods.",
"Small daily reductions compound into major annual savings.",
"Weekend consumption is {weekend_vs_weekday_diff_pct}% {higher_or_lower} than weekdays.",
]


}