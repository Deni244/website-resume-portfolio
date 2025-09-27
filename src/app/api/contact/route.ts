'use server'
import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rateLimit';
   
export async function POST(req: NextRequest) {
  try {
    const { name, email, message, agree } = await req.json();

    //Отримання IP
    const ip = req.headers.get('x-forwarded-for') || 'unknown';

    //Ліміт на кількість смс
      const rateCheck = checkRateLimit(ip);
  if (!rateCheck.allowed) {
    console.log(rateCheck.message);
    
    return NextResponse.json({success: false, message: rateCheck.message }, { status: 429 });
  }


  // Валідація
    const errors: Record<string, string> = {};

    if (!name || !name.trim()) errors.name = "Ви не вказали ім’я";
    if (!email || !email.trim()) errors.email = "Ви не вказали email";
    else if (!/\S+@\S+\.\S+/.test(email)) errors.email = "Ви ввели неправельний email";
    if (!message || !message.trim()) errors.message = "Напишіть повідомлення";
    if (!agree) errors.agree = "Ви не дали згоду на обробку персональних даних";

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ success: false, message: errors }, { status: 400 });
    }
    // Відправка листа
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"${name}" <${process.env.SMTP_USER}>`,
      replyTo: email,
      to: process.env.MY_EMAIL,
      subject: `Повідомлення з сайту резюме від ${name}`,
      text: `
        Ім’я: ${name}
        Email: ${email}
        Повідомлення: ${message}`,
    });

    return NextResponse.json({ success: true, message: 'Лист успішно відправлено!' }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({success: false,  message: 'Помилка відправки листа спробуйте ще раз!' }, { status: 500 });
  }
}



