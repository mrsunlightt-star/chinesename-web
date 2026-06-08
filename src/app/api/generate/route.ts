import { NextResponse } from 'next/server';
import { generateNames, NameInput } from '../../../lib/name-generator';

export async function POST(request: Request) {
  try {
    const body: NameInput = await request.json();
    
    // In a real app, we would validate input and check rate limits (e.g. 1 per day for free users)
    
    const results = generateNames({
      ...body,
      count: body.count || 3
    });
    
    return NextResponse.json({ success: true, data: results });
  } catch (error) {
    console.error('Failed to generate names:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate names' },
      { status: 500 }
    );
  }
}
