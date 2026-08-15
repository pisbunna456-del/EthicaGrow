import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/supabase';
import { hashPin } from '@/lib/session';

function teacherAllowed(code: unknown) {
  return (
    typeof code === 'string' &&
    code.length > 0 &&
    code === process.env.TEACHER_ACCESS_CODE
  );
}

// មើលបញ្ជីសិស្ស
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');

  if (!teacherAllowed(code)) {
    return NextResponse.json(
      { error: 'Invalid teacher code' },
      { status: 401 }
    );
  }

  const db = adminDb();

  const { data, error } = await db
    .from('students')
    .select(
      'id,student_id,name_km,name_en,grade,class_name,active,created_at'
    )
    .order('student_id', { ascending: true });

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({ items: data ?? [] });
}

// បន្ថែមសិស្សថ្មី
export async function POST(req: Request) {
  const body = await req.json();

  const {
    code,
    student_id,
    name_km,
    name_en,
    grade,
    class_name,
    pin
  } = body;

  if (!teacherAllowed(code)) {
    return NextResponse.json(
      { error: 'Invalid teacher code' },
      { status: 401 }
    );
  }

  if (
    !student_id ||
    !name_km ||
    !name_en ||
    !grade ||
    !class_name ||
    !pin
  ) {
    return NextResponse.json(
      { error: 'Please complete all fields' },
      { status: 400 }
    );
  }

  if (String(pin).length < 4) {
    return NextResponse.json(
      { error: 'PIN must contain at least 4 characters' },
      { status: 400 }
    );
  }

  const db = adminDb();

  const { data, error } = await db
    .from('students')
    .insert({
      student_id: String(student_id).trim(),
      name_km: String(name_km).trim(),
      name_en: String(name_en).trim(),
      grade: String(grade).trim(),
      class_name: String(class_name).trim(),
      pin_hash: hashPin(String(pin)),
      active: true
    })
    .select(
      'id,student_id,name_km,name_en,grade,class_name,active,created_at'
    )
    .single();

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json(
        { error: 'Student ID already exists' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { item: data },
    { status: 201 }
  );
}

// Reset PIN / បើក-បិទសិស្ស
export async function PATCH(req: Request) {
  const body = await req.json();

  const { code, id, pin, active } = body;

  if (!teacherAllowed(code)) {
    return NextResponse.json(
      { error: 'Invalid teacher code' },
      { status: 401 }
    );
  }

  if (!id) {
    return NextResponse.json(
      { error: 'Student ID missing' },
      { status: 400 }
    );
  }

  const updates: Record<string, unknown> = {};

  if (typeof pin === 'string' && pin.length >= 4) {
    updates.pin_hash = hashPin(pin);
  }

  if (typeof active === 'boolean') {
    updates.active = active;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { error: 'Nothing to update' },
      { status: 400 }
    );
  }

  const db = adminDb();

  const { data, error } = await db
    .from('students')
    .update(updates)
    .eq('id', id)
    .select(
      'id,student_id,name_km,name_en,grade,class_name,active,created_at'
    )
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({ item: data });
}
