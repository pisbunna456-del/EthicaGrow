import { NextResponse } from 'next/server';
import { getStudentSession } from '@/lib/session'; import { adminDb } from '@/lib/supabase'; import { questions,scenario } from '@/lib/questions';
export async function GET(){const s=await getStudentSession();if(!s)return NextResponse.json({error:'unauthorized'},{status:401});return NextResponse.json({questions,scenario});}
export async function POST(req:Request){
 const s=await getStudentSession();if(!s)return NextResponse.json({error:'unauthorized'},{status:401});
 const body=await req.json(); const answers=body.answers||{}; const scenarioAnswer=String(body.scenarioAnswer||'').trim();
 if(Object.keys(answers).length!==questions.length||!scenarioAnswer)return NextResponse.json({error:'incomplete'},{status:400});
 for(const q of questions){const v=Number(answers[q.id]);if(!Number.isInteger(v)||v<1||v>5)return NextResponse.json({error:'invalid-score'},{status:400});}
 const db=adminDb();
 const {data:attempt,error}=await db.from('assessment_attempts').insert({student_id:s.sid,assessment_key:'SELF_CORE_V1',scenario_id:scenario.id,scenario_answer:scenarioAnswer,status:'submitted'}).select('id').single();
 if(error||!attempt)return NextResponse.json({error:error?.message||'save failed'},{status:500});
 const rows=questions.map(q=>({attempt_id:attempt.id,question_id:q.id,domain:q.domain,score:Number(answers[q.id])}));
 const {error:re}=await db.from('assessment_responses').insert(rows);if(re)return NextResponse.json({error:re.message},{status:500});
 return NextResponse.json({ok:true,attemptId:attempt.id});
}
