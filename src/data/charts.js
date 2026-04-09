export const budgetData = {
  title: "Union Budget Allocation (₹ Lakh Crore)",
  labels: ["Defence", "Transport", "Rural Dev", "Education", "Health"],
  datasets: [{
    label: "2024-25 Budget",
    data: [6.2, 5.4, 2.65, 1.25, 0.90],
    backgroundColor: "rgba(59, 130, 246, 0.6)",
    borderColor: "rgb(59, 130, 246)"
  }]
};

export const populationData = {
  title: "Decadal Population Growth Rate (%)",
  labels: ["1951-61", "1961-71", "1971-81", "1981-91", "1991-01", "2001-11"],
  datasets: [{
    label: "Growth Rate",
    data: [21.5, 24.8, 24.6, 23.8, 21.5, 17.7],
    backgroundColor: "rgba(249, 115, 22, 0.6)",
    borderColor: "rgb(249, 115, 22)"
  }]
};

export const gdpGrowthData = {
  title: "India GDP Growth Rate (%)",
  labels: ["2018-19", "2019-20", "2020-21", "2021-22", "2022-23", "2023-24"],
  datasets: [{
    label: "GDP Growth",
    data: [6.5, 3.9, -5.8, 9.1, 7.2, 7.6],
    backgroundColor: "rgba(34, 197, 94, 0.6)",
    borderColor: "rgb(34, 197, 94)",
    type: 'line'
  }]
};

export const literacyData = {
  title: "Literacy Rate Trend (%)",
  labels: ["1951", "1961", "1971", "1981", "1991", "2001", "2011"],
  datasets: [{
    label: "Total Literacy",
    data: [18.33, 28.3, 34.45, 43.57, 52.21, 64.83, 74.04],
    backgroundColor: "rgba(168, 85, 247, 0.6)",
    borderColor: "rgb(168, 85, 247)",
    type: 'line'
  }]
};
