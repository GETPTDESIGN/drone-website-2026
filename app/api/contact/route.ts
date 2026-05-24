import { NextRequest } from "next/server";

export interface ContactSubmission {
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  assetType: string;
  notes?: string;
  estimatedCost?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactSubmission = await request.json();

    const { name, company, email, phone, address, assetType } = body;
    if (!name || !company || !email || !phone || !address || !assetType) {
      return Response.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // TODO: Connect to database
    // Example with Supabase:
    //   import { createClient } from '@supabase/supabase-js'
    //   const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!)
    //   await supabase.from('inquiries').insert([body])
    //
    // Example with Prisma:
    //   import prisma from '@/lib/prisma'
    //   await prisma.inquiry.create({ data: body })
    //
    // Example with Resend (email):
    //   import { Resend } from 'resend'
    //   const resend = new Resend(process.env.RESEND_API_KEY)
    //   await resend.emails.send({ from: '...', to: 'thorn@ptdesign.net', subject: '...', ... })

    console.log("New inquiry received:", body);

    return Response.json({ success: true });
  } catch {
    return Response.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
