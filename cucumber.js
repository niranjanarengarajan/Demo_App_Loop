module.exports = {
  default: {
    require: [
      "./StepDefinitions/*.js",
      "./Hooks/*.js"
    ],
    format: [
      "progress",
      "json:reports/cucumber-report.json"
    ],
    publishQuiet: true
  }
};
