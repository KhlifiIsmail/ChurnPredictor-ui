import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Check if FastAPI is reachable
    const fastApiUrl = process.env.FASTAPI_URL || 'http://localhost:8000';
    const response = await fetch(`${fastApiUrl}/health`, {
      method: 'GET',
    });

    const fastApiStatus = response.ok ? 'healthy' : 'unhealthy';
    
    return NextResponse.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      services: {
        nextjs: 'healthy',
        fastapi: fastApiStatus,
        metabase: 'check manually',
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: 'error',
        timestamp: new Date().toISOString(),
        services: {
          nextjs: 'healthy',
          fastapi: 'unreachable',
          metabase: 'check manually',
        },
      },
      { status: 503 }
    );
  }
}
