'use strict';
// Offline DOM and API fixtures. No real credentials, payment provider, or transactions.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(require.resolve('../admin.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
class Element{
 constructor(){this.children=[];this.value='';this.textContent='';this.disabled=false;this.hidden=false;}
 replaceChildren(){this.children=[];}append(x){this.children.push(x);}reset(){this.value='';}
}
const nodes=new Map();const get=id=>{if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id)};
const calls=[],fixtureToken='fixture-admin-token-only';let failB=false,delayA=null;
const mockFetch=async(url,opts)=>{
 const path=url.split('/').pop();calls.push([path,opts.method]);
 if(opts.headers.Authorization!=='Bearer '+fixtureToken)return{ok:false,status:401};
 let data;
 if(path==='dashboard')data={students:[]};
 else if(path==='payments')data={payments:[
 {order_id:'order_fixtureA',product_id:'course-baott',kind:'student',amount:39900,mode:'live',recorded:'Order only'},
 {order_id:'order_fixtureB',product_id:'mock-aiims',kind:'guest',amount:9900,mode:'live',recorded:'Order only'}]};
 else if(path==='payment-status'){
  const {orderId}=JSON.parse(opts.body);
  if(orderId==='order_fixtureA'&&delayA)await delayA;
  if(orderId==='order_fixtureB'&&failB)return{ok:false,status:503};
  const captured=orderId==='order_fixtureA';
  data={orderId,status:captured?'Captured · not refunded':'Authorized · not captured',captured,checkedAt:'2026-12-30T15:00:00Z'};
 }else throw Error('Unexpected endpoint '+path);
 return{ok:true,json:async()=>data};
};
vm.runInNewContext(source,{document:{getElementById:get,createElement:()=>new Element()},fetch:mockFetch,confirm:()=>true,console});
const signIn=async()=>{get('adminToken').value=fixtureToken;await get('loginForm').onsubmit({preventDefault(){}});assert.equal(get('status').textContent,'Signed in');assert.equal(get('adminToken').value,'');};
(async()=>{
 await signIn();await get('loadPayments').onclick();assert.equal(get('paymentRows').children.length,2);
 assert(get('paymentStatus').textContent.includes('No provider status'));
 await get('verifyAll').onclick();
 assert(get('paymentStatus').textContent.includes('1 captured'));
 assert(get('paymentRows').children[0].children[3].textContent.startsWith('Captured'));
 assert(get('paymentRows').children[1].children[3].textContent.startsWith('Authorized'));
 assert.deepEqual(calls,[['dashboard','GET'],['payments','GET'],['payment-status','POST'],['payment-status','POST']]);
 failB=true;await get('verifyAll').onclick();assert(get('paymentStatus').textContent.includes('1 unable to verify'));
 let release;delayA=new Promise(resolve=>{release=resolve});
 const pending=get('verifyAll').onclick();get('logout').onclick();release();await pending;
 assert.equal(get('paymentRows').children.length,0);assert.equal(get('verifyAll').disabled,true);assert.equal(get('paymentTable').hidden,true);
 assert.equal(get('paymentStatus').textContent,'Load the existing orders to begin.');
 assert(calls.every(([path])=>['dashboard','payments','payment-status'].includes(path)));
 console.log('PASS: admin order list, read-only provider status, distinct capture/authorization/failure, logout and late-response isolation; zero real charges.');
})().catch(e=>{console.error(e);process.exitCode=1});
