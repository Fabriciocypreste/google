// IMPORTANT: This proxy route is a simplified implementation.
// In a production environment, this approach might not be suitable for all IPTV streams,
// especially those with complex authentication or token-based access.
// The primary purpose here is to mitigate CORS issues for basic HLS streams.

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const streamUrl = searchParams.get('url');

    if (!streamUrl) {
      return new Response('URL parameter is missing', { status: 400 });
    }

    // Basic validation to prevent misuse
    if (!streamUrl.startsWith('http://') && !streamUrl.startsWith('https://')) {
        return new Response('Invalid URL protocol', { status: 400 });
    }

    // Fetch the stream from the source URL.
    // We use streaming to avoid loading the entire content into memory.
    const streamResponse = await fetch(streamUrl, {
        headers: {
            // Forward some headers from the original request if needed, 
            // but be careful not to leak sensitive information.
            'User-Agent': request.headers.get('User-Agent') || 'Next-IPTV-Proxy/1.0',
        }
    });

    // Check if the request to the source was successful
    if (!streamResponse.ok) {
      return new Response(streamResponse.statusText, { status: streamResponse.status });
    }

    // Get the readable stream from the response body
    const body: ReadableStream<Uint8Array> | null = streamResponse.body;
    
    if (!body) {
        return new Response('Stream body is empty', { status: 500 });
    }

    // Create a new response that streams the body content directly to the client.
    // We also forward the original content type and content length headers.
    return new Response(body, {
      status: 200,
      headers: {
        'Content-Type': streamResponse.headers.get('Content-Type') || 'application/vnd.apple.mpegurl',
        'Content-Length': streamResponse.headers.get('Content-Length') || '',
        // Add CORS headers to allow the HLS.js player to access the stream
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
        'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept',
      },
    });

  } catch (error) {
    console.error('Proxy Error:', error);
    return new Response('Error fetching the stream.', { status: 500 });
  }
}
