import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classifySandboxStatus as status } from '../lib/sandbox-status.mjs';
const base={id:'session', status:'PAID',transaction_status:'SUCCESS',transaction_id:'transaction'};
const payment={id:'transaction',status:'SUCCESS',currency:'XOF',requested_amount:'500.00'};
test('seul un paiement confirmé et cohérent peut réussir',()=>{
 assert.equal(status(base,payment,500),'paid');
 assert.equal(status(base,{...payment,requested_amount:'1.00'},500),'unknown');
 assert.equal(status(base,{...payment,currency:'USD'},500),'unknown');
 assert.equal(status(base,{...payment,id:'other'},500),'unknown');
 assert.equal(status(base,null,500),'unknown');
 assert.equal(status({...base,status:'PENDING'},payment,500),'pending');
});
test('distingue attente, échec, annulation et expiration',()=>{
 assert.equal(status({status:'PENDING'},null,500),'pending');
 assert.equal(status({status:'PENDING',transaction_status:'FAILED'},null,500),'failed');
 assert.equal(status({...base,status:'PENDING'},{...payment,status:'FAILED'},500),'failed');
 assert.equal(status({status:'EXPIRED'},null,500),'expired');
 assert.equal(status({status:'CANCELLED'},null,500),'cancelled');
});
