import test from "node:test";
import assert from "node:assert/strict";
import {
  aggregateCsv, attendanceRate, attendanceRows, comparison, days, difference, fisher, groups, labels,
  links, matched, mean, pct, pValue, ratings, registrations, scenario, score, segments, sum,
} from "../src/lib/research.ts";

test("Official roll and linked partitions have different denominators",()=>{
  assert.equal(attendanceRows,93);
  assert.equal(attendanceRate,"72,0%");
  assert.equal(registrations,93);
  assert.equal(matched,86);
  for(const key of Object.keys(groups)){
    const rows=segments(key);
    const expected=["cat","day"].includes(key)?[61,25,7]:[46,18,2];
    assert.deepEqual([0,1,2].map(i=>sum(rows.map(r=>r.counts[i]))),expected,key);
  }
  assert.deepEqual(days.map(d=>d.cumulative),[20,25,27,37,46,62,71,93]);
  assert.equal(segments("camp").find(r=>r.name==="Kramat").rate,"72,0%");
  assert.equal(segments("camp").find(r=>r.name==="Cengkareng").rate,"—");
});

test("Feedback partitions, Likert totals and ranking across all three scopes",()=>{
  assert.deepEqual(Object.values(links),[53,5,3,3]);
  assert.equal(sum(Object.values(links)),64);
  assert.equal(pct(53,67),"79,1%");
  for(const [scope,n] of Object.entries({raw:64,noTest:63,verified:53})){
    const table=ratings[scope];
    assert.equal(table.length,labels.length);
    table.forEach((row,i)=>{
      assert.equal(sum(row),n);
      assert.deepEqual(ratings.raw[i].map((v,j)=>v-ratings.noTest[i][j]),[0,0,0,0,1]);
      assert.ok(ratings.verified[i].every((v,j)=>v<=ratings.noTest[i][j]));
    });
    const scores=table.map(mean);
    assert.equal(scores.indexOf(Math.max(...scores)),1);
    assert.equal(scores.indexOf(Math.min(...scores)),8);
  }
  assert.deepEqual(ratings.verified.map(score),["4,45","4,66","4,58","4,43","4,32","4,40","4,49","4,58","4,26","4,36"]);
});

test("Exploratory comparison excludes incoming students and unresolved matches",()=>{
  assert.deepEqual(comparison.map(r=>[r.present,r.absent]),[[36,11],[9,6]]);
  assert.ok(Math.abs(difference-16.59574468)<1e-7);
  assert.ok(Math.abs(pValue-0.31806301229380635)<1e-12);
  assert.ok(Math.abs(fisher(1,9,11,3)-0.00275945618522)<1e-12);
});

test("KPI rounds up to the smallest possible headcount",()=>{
  assert.deepEqual(scenario(85),{needed:80,extra:13,actual:"86,0%"});
  for(let t=73;t<=100;t++){
    const {needed}=scenario(t);
    assert.ok(needed/93>=t/100 && (needed-1)/93<t/100);
  }
});

test("CSV separates official attendance, segments and rating scopes",()=>{
  const csv=aggregateCsv();
  assert.doesNotMatch(csv,/@|https?:|[0-9]{7,}/);
  assert.match(csv,/"Presensi","Daftar resmi","93","67","26"/);
  assert.equal(csv.match(/"Feedback:/g).length,30);
  assert.ok(csv.split("\r\n").every(row=>row.split('","').length===11));
});
