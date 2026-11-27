const { test } = require("node:test");
const assert = require("node:assert/strict");
const {message,validate} = require("../js/inquiry.js");
const now = Date.parse("2026-11-27T10:00:00+05:30");
const valid = {eventDate:"2026-11-29T12:00",servings:"12",flavor:"Chocolate",design:"Flowers & gold",budget:"2000"};
test("requires at least 24 hours and rejects incomplete inputs",()=>{
 assert.equal(Object.keys(validate({...valid,eventDate:new Date(now+25*3600000).toISOString()},now)).length,0);
 assert.ok(validate({...valid,eventDate:new Date(now+23*3600000).toISOString()},now).eventDate);
 assert.ok(validate({...valid,eventDate:"invalid"},now).eventDate);
 assert.ok(validate({...valid,servings:"-1",budget:""},now).servings);
 assert.ok(validate({...valid,budget:"-1"},now).budget);
 assert.ok(validate({...valid,flavor:" ",design:" "},now).design);
});
test("WhatsApp message preserves all inquiry fields through URL encoding",()=>{
 const text=message(valid); assert.equal(decodeURIComponent(encodeURIComponent(text)),text);
 for(const value of Object.values(valid)) assert.ok(text.includes(value));
 assert.ok(text.includes("pickup only")); assert.ok(text.includes("24 hours"));
});

