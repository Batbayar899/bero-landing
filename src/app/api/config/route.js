import { NextResponse } from 'next/server';
import fallbackConfig from '@/data/landing_config.json';

// Админаас засварласан мэдээлэл amar_api дээр хадгалагддаг.
// amar_admin (lib/axios.ts) ч мөн энэ л прод хаяг руу бичдэг тул default нь ижил байх ёстой.
const AMAR_API_URL =
  process.env.AMAR_API_URL ||
  'https://templateapi.xyz/amar/api/v1/system-settings/landing-settings';

// Тохиргоо админаас өөрчлөгдөх тул хэзээ ч кэшлэхгүй.
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const apiRes = await fetch(AMAR_API_URL, { cache: 'no-store' });
    if (apiRes.ok) {
      const apiData = await apiRes.json();
      if (apiData.success && apiData.data) {
        const mergedData = {
          ...fallbackConfig,
          ...apiData.data,
          about: apiData.data.about || fallbackConfig.about,
          pricing: apiData.data.pricing || fallbackConfig.pricing,
          navbar: {
            ...fallbackConfig.navbar,
            ...(apiData.data.navbar || {}),
            menuLinks: (apiData.data.navbar?.menuLinks && apiData.data.navbar.menuLinks.some(l => l.url === '#pricing' || l.url === '#about'))
              ? apiData.data.navbar.menuLinks
              : fallbackConfig.navbar.menuLinks
          }
        };
        return NextResponse.json(mergedData, {
          headers: { 'Cache-Control': 'no-store' },
        });
      }
    } else {
      console.error('Landing config API status:', apiRes.status);
    }
  } catch (err) {
    console.error('Landing config API unreachable:', err.message);
  }

  // API ажиллахгүй үед л локал JSON-оор солбино.
  return NextResponse.json(fallbackConfig, {
    headers: { 'Cache-Control': 'no-store' },
  });
}

export async function POST(request) {
  try {
    const newConfig = await request.json();

    const apiRes = await fetch(AMAR_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newConfig),
    });

    if (!apiRes.ok) {
      return NextResponse.json(
        { error: 'Failed to save configuration data' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Configuration updated successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to save configuration data' },
      { status: 500 }
    );
  }
}
