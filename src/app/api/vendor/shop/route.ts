import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb/mongoose';
import { requireVendor } from '@/lib/auth/auth';
import Shop from '@/models/Shop';
import { uploadImage } from '@/lib/cloudinary/cloudinary';

async function findVendorShop(user: { id: string; email: string; shopSlug?: string; shopName?: string }) {
  return Shop.findOne({
    $or: [
      { ownerId: user.id },
      { ownerEmail: user.email.toLowerCase().trim() },
      ...(user.shopSlug ? [{ slug: user.shopSlug }] : []),
      ...(user.shopName ? [{ shopName: user.shopName }] : []),
    ],
  });
}

export async function GET() {
  try {
    const user = await requireVendor();
    await connectToDatabase();

    const shop = await findVendorShop(user);
    if (!shop) {
      return NextResponse.json({ error: 'Shop profile not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, shop });
  } catch (error: any) {
    console.error('Error fetching vendor shop:', error);
    return NextResponse.json({ error: error.message || 'Unauthorized' }, { status: 403 });
  }
}

export async function PUT(request: Request) {
  try {
    const user = await requireVendor();
    await connectToDatabase();

    const shop = await findVendorShop(user);
    if (!shop) {
      return NextResponse.json({ error: 'Shop profile not found.' }, { status: 404 });
    }

    const body = await request.json();
    const {
      logoUrl,
      bannerUrl,
      logoBase64,
      bannerBase64,
      removeLogo,
      removeBanner,
      description,
      city,
      address,
    } = body;

    // Handle Logo Add / Edit / Delete
    if (removeLogo) {
      shop.logoUrl = '';
    } else if (logoBase64 && typeof logoBase64 === 'string' && logoBase64.startsWith('data:image')) {
      const uploadedLogo = await uploadImage(logoBase64, 'ventershop/shops/logos');
      shop.logoUrl = uploadedLogo.secure_url;
    } else if (logoUrl !== undefined) {
      shop.logoUrl = typeof logoUrl === 'string' ? logoUrl.trim() : '';
    }

    // Handle Background / Banner Add / Edit / Delete
    if (removeBanner) {
      shop.bannerUrl = '';
    } else if (bannerBase64 && typeof bannerBase64 === 'string' && bannerBase64.startsWith('data:image')) {
      const uploadedBanner = await uploadImage(bannerBase64, 'ventershop/shops/banners');
      shop.bannerUrl = uploadedBanner.secure_url;
    } else if (bannerUrl !== undefined) {
      shop.bannerUrl = typeof bannerUrl === 'string' ? bannerUrl.trim() : '';
    }

    if (typeof description === 'string' && description.trim()) {
      shop.description = description.trim();
    }
    if (typeof city === 'string' && city.trim()) {
      shop.city = city.trim();
    }
    if (typeof address === 'string') {
      shop.address = address.trim();
    }

    await shop.save();

    return NextResponse.json({
      success: true,
      message: 'Shop branding and images updated successfully!',
      shop,
    });
  } catch (error: any) {
    console.error('Error updating vendor shop:', error);
    return NextResponse.json({ error: error.message || 'Failed to update shop' }, { status: 500 });
  }
}
