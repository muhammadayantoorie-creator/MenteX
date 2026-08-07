import React from 'react';
import { 
  ShieldCheck, Lock, Database, Server, Zap, LockKeyhole, FileText, CheckCircle2 
} from 'lucide-react';

const TRUST_BADGES = [
  { title: "Secure Login", desc: "Multi-factor authentication & session encryption", icon: LockKeyhole },
  { title: "Encrypted Data", desc: "AES-256 bit TLS 1.3 data encryption at rest & in transit", icon: Lock },
  { title: "Enterprise Security", desc: "ISO/IEC 27001 & university data governance", icon: ShieldCheck },
  { title: "Daily Backup", desc: "Automated snapshot backup every 15 minutes", icon: Database },
  { title: "Cloud Ready", desc: "High scalability Cloud Run container infrastructure", icon: Server },
  { title: "99.9% Uptime", desc: "Guaranteed high availability SLA for exam weeks", icon: Zap },
  { title: "Role-Based Access", desc: "Strict RBAC security for Admin, Faculty, & Students", icon: CheckCircle2 },
  { title: "Audit Logging", desc: "Immutable security audit logs for all transactions", icon: FileText },
];

export default function TrustSecurity() {
  return (
    <section id="trust-security-section" className="py-16 bg-[#1E4D38] text-white border-b border-[#2E7D5B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-black uppercase text-amber-300 tracking-wider bg-[#064E3B] px-3.5 py-1.5 rounded-full border border-[#34D399]">
            Institutional Trust & Compliance
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-2">
            Enterprise Trust & Security Architecture
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 font-medium mt-1">
            Safeguarding academic records, examination questions, and candidate biometric attendance with enterprise protocols.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_BADGES.map((badge, idx) => {
            const IconComp = badge.icon;
            return (
              <div
                key={idx}
                className="bg-[#143B2A] p-5 rounded-2xl border border-[#2E7D5B] hover:border-[#6EE7B7] transition-all shadow-md"
              >
                <div className="w-10 h-10 rounded-xl bg-[#064E3B] text-[#A7F3D0] flex items-center justify-center mb-3 border border-[#34D399]/60">
                  <IconComp className="w-5 h-5" />
                </div>
                <h3 className="text-base font-black text-white mb-1.5">{badge.title}</h3>
                <p className="text-xs text-emerald-100 font-medium leading-relaxed">{badge.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
