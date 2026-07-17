import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { email } = await req.json()
  if (!email) {
    return NextResponse.json({ error: "Email requerido" }, { status: 400 })
  }

  // In production, send email via Resend/Nodemailer
  console.log(`Password recovery requested for: ${email}`)

  return NextResponse.json({
    message: "Si el email existe, recibirás instrucciones para restablecer tu contraseña.",
  })
}
