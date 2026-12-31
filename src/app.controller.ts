import { Body, Controller, Delete, Get, Headers, HttpException, Param, Patch, Post } from '@nestjs/common';
import { store } from './store';
function auth(h?:string){ const id=store.userFor(h?.replace(/^Bearer\s+/i,'')); if(!id) throw new HttpException('unauthorized',401); return id; }
function creds(b:any){ const email=String(b?.email||'').trim().toLowerCase(); const password=String(b?.password||'');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||password.length<8) throw new HttpException('valid email and 8+ character password required',400);
  return {email,password}; }
@Controller()
export class AppController {
  @Get('health') health(){ return {ok:true}; }
  @Post('auth/register') register(@Body() b:any){ const {email,password}=creds(b); const token=store.register(email,password);
    if(!token) throw new HttpException('email already registered',409); return {token}; }
  @Post('auth/login') login(@Body() b:any){ const {email,password}=creds(b); const token=store.login(email,password);
    if(!token) throw new HttpException('invalid credentials',401); return {token}; }
  @Get('tasks') list(@Headers('authorization') h?:string){ return store.list(auth(h)); }
  @Post('tasks') create(@Headers('authorization') h:string|undefined,@Body() b:any){ const title=String(b?.title||'').trim();
    if(!title) throw new HttpException('title required',400); return store.create(auth(h),title); }
  @Patch('tasks/:id') update(@Headers('authorization') h:string|undefined,@Param('id') id:string,@Body() b:any){
    const t=store.update(auth(h),id,b||{}); if(!t) throw new HttpException('not found',404); return t; }
  @Delete('tasks/:id') remove(@Headers('authorization') h:string|undefined,@Param('id') id:string){
    if(!store.remove(auth(h),id)) throw new HttpException('not found',404); return {deleted:true}; }
}
