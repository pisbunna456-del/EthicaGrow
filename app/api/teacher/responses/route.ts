import { NextResponse } from 'next/server'; import { adminDb } from '@/lib/supabase';
function allowed(req:Request){const u=new URL(req.url);return u.searchParams.get('code')&&u.searchParams.get('code')===process.env.TEACHER_ACCESS_CODE;}
export async function GET(req:Request){if(!allowed(req))return NextResponse.json({error:'unauthorized'},{status:401});const db=adminDb();
 const {data:attempts,error}=await db.from('assessment_attempts').select('id,created_at,scenario_answer,student_id,students(student_id,name_km,name_en,grade,class_name)').order('created_at',{ascending:false});if(error)return NextResponse.json({error:error.message},{status:500});
 const ids=(attempts||[]).map((a:any)=>a.id);let responses:any[]=[];if(ids.length){const r=await db.from('assessment_responses').select('attempt_id,question_id,domain,score').in('attempt_id',ids);responses=r.data||[];}
 const items=(attempts||[]).map((a:any)=>{const rr=responses.filter(x=>x.attempt_id===a.id);const avg=rr.length?rr.reduce((sum,x)=>sum+Number(x.score),0)/rr.length:0;const byDomain=Object.fromEntries([...new Set(rr.map(x=>x.domain))].map(d=>{const z=rr.filter(x=>x.domain===d);return [d,z.reduce((s,x)=>s+Number(x.score),0)/z.length]}));return {...a,average:avg,byDomain,responses:rr};});
 return NextResponse.json({items});}
