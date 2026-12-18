/// <reference path="../pb_data/types.d.ts" />
// Request/app logs (IP addresses, SMS log lines with phone numbers) kept max 7 days — stated in /personvern.
migrate(
  (app) => {
    const settings = app.settings();
    settings.logs.maxDays = 7;
    app.save(settings);
  },
  (app) => {
    const settings = app.settings();
    settings.logs.maxDays = 5;
    app.save(settings);
  },
);
