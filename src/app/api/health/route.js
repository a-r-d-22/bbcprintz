export async function GET() {
  return Response.json({
    status: 'ok',
    service: 'BBC PRINTZ API',
    timestamp: new Date().toISOString(),
  });
}
