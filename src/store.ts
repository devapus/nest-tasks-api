import { randomUUID, scryptSync, randomBytes, timingSafeEqual } from 'crypto';
export interface User { id:string; email:string; salt:string; hash:string }
export interface Task { id:string; userId:string; title:string; done:boolean; createdAt:string }
export class Store {
  users=new Map<string,User>(); tokens=new Map<string,string>(); tasks=new Map<string,Task>();
  register(email:string,password:string){ if(this.users.has(email)) return null;
    const salt=randomBytes(16).toString('hex');
    const user:User={id:randomUUID(),email,salt,hash:scryptSync(password,salt,64).toString('hex')};
    this.users.set(email,user); return this.issue(user.id); }
  login(email:string,password:string){ const u=this.users.get(email); if(!u) return null;
    const h=scryptSync(password,u.salt,64); const ok=timingSafeEqual(h,Buffer.from(u.hash,'hex'));
    return ok?this.issue(u.id):null; }
  issue(userId:string){ const t=randomUUID(); this.tokens.set(t,userId); return t; }
  userFor(token?:string){ return token?this.tokens.get(token):undefined; }
  list(userId:string){ return [...this.tasks.values()].filter(t=>t.userId===userId); }
  create(userId:string,title:string){ const t:Task={id:randomUUID(),userId,title,done:false,createdAt:new Date().toISOString()}; this.tasks.set(t.id,t); return t; }
  update(userId:string,id:string,patch:Partial<Task>){ const t=this.tasks.get(id); if(!t||t.userId!==userId) return null;
    if(typeof patch.title==='string'&&patch.title.trim()) t.title=patch.title.trim();
    if(typeof patch.done==='boolean') t.done=patch.done; return t; }
  remove(userId:string,id:string){ const t=this.tasks.get(id); if(!t||t.userId!==userId) return false; return this.tasks.delete(id); }
}
export const store=new Store();
