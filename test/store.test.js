const test=require('node:test'); const assert=require('node:assert');
const {Store}=require('../dist/store.js');
test('register, login, task ownership',()=>{
 const s=new Store(); const token=s.register('a@example.com','password123'); assert.ok(token);
 assert.equal(s.register('a@example.com','password123'),null);
 assert.equal(s.login('a@example.com','wrong-password'),null);
 const uid=s.userFor(token); const t=s.create(uid,'Ship it');
 assert.equal(s.list(uid).length,1); assert.equal(s.list('other').length,0);
 assert.equal(s.update(uid,t.id,{done:true}).done,true);
 assert.equal(s.remove('other',t.id),false); assert.equal(s.remove(uid,t.id),true);
});
