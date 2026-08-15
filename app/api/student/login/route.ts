import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/supabase';
import { hashPin, setStudentSession } from '@/lib/session';
export async function POST(req:Request){
  const {studentId,pin}=await req.json();
  if(!studentId||!pin) return NextResponse.json({error:'missing'},{status:400});
  const db=adminDb();
  const {data,error}=await db.from('students').select('id,student_id,pin_hash,active').eq('student_id',String(studentId).trim()).maybeSingle();
  if(error||!data||!data.active||data.pin_hash!==hashPin(String(pin))) return NextResponse.json({error:'invalid'},{status:401});
  await setStudentSession(data.id);
  return NextResponse.json({ok:true});
}
