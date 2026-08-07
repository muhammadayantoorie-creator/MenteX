import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'EN' | 'UR';

export interface Translations {
  [key: string]: {
    EN: string;
    UR: string;
  };
}

export class Dictionary {
  static translations: Translations = {
    // Header & Navigation
    brandTitle: { EN: "MenteX", UR: "مینٹیکس" },
    subtitle: { EN: "National University Examination Management System", UR: "قومی یونیورسٹی امتحان مینجمنٹ سسٹم" },
    features: { EN: "Features", UR: "خصوصیات" },
    liveStatus: { EN: "Live Status", UR: "لائیو صورتحال" },
    campusMap: { EN: "Campus Map", UR: "کیمپس میپ" },
    academicCalendar: { EN: "Academic Calendar", UR: "تعلیمی کیلنڈر" },
    announcements: { EN: "Announcements", UR: "اعلانات" },
    security: { EN: "Security", UR: "سیکیورٹی" },
    helpCenter: { EN: "Help Center", UR: "مدد کا مرکز" },
    systemTour: { EN: "System Tour", UR: "سسٹم ٹور" },
    portalLogin: { EN: "Portal Login", UR: "پورٹل لاگ ان" },
    
    // Hero Section
    heroBadge: { EN: "National University Examination Management System", UR: "قومی یونیورسٹی کا امتحان مینجمنٹ سسٹم" },
    heroTitle: { EN: "Intelligent Platform for Secure Examination & Academic Administration", UR: "محفوظ امتحانات اور تعلیمی انتظامیہ کا جدید پلیٹ فارم" },
    heroDesc: { EN: "An end-to-end university solution for automated collision-free seat allocation, faculty invigilation duty management, instant QR admit card verification, real-time attendance, and institutional reporting.", UR: "سیٹ ایلوکیشن، ڈیوٹی مینجمنٹ، کیو آر کوڈ تصدیق اور لائیو حاضری کے لیے مکمل یونیورسٹی حل۔" },
    launchPortal: { EN: "Launch Portal", UR: "پورٹل کھولیں" },
    exploreFeatures: { EN: "Explore Features", UR: "خصوصیات دیکھیں" },
    watchDemo: { EN: "Watch Demo", UR: "ڈیمو دیکھیں" },

    // Role selector
    adminPersona: { EN: "Administrator", UR: "ایڈمنسٹریٹر" },
    teacherPersona: { EN: "Faculty Proctors", UR: "اساتذہ ڈیوٹی" },
    studentPersona: { EN: "Candidate Student", UR: "طالب علم" },

    // Statistics
    todayExams: { EN: "Today's Exams", UR: "آج کے امتحانات" },
    registeredStudents: { EN: "Registered Students", UR: "رجسٹرڈ طلباء" },
    facultyAssigned: { EN: "Teachers Assigned", UR: "تعینات اساتذہ" },
    seatUtilization: { EN: "Seat Utilization", UR: "نشستوں کا استعمال" },
    attendanceRate: { EN: "Attendance Percentage", UR: "حاضری کا تناسب" },
    uptime: { EN: "System Uptime", UR: "سسٹم اپ ٹائم" },

    // Campus Map
    campusMapTitle: { EN: "Interactive Campus & Examination Map", UR: "انٹرایکٹو کیمپس اور امتحانی نقشہ" },
    campusMapSub: { EN: "Explore university blocks, examination halls, departments, parking, and emergency exit routes.", UR: "کیمپس بلاکس، امتحانی ہالز، شعبہ جات اور ایمرجنسی راستوں کا جائزہ لیں۔" },

    // System Health
    systemHealthTitle: { EN: "Live System Health & Infrastructure", UR: "سسٹم کی لائیو کارکردگی اور اسٹیٹس" },

    // Help Center
    helpCenterTitle: { EN: "Enterprise Help & Support Desk", UR: "ہیلپ اور سپورٹ ڈیسک" },
    searchArticles: { EN: "Search help guides, FAQs, documentation...", UR: "ہیلپ گائیڈز اور سوالات تلاش کریں..." },
    
    // Quick Access
    quickAccessTitle: { EN: "Quick Access Portals", UR: "فوری رسائی پورٹلز" },

    // Footer
    copyright: { EN: "© 2026 National University Examination Management System. All rights reserved.", UR: "© 2026 تمام حقوق محفوظ ہیں۔ قومی امتحانی سسٹم۔" }
  };

  static get(key: string, lang: Language): string {
    if (this.translations[key] && this.translations[key][lang]) {
      return this.translations[key][lang];
    }
    return key;
  }
}
