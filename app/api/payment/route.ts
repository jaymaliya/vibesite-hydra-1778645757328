import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { amount } = await req.json();

    const orderId = 'order_' + Math.random().toString(36).substring(7);

    return NextResponse.json({
      orderId: orderId,
      amount: amount,
      currency: 'INR'
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Payment initialization failed' },
      { status: 500 }
    );
  }
}