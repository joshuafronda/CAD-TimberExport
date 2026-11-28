import { NextRequest, NextResponse } from 'next/server';

interface InquiryPayload {
  type: 'quote' | 'contact';
  fullName: string;
  email: string;
  phone?: string;
  companyName?: string;
  country?: string;
  destinationPort?: string;
  productCategory?: string;
  woodSpecies?: string;
  quantity?: string;
  incoterms?: string;
  subject?: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<InquiryPayload>;

    const type = body.type === 'contact' ? 'contact' : 'quote';
    const fullName = (body.fullName || '').trim();
    const email = (body.email || '').trim();
    const message = (body.message || '').trim();

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: 'Please provide your full name.' },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid business email address.' },
        { status: 400 }
      );
    }

    if (type === 'quote') {
      const companyName = (body.companyName || '').trim();
      const country = (body.country || '').trim();
      const productCategory = (body.productCategory || '').trim();
      const woodSpecies = (body.woodSpecies || '').trim();
      const quantity = (body.quantity || '').trim();

      if (!companyName || !country || !productCategory || !woodSpecies || !quantity) {
        return NextResponse.json(
          {
            error:
              'Company name, destination country, product category, wood species, and quantity are required for export quotations.',
          },
          { status: 400 }
        );
      }
    } else if (!message || message.length < 10) {
      return NextResponse.json(
        { error: 'Please include a short message (at least 10 characters).' },
        { status: 400 }
      );
    }

    const referenceId = `BRT-${new Date().getFullYear()}-${Math.floor(
      100000 + Math.random() * 900000
    )}`;

    const notificationTarget = 'exports@borealridgetimber.ca';
    const receivedAt = new Date().toISOString();

    // Structured server log for export desk processing / SMTP relay integration
    console.info('[EXPORT_INQUIRY_RECEIVED]', {
      referenceId,
      type,
      receivedAt,
      notificationTarget,
      fullName,
      email,
      companyName: body.companyName || null,
      country: body.country || null,
      destinationPort: body.destinationPort || null,
      productCategory: body.productCategory || null,
      woodSpecies: body.woodSpecies || null,
      quantity: body.quantity || null,
      incoterms: body.incoterms || null,
    });

    return NextResponse.json({
      success: true,
      referenceId,
      receivedAt,
      dispatchedTo: notificationTarget,
      summary: {
        type,
        fullName,
        email,
        companyName: body.companyName || undefined,
        country: body.country || undefined,
        productCategory: body.productCategory || undefined,
        woodSpecies: body.woodSpecies || undefined,
        quantity: body.quantity || undefined,
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload. Please verify your entries and try again.' },
      { status: 400 }
    );
  }
}
