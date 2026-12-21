import {test} from "node:test";
import assert from "node:assert/strict";
import {loadCatalog} from "../server/firebase-backend.js";

test("flat catalog resolves legacy booking identifiers without nested reads", async () => {
  const original = globalThis.fetch;
  const urls = [];
  globalThis.fetch = async url => {
    urls.push(url);
    return {ok:true,status:200,json:async()=>({fields:{name:{stringValue:"Test"}}})};
  };
  try {
    const result=await loadCatalog({hospitalId:"hospital-a",departmentId:"department-a",doctorId:"doctor-a"});
    assert.equal(result.departmentId,"department-a");
    assert.equal(result.doctorId,"doctor-a");
    assert.equal(urls.length,3);
    assert.ok(urls.some(url=>/\/documents\/departments\/[a-f0-9]{64}$/.test(url)));
    assert.ok(urls.some(url=>/\/documents\/doctors\/[a-f0-9]{64}$/.test(url)));
  } finally { globalThis.fetch=original; }
});
test("missing flat records fall back to the original catalog path",async()=>{
  const original=globalThis.fetch;
  const urls=[];
  globalThis.fetch=async url=>{
    urls.push(url);
    if(/\/documents\/(departments|doctors)\//.test(url))return{ok:false,status:404};
    return{ok:true,status:200,json:async()=>({fields:{name:{stringValue:"Legacy"}}})};
  };
  try{
    const result=await loadCatalog({hospitalId:"h",departmentId:"d",doctorId:"p"});
    assert.equal(result.doctor.name,"Legacy");
    assert.equal(urls.length,5);
    assert.ok(urls.some(url=>url.endsWith("/hospitals/h/departments/d/doctors/p")));
  }finally{globalThis.fetch=original;}
});
test("a flat service error is surfaced rather than replaced with stale data",async()=>{
  const original=globalThis.fetch;
  globalThis.fetch=async()=>({ok:false,status:503});
  try{await assert.rejects(loadCatalog({hospitalId:"h",departmentId:"d",doctorId:"p"}),error=>error.status===503);}
  finally{globalThis.fetch=original;}
});
