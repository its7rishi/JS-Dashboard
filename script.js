// Sample data generation
function generateData() {
  const regions = ["North", "South", "East", "West"]
  const products = ["Product A", "Product B", "Product C", "Product D"]
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]

  const data = []
  months.forEach((month) => {
    regions.forEach((region) => {
      products.forEach((product) => {
        data.push({
          month: month,
          region: region,
          product: product,
          sales: Math.floor(Math.random() * 5000) + 1000,
          orders: Math.floor(Math.random() * 50) + 10,
        })
      })
    })
  })
  return data
}

let rawData = generateData()

// Filter data based on selections
function filterData() {
  const region = document.getElementById("regionSelect").value
  const product = document.getElementById("productSelect").value

  return rawData.filter((item) => {
    const regionMatch = region === "all" || item.region === region
    const productMatch = product === "all" || item.product === product
    return regionMatch && productMatch
  })
}

// Update statistics
function updateStats(data) {
  const totalSales = data.reduce((sum, item) => sum + item.sales, 0)
  const avgSales = totalSales / data.length
  const totalOrders = data.reduce((sum, item) => sum + item.orders, 0)

  // Find top region
  const regionSales = {}
  data.forEach((item) => {
    regionSales[item.region] = (regionSales[item.region] || 0) + item.sales
  })
  const topRegion = Object.keys(regionSales).reduce(
    (a, b) => (regionSales[a] > regionSales[b] ? a : b),
    "-"
  )

  document.getElementById("totalSales").textContent =
    "$" + totalSales.toLocaleString()
  document.getElementById("avgSales").textContent =
    "$" + Math.round(avgSales).toLocaleString()
  document.getElementById("totalOrders").textContent =
    totalOrders.toLocaleString()
  document.getElementById("topRegion").textContent = topRegion
}

// Create line chart - Sales over time
function createLineChart(data) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
  const salesByMonth = {}

  months.forEach((month) => {
    salesByMonth[month] = data
      .filter((item) => item.month === month)
      .reduce((sum, item) => sum + item.sales, 0)
  })

  const trace = {
    x: months,
    y: Object.values(salesByMonth),
    type: "scatter",
    mode: "lines+markers",
    marker: { color: "#667eea", size: 10 },
    line: { color: "#667eea", width: 3 },
  }

  const layout = {
    xaxis: { title: "Month" },
    yaxis: { title: "Sales ($)" },
    margin: { t: 20 },
  }

  Plotly.newPlot("lineChart", [trace], layout, { responsive: true })
}

// Create bar chart  - Sales by Region
function createBarChart(data) {
  const regions = ["North", "South", "East", "West"]
  const salesByRegion = {}

  regions.forEach((region) => {
    salesByRegion[region] = data
      .filter((item) => item.region === region)
      .reduce((sum, item) => sum + item.sales, 0)
  })

  const trace = {
    x: regions,
    y: Object.values(salesByRegion),
    type: "bar",
    marker: {
      color: ["#667eea", "#764ba2", "#f093fb", "#4facfe"],
    },
  }

  const layout = {
    xaxis: { title: "Region" },
    yaxis: { title: "Sales ($)" },
    margin: { t: 20 },
  }

  Plotly.newPlot("barChart", [trace], layout, { responsive: true })
}

// Create Pie Chart - Product distribution
function createPieChart(data) {
  const products = ["Product A", "Product B", "Product C", "Product D"]
  const salesByProduct = {}

  products.forEach((product) => {
    salesByProduct[product] = data
      .filter((item) => item.product === product)
      .reduce((sum, item) => sum + item.sales, 0)
  })

  const trace = {
    labels: products,
    values: Object.values(salesByProduct),
    type: "pie",
    marker: {
      colors: ["#667eea", "#764ba2", "#f093fb", "#4facfe"],
    },
  }

  const layout = {
    margin: { t: 20 },
  }

  Plotly.newPlot("pieChart", [trace], layout, { responsive: true })
}

// Create scatter chart - Sales vs Orders
function createScatterChart(data) {
  const trace = {
    x: data.map((item) => item.orders),
    y: data.map((item) => item.sales),
    mode: "markers",
    type: "scatter",
    marker: {
      size: 8,
      color: data.map((item) => item.sales),
      colorscale: "Viridis",
      showscale: true,
    },
    text: data.map((item) => `${item.region} - ${item.product}`),
  }

  const layout = {
    xaxis: { title: "Number of orders" },
    yaxis: { title: "Sales ($)" },
    margin: { t: 20 },
  }

  Plotly.newPlot("scatterChart", [trace], layout, { responsive: true })
}

// Update all visualizations
function updateDashboard() {
  const filteredData = filterData()
  updateStats(filteredData)
  createLineChart(filteredData)
  createBarChart(filteredData)
  createPieChart(filteredData)
  createScatterChart(filteredData)
}

// Refresh Data
function refreshData() {
  rawData = generateData()
  updateDashboard()
}

// Event Listeners
document
  .getElementById("regionSelect")
  .addEventListener("change", updateDashboard)

document
  .getElementById("productSelect")
  .addEventListener("change", updateDashboard)

// Initial Load
updateDashboard()
