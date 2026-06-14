"use client";

import React, { useState, ChangeEvent, FocusEvent, FormEvent } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name: string;
  email: string;
  message: string; 
}

export default function Form() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FormErrors>({
    name: "",
    email: "",
    message: "", 
  });

  const nameRegex = /^[A-Za-zא-ת]+(?: +[A-Za-zא-ת]+)*$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateField = (name: string, value: string): string => {
    let error = "";

       if (name === "name") {
      const trimmedValue = value.trim();
      if (!trimmedValue) {
        error = "יש להזין שם מלא";
      } else if (!nameRegex.test(trimmedValue)) {
        error = "השם חייב להכיל אותיות בלבד";
      } else {
        // פיצול הטקסט לפי רווחים כדי לספור מילים
        const wordCount = trimmedValue.split(/\s+/).filter(Boolean).length;
        
        if (wordCount < 2) {
          error = "נא להזין שם מלא (שם פרטי ושם משפחה)";  
        } else if (wordCount > 15) {
          error = "מקסימום 15 מילים";
        }
      }
    }


    if (name === "email") {
      if (!value.trim()) {
        error = "יש להזין אימייל";
      } else if (!emailRegex.test(value)) {
        error = "אימייל לא תקין";
      }
    }

    if (name === "message") {
      if (!value.trim()) {
        error = "יש להזין הערות/תוכן הודעה";
      }
    }

    return error;
  };

// מעדכן את הזיכרון בכל הקלדה ומעלים שגיאות ישנות בזמן אמת
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof FormErrors]) {
      const fieldError = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

// בודק ומציג שגיאה על השדה רק ברגע שהמשתמש מסיים ועוזב אותו
  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const fieldError = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  // בדיקה מרוכזת של כל השדות יחד ומחזיר true רק אם הכל תקין
  const validateAll = (): boolean => {
    const nameError = validateField("name", form.name);
    const emailError = validateField("email", form.email);
    const messageError = validateField("message", form.message); 

    setErrors({
      name: nameError,
      email: emailError,
      message: messageError, 
    });

    // מחזיר true רק אם כל 3 השדות תקינים ומלאים
    return !nameError && !emailError && !messageError;
  };

  // מופעל בלחיצת שלח: עוצר רענון דף, בודק תקינות ושולח את המידע לשרת
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateAll()) return; // עוצר את השליחה אם אחד מהשדות ריק

    setStatus("loading");

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error();

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-md mx-auto">
      {/* שם מלא */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 select-none">
          <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
          </svg>
          שם מלא
        </label>
        <input
          name="name"
          placeholder="לדוגמה: אלי כהן"
          value={form.name}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full bg-white/5 border outline-none p-3.5 rounded-xl transition placeholder:text-gray-500 text-white text-sm ${
            errors.name
              ? "border-red-500/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
              : "border-white/10 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
          }`}
        />
        {errors.name && (
          <p className="text-red-400 text-xs flex items-center gap-1 mt-1 font-medium mr-1">⚠️ {errors.name}</p>
        )}
      </div>

      {/* אימייל */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 select-none">
          <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
          </svg>
          כתובת אימייל
        </label>
        <input
          name="email"
          placeholder="example@gmail.com"
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full bg-white/5 border outline-none p-3.5 rounded-xl transition placeholder:text-gray-500 text-white text-sm ${
            errors.email
              ? "border-red-500/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
              : "border-white/10 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
          }`}
        />
        {errors.email && (
          <p className="text-red-400 text-xs flex items-center gap-1 mt-1 font-medium mr-1">⚠️ {errors.email}</p>
        )}
      </div>

      {/* הודעה / הערות */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 select-none">
          <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
          </svg>
          תוכן ההודעה
        </label>
        <textarea
          name="message"
          placeholder="כיצד נוכל לסייע לך?"
          value={form.message}
          onChange={handleChange}
          onBlur={handleBlur} 
          rows={4}
          className={`w-full bg-white/5 border outline-none p-3.5 rounded-xl transition resize-none placeholder:text-gray-500 text-white text-sm ${
            errors.message
              ? "border-red-500/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
              : "border-white/10 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
          }`}
        />
        {errors.message && (
          <p className="text-red-400 text-xs flex items-center gap-1 mt-1 font-medium mr-1">⚠️ {errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-500 hover:opacity-95 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-500/10 transition active:scale-[0.99] disabled:opacity-50 text-sm"
      >
        {status === "loading" ? "שולח הודעה..." : "שליחת הפנייה"}
      </button>

      {status === "success" && (
        <p className="text-green-400 text-sm text-center font-medium bg-green-500/10 p-2.5 rounded-xl border border-green-500/20 animate-fade-in">
          ✔ ההודעה נשלחה בהצלחה
        </p>
      )}

      {status === "error" && (
        <p className="text-red-400 text-sm text-center font-medium bg-red-500/10 p-2.5 rounded-xl border border-red-500/20 animate-fade-in">
          ✖ משהו השתבש, נסה שוב
        </p>
      )}
    </form>
  );
}
