import { NextResponse } from "next/server";
import Airtable from "airtable";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    // ולידציה בסיסית בשרת
    if (!name || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const token = process.env.AIRTABLE_ACCESS_TOKEN;
    const baseId = process.env.AIRTABLE_BASE_ID;
    const tableName = process.env.AIRTABLE_TABLE_NAME;

    if (!token || !baseId || !tableName) {
      console.error("❌ שגיאה: קובץ .env.local חסר או לא טעון כמו שצריך.");
      return NextResponse.json({ error: "Server configuration missing" }, { status: 500 });
    }

    // 📡 אתחול החיבור באמצעות ה-SDK הרשמי של Airtable
    const base = new Airtable({ apiKey: token }).base(baseId);

    // יצירת הרשומה בטבלה
    await base(tableName).create([
      {
        fields: {
          "Name": name,         
          "Email": email,       
          "Notes": message || "", 
        },
      },
    ]);

    console.log("✅ הליד נשמר בהצלחה ב-Airtable!");
    return NextResponse.json({ message: "Lead saved successfully" }, { status: 200 });

  } catch (error: unknown) {
    // 🛡️ טיפול בטוח בשגיאה ללא שימוש ב-any
    const err = error as { message?: string };
    
    console.error("❌ שגיאה בקריאה ל-Airtable SDK:", err.message || error);
    return NextResponse.json(
      { error: err.message || "Internal Server Error" }, 
      { status: 500 }
    );
  }
}
