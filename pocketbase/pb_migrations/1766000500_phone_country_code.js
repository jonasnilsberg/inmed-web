/// <reference path="../pb_data/types.d.ts" />
// Phones now stored with country code ("4791234567"). Existing 8-digit numbers are Norwegian.
migrate(
  (app) => {
    app.db().newQuery("UPDATE customers SET phone = '47' || phone WHERE length(phone) = 8 AND phone NOT GLOB '*[^0-9]*'").execute();
  },
  (app) => {
    app.db().newQuery("UPDATE customers SET phone = substr(phone, 3) WHERE length(phone) = 10 AND phone GLOB '47[0-9]*'").execute();
  },
);
