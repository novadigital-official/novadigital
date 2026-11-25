import { NextRequest, NextResponse } from 'next/server';
import { dispatchLeadNotification } from '../../lib/leadMailer';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { source = 'contact', name, phone, service, sector, website, goal, notes } = body;
    if (!phone) {
      return NextResponse.json({ error: 'Telefon numarası zorunludur.' }, { status: 400 });
    }

    await dispatchLeadNotification({
      site: 'novadigital.com.tr',
      subject: `🔥 [NOVA DIGITAL LEAD] ${name || sector || 'Analiz Talebi'} (${phone})`,
      fields: {
        'Kaynak Form': source,
        'Ad Soyad': name || '-',
        'Telefon': phone,
        'Hizmet / Paket': service || '-',
        'Sektör': sector || '-',
        'Mevcut Web Sitesi': website || '-',
        'Hedef': goal || '-',
        'Not': notes || '-'
      }
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Sunucu hatası.' }, { status: 500 });
  }
}
