/**
 * Track Order API Endpoint
 * GET /api/track?orderId=XXX&phone=0XXXXXXXXX
 */

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get('orderId');
  const phone = searchParams.get('phone');

  try {
    if (!orderId || !phone) {
      return Response.json(
        { success: false, error: 'Missing orderId or phone' },
        { status: 400 }
      );
    }

    // TODO: Implement order tracking logic
    // - Query database for order
    // - Verify phone number matches
    // - Return order status and details

    return Response.json({
      success: true,
      order: {
        id: orderId,
        status: 'Processing',
        product: 'Business Cards',
        quantity: 500,
        price: 50,
        messages: [],
      },
    });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
