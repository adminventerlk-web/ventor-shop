'use client';

import React, { useState, useEffect } from 'react';
import VendorSidebar from '@/components/vendor/VendorSidebar';
import {
  Store,
  Image as ImageIcon,
  Upload,
  Trash2,
  Save,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  MapPin,
} from 'lucide-react';
import Link from 'next/link';

interface IShopProfile {
  _id: string;
  shopName: string;
  slug: string;
  description: string;
  category: string;
  city: string;
  address?: string;
  logoUrl?: string;
  bannerUrl?: string;
}

export default function VendorShopBrandingPage() {
  const [shop, setShop] = useState<IShopProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [logoUrl, setLogoUrl] = useState('');
  const [logoBase64, setLogoBase64] = useState<string | null>(null);
  const [bannerUrl, setBannerUrl] = useState('');
  const [bannerBase64, setBannerBase64] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');

  const loadShop = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/vendor/shop');
      if (res.ok) {
        const data = await res.json();
        if (data.shop) {
          setShop(data.shop);
          setLogoUrl(data.shop.logoUrl || '');
          setBannerUrl(data.shop.bannerUrl || '');
          setDescription(data.shop.description || '');
          setCity(data.shop.city || '');
          setAddress(data.shop.address || '');
        }
      }
    } catch (err) {
      console.error('Failed to load shop profile:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadShop();
  }, []);

  const handleFileSelect = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'logo' | 'banner'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 4 * 1024 * 1024) {
      setMessage({ type: 'error', text: 'Image size must be under 4 MB.' });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      if (type === 'logo') {
        setLogoBase64(result);
        setLogoUrl(result);
      } else {
        setBannerBase64(result);
        setBannerUrl(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteImage = async (type: 'logo' | 'banner') => {
    const label = type === 'logo' ? 'Shop Logo' : 'Background Banner Image';
    if (!confirm(`Are you sure you want to remove your ${label}?`)) return;

    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch('/api/vendor/shop', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          type === 'logo' ? { removeLogo: true } : { removeBanner: true }
        ),
      });
      const data = await res.json();
      if (res.ok) {
        if (type === 'logo') {
          setLogoUrl('');
          setLogoBase64(null);
        } else {
          setBannerUrl('');
          setBannerBase64(null);
        }
        setShop(data.shop);
        setMessage({ type: 'success', text: `${label} deleted successfully.` });
      } else {
        setMessage({ type: 'error', text: data.error || `Failed to delete ${label}.` });
      }
    } catch {
      setMessage({ type: 'error', text: 'Network error while deleting image.' });
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const payload: any = {
        description,
        city,
        address,
      };

      if (logoBase64) {
        payload.logoBase64 = logoBase64;
      } else {
        payload.logoUrl = logoUrl;
      }

      if (bannerBase64) {
        payload.bannerBase64 = bannerBase64;
      } else {
        payload.bannerUrl = bannerUrl;
      }

      const res = await fetch('/api/vendor/shop', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        setShop(data.shop);
        setLogoUrl(data.shop.logoUrl || '');
        setBannerUrl(data.shop.bannerUrl || '');
        setLogoBase64(null);
        setBannerBase64(null);
        setMessage({ type: 'success', text: 'Shop Logo & Background Banner updated successfully!' });
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to update shop images.' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Network error while saving changes.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full bg-[#010e24] text-white overflow-x-hidden">
      <VendorSidebar />

      <main className="flex-1 min-w-0 w-full p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#021838] border border-[#0052CC]/30 p-6 rounded-2xl shadow-lg">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
              <ImageIcon className="w-6 h-6 text-[#FFB800]" />
              <span>Shop Logo &amp; Background Banner</span>
            </h1>
            <p className="text-xs text-blue-200/70 mt-1">
              Add, edit, or delete your shop logo and background banner image. Changes appear live on your storefront.
            </p>
          </div>
          {shop?.slug && (
            <Link
              href={`/shops/${shop.slug}`}
              target="_blank"
              className="px-4 py-2.5 bg-[#0052CC] hover:bg-[#003893] text-white rounded-xl text-xs font-bold flex items-center gap-2 shrink-0 w-fit"
            >
              <ExternalLink className="w-4 h-4 text-[#FFB800]" />
              <span>Preview Live Shop</span>
            </Link>
          )}
        </div>

        {message && (
          <div
            className={`p-4 rounded-xl border text-xs font-bold flex items-center gap-2 ${
              message.type === 'success'
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                : 'bg-red-500/15 border-red-500/40 text-red-300'
            }`}
          >
            {message.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            <span>{message.text}</span>
          </div>
        )}

        {loading ? (
          <div className="bg-[#021838] border border-[#0052CC]/30 rounded-2xl p-12 text-center text-blue-200 text-xs">
            Loading your shop branding settings...
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-6">
            {/* Live Storefront Banner + Logo Preview */}
            <div className="bg-[#021838] border border-[#0052CC]/30 rounded-2xl overflow-hidden shadow-xl">
              <div className="relative h-44 sm:h-56 bg-gradient-to-r from-[#021838] via-[#052d6e] to-[#0052CC] flex items-center justify-center">
                {bannerUrl ? (
                  <img
                    src={bannerUrl}
                    alt="Shop Background Banner Preview"
                    className="w-full h-full object-cover opacity-80"
                  />
                ) : (
                  <div className="text-center text-blue-200/50 space-y-1">
                    <ImageIcon className="w-8 h-8 mx-auto opacity-50" />
                    <p className="text-xs font-bold">No Background Image Set</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#010e24]/90 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-5 right-5 flex items-end gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#010e24] border-2 border-[#FFB800] overflow-hidden flex items-center justify-center shadow-xl shrink-0">
                    {logoUrl ? (
                      <img src={logoUrl} alt="Shop Logo Preview" className="w-full h-full object-cover" />
                    ) : (
                      <Store className="w-8 h-8 text-[#FFB800]" />
                    )}
                  </div>
                  <div className="min-w-0 pb-1">
                    <h2 className="text-lg sm:text-xl font-black text-white truncate">
                      {shop?.shopName || 'My Shop'}
                    </h2>
                    <p className="text-[11px] text-blue-200 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#FFB800]" />
                      <span>{city || shop?.city || 'Sri Lanka'}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2-Column Grid: Logo + Background Image Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Shop Logo Card */}
              <div className="bg-[#021838] border border-[#0052CC]/30 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-blue-900/40 pb-3">
                  <div>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider">Shop Logo Image</h3>
                    <p className="text-[11px] text-blue-200/70">Square image recommended (e.g. 512x512).</p>
                  </div>
                  {logoUrl && (
                    <button
                      type="button"
                      onClick={() => handleDeleteImage('logo')}
                      disabled={saving}
                      className="px-3 py-1.5 bg-red-500/15 hover:bg-red-500/30 text-red-300 border border-red-500/30 rounded-xl text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Logo</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-[#010e24] border border-blue-800 overflow-hidden flex items-center justify-center shrink-0">
                    {logoUrl ? (
                      <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                      <Store className="w-8 h-8 text-blue-400/40" />
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#0052CC] hover:bg-[#003893] text-white rounded-xl text-xs font-bold cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{logoUrl ? 'Change / Upload Logo' : 'Add / Upload Logo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileSelect(e, 'logo')}
                        className="hidden"
                      />
                    </label>
                    <p className="text-[10px] text-blue-300/60">PNG, JPG or WebP up to 4MB</p>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-blue-200 block mb-1">Or Paste Logo Image URL</label>
                  <input
                    type="text"
                    value={logoBase64 ? '' : logoUrl}
                    onChange={(e) => {
                      setLogoBase64(null);
                      setLogoUrl(e.target.value);
                    }}
                    placeholder="https://..."
                    className="w-full px-3 py-2 bg-[#010e24] border border-blue-900/60 rounded-xl text-xs text-white placeholder-blue-300/30 focus:outline-none focus:border-[#FFB800]"
                  />
                </div>
              </div>

              {/* Shop Background / Banner Card */}
              <div className="bg-[#021838] border border-[#0052CC]/30 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-blue-900/40 pb-3">
                  <div>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider">Background Banner Image</h3>
                    <p className="text-[11px] text-blue-200/70">Wide image recommended (e.g. 1200x400).</p>
                  </div>
                  {bannerUrl && (
                    <button
                      type="button"
                      onClick={() => handleDeleteImage('banner')}
                      disabled={saving}
                      className="px-3 py-1.5 bg-red-500/15 hover:bg-red-500/30 text-red-300 border border-red-500/30 rounded-xl text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete BG</span>
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="w-full h-24 rounded-xl bg-[#010e24] border border-blue-800 overflow-hidden flex items-center justify-center">
                    {bannerUrl ? (
                      <img src={bannerUrl} alt="Banner" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[11px] text-blue-300/40 font-bold">No Background Image</span>
                    )}
                  </div>
                  <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#0052CC] hover:bg-[#003893] text-white rounded-xl text-xs font-bold cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{bannerUrl ? 'Change / Upload Background' : 'Add / Upload Background'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileSelect(e, 'banner')}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-blue-200 block mb-1">Or Paste Background Image URL</label>
                  <input
                    type="text"
                    value={bannerBase64 ? '' : bannerUrl}
                    onChange={(e) => {
                      setBannerBase64(null);
                      setBannerUrl(e.target.value);
                    }}
                    placeholder="https://..."
                    className="w-full px-3 py-2 bg-[#010e24] border border-blue-900/60 rounded-xl text-xs text-white placeholder-blue-300/30 focus:outline-none focus:border-[#FFB800]"
                  />
                </div>
              </div>
            </div>

            {/* Shop Details & Save */}
            <div className="bg-[#021838] border border-[#0052CC]/30 rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white uppercase tracking-wider border-b border-blue-900/40 pb-2">
                Shop Description &amp; Location
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-blue-200 block mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 bg-[#010e24] border border-blue-900/60 rounded-xl text-xs text-white focus:outline-none focus:border-[#FFB800]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-blue-200 block mb-1">Shop Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2 bg-[#010e24] border border-blue-900/60 rounded-xl text-xs text-white focus:outline-none focus:border-[#FFB800]"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-blue-200 block mb-1">Shop Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-[#010e24] border border-blue-900/60 rounded-xl text-xs text-white focus:outline-none focus:border-[#FFB800]"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-[#FFB800] hover:bg-[#FFA500] text-[#021430] rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-lg cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Saving Changes...' : 'Save Shop Branding'}</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
