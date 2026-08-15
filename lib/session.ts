import crypto from 'crypto';
import { cookies } from 'next/headers';
const COOKIE = 'ethicagrow_student';
function secret(){ const s=process.env.SESSION_SECRET; if(!s) throw new Error('Missing SESSION_SECRET'); return s; }
function sign(payload:string){ return crypto.createHmac('sha256', secret()).update(payload).digest('base64url'); }
export async function setStudentSession(studentDbId:string){
  const payload = Buffer.from(JSON.stringify({sid:studentDbId, exp:Date.now()+1000*60*60*12})).toString('base64url');
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, { httpOnly:true, sameSite:'lax', secure:process.env.NODE_ENV==='production', path:'/', maxAge:60*60*12 });
}
export async function clearStudentSession(){ (await cookies()).set(COOKIE,'',{httpOnly:true,path:'/',maxAge:0}); }
export async function getStudentSession(){
  const token=(await cookies()).get(COOKIE)?.value; if(!token) return null;
  const [payload,sig]=token.split('.'); if(!payload||!sig) return null;
  const expected=sign(payload); const a=Buffer.from(sig), b=Buffer.from(expected); if(a.length!==b.length || !crypto.timingSafeEqual(a,b)) return null;
  try { const data=JSON.parse(Buffer.from(payload,'base64url').toString()); if(data.exp<Date.now()) return null; return data as {sid:string,exp:number}; } catch { return null; }
}
export function hashPin(pin:string){ return crypto.createHash('sha256').update(pin).digest('hex'); }
