(function (root) {
 "use strict";
 function message(values) {
  return ["Hi BAKE BYTE! I’d like to discuss a custom homemade cake.", "", "Event date and pickup time: " + values.eventDate, "Servings: " + values.servings, "Flavor: " + values.flavor, "Design idea or reference: " + values.design, "Budget: ₹" + values.budget, "", "I understand that cakes require at least 24 hours’ notice and are pickup only.", "Please confirm availability and the price based on customization and quantity."].join("\n");
 }
 function validate(values, now) {
  const errors = {};
  const event = new Date(values.eventDate);
  if (!values.eventDate || !Number.isFinite(event.getTime()) || event.getTime() - now < 24 * 60 * 60 * 1000) errors.eventDate = "Choose a pickup date and time at least 24 hours from now.";
  if (!/^\d+$/.test(values.servings) || Number(values.servings) < 1) errors.servings = "Enter the number of servings you need.";
  if (!values.flavor.trim()) errors.flavor = "Tell us a flavor, or write ‘Please advise’.";
  if (!values.design.trim()) errors.design = "Describe your cake idea or paste a reference link.";
  if (!Number.isFinite(Number(values.budget)) || Number(values.budget) <= 0) errors.budget = "Enter your approximate budget in rupees.";
  return errors;
 }
 const api = { message, validate };
 if (typeof module !== "undefined" && module.exports) module.exports = api;
 else root.BakeInquiry = api;
})(typeof window !== "undefined" ? window : globalThis);

