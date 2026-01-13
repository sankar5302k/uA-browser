import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get('url');
  const userAgent = searchParams.get('userAgent');

  if (!url) {
    return NextResponse.json({ error: 'Missing URL' }, { status: 400 });
  }

  try {
    let targetUrlString = url;
    if (!url.startsWith('http')) {
      targetUrlString = `https://${url}`;
    }

    // Validate URL
    const targetUrl = new URL(targetUrlString);

    const headers = new Headers();
    if (userAgent) {
      headers.set('User-Agent', userAgent);
    }

    const response = await fetch(targetUrl.toString(), {
      headers,
    });

    const contentType = response.headers.get('content-type');
    const blob = await response.blob();
    const text = await blob.text();

    // Basic rewriting
    // 1. Inject <base> tag
    let rewrittenHtml = text;
    const baseUrl = targetUrl.origin + targetUrl.pathname.substring(0, targetUrl.pathname.lastIndexOf('/') + 1);

    // 2. Inject Client-Side UA Spoofing Script
    // This is critical because client-side JS checks navigator.userAgent, which normally reveals the real device.
    const uaShimScript = userAgent ? `
      <script>
        Object.defineProperty(navigator, 'userAgent', {
          get: function() { return "${userAgent}"; }
        });
        Object.defineProperty(navigator, 'platform', {
            get: function() { return "${userAgent.includes('Android') ? 'Linux armv81' : userAgent.includes('iPhone') ? 'iPhone' : 'Win32'}"; }
        });
        Object.defineProperty(navigator, 'vendor', {
            get: function() { return "${userAgent.includes('Apple') ? 'Apple Computer, Inc.' : 'Google Inc.'}"; }
        });
      </script>
    ` : '';

    const headTagRegex = /<head>/i;

    if (headTagRegex.test(text)) {
      rewrittenHtml = text.replace(headTagRegex, `<head><base href="${baseUrl}" />${uaShimScript}`);
    } else {
      rewrittenHtml = `<head><base href="${baseUrl}" />${uaShimScript}</head>` + text;
    }

    return new NextResponse(rewrittenHtml, {
      status: response.status,
      headers: {
        'Content-Type': contentType || 'text/html',
      },
    });
  } catch (error) {
    console.error("Proxy error:", error);
    return NextResponse.json({ error: 'Failed to fetch url' }, { status: 500 });
  }
}
