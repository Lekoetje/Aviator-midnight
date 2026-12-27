import test from"node:test";import assert from"node:assert/strict";import{summarize,parseMultiplier,percentile,movingAverage,wilsonInterval}from"../analytics.js";
test("summary metrics",()=>{const s=summarize([{multiplier:1.5},{multiplier:2},{multiplier:4}]);assert.equal(s.count,3);assert.equal(s.average,2.5);assert.equal(s.median,2);assert.equal(s.highest,4);assert.equal(s.hit2,2);assert.equal(s.longestBelow2,1);assert.ok(s.hit2Interval.low<s.hit2Interval.high);});
test("empty summary",()=>{assert.equal(summarize([]).count,0);assert.equal(summarize([]).average,null);});
test("multiplier validation",()=>{assert.equal(parseMultiplier("2,45x"),2.45);assert.equal(parseMultiplier("1"),1);assert.equal(parseMultiplier("0.9"),null);assert.equal(parseMultiplier("abc"),null);});
test("percentile interpolation",()=>assert.equal(percentile([1,2,3,4],.5),2.5));
test("moving average",()=>{const x=movingAverage([{timestamp:"a",multiplier:1},{timestamp:"b",multiplier:3}],2);assert.equal(x[1].average,2);});
test("Wilson interval is bounded",()=>{const x=wilsonInterval(5,10);assert.ok(x.low>0&&x.high<100);});
