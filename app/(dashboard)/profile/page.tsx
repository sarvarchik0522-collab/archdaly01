"use client"
import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { User, Lock, Save, Eye, EyeOff, Building2, Calendar } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { formatDate } from "@/lib/utils"

export default function ProfilePage() {
  const { data: session, update } = useSession()
  const { toast } = useToast()
  const [profile, setProfile]   = useState({ name:"", email:"", role:"", createdAt:"" })
  const [pSaving, setPSaving]   = useState(false)
  const [pass, setPass]         = useState({ current:"", new:"", confirm:"" })
  const [wSaving, setWSaving]   = useState(false)
  const [show, setShow]         = useState({ c:false, n:false, cf:false })

  useEffect(() => {
    fetch("/api/profile").then(r => r.json()).then(d => {
      if (d) setProfile({ name:d.name||"", email:d.email||"", role:d.role||"", createdAt:d.createdAt||"" })
    })
  }, [])

  const saveProfile = async () => {
    if (!profile.name.trim() || !profile.email.trim()) return toast({ variant:"destructive", title:"Ism va email kiritilishi shart" })
    setPSaving(true)
    try {
      const res = await fetch("/api/profile", { method:"PUT", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ name:profile.name, email:profile.email }) })
      if (!res.ok) throw new Error()
      await update({ name:profile.name, email:profile.email })
      toast({ title:"✅ Profil yangilandi" })
    } catch { toast({ variant:"destructive", title:"Xatolik" }) }
    finally { setPSaving(false) }
  }

  const savePassword = async () => {
    if (!pass.current || !pass.new) return toast({ variant:"destructive", title:"Barcha maydonlarni to'ldiring" })
    if (pass.new !== pass.confirm)  return toast({ variant:"destructive", title:"Yangi parollar mos kelmadi" })
    if (pass.new.length < 6)        return toast({ variant:"destructive", title:"Parol kamida 6 ta belgi" })
    setWSaving(true)
    try {
      const res = await fetch("/api/profile", { method:"PUT", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ type:"password", currentPassword:pass.current, newPassword:pass.new }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      toast({ title:"✅ Parol o'zgartirildi" }); setPass({ current:"", new:"", confirm:"" })
    } catch (e:any) { toast({ variant:"destructive", title: e.message === "Noto'g'ri parol" ? "Joriy parol noto'g'ri" : "Xatolik" }) }
    finally { setWSaving(false) }
  }

  const avatarLetters = profile.name ? profile.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0,2) : "A"

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Avatar card */}
      <div className="neo-card" style={{ padding: "1.25rem" }}>
        <div className="flex items-center gap-5">
          <div style={{
            width: 80, height: 80,
            background: "#1A1A18",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}>
            <span style={{ color: "#FFFFFF", fontWeight: 700, fontSize: "1.5rem", fontFamily: "'Playfair Display', Georgia, serif" }}>{avatarLetters}</span>
          </div>
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#1A1A18", fontFamily: "'Playfair Display', Georgia, serif" }}>{profile.name || session?.user?.name}</h3>
            <p style={{ fontSize: "0.82rem", color: "#6B6760" }}>{profile.email || session?.user?.email}</p>
            <div className="flex items-center gap-3 mt-1.5" style={{ fontSize: "0.72rem", color: "#9B978F" }}>
              <span className="flex items-center gap-1"><Building2 className="h-3.5 w-3.5" />{profile.role === "architect" ? "Arxitektor" : profile.role}</span>
              {profile.createdAt && <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{formatDate(profile.createdAt)} dan beri</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Profile info */}
      <div className="neo-card" style={{ padding: "1.25rem" }}>
        <div style={{ marginBottom: "1rem", paddingBottom: "0.75rem", borderBottom: "1px solid #E8E4DC" }}>
          <h4 style={{ fontWeight: 600, fontSize: "0.875rem", color: "#1A1A18", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <User className="h-4 w-4" />Shaxsiy Ma&apos;lumotlar
          </h4>
          <p style={{ fontSize: "0.78rem", color: "#9B978F", marginTop: "0.25rem" }}>Ismingiz va email manzilingizni yangilang</p>
        </div>
        <div className="space-y-4">
          <div style={{ marginBottom: "0.75rem" }}>
            <label style={{ display: "block", fontSize: "0.68rem", letterSpacing: "0.1em", color: "#6B6760", textTransform: "uppercase", marginBottom: "0.4rem" }}>Ism-familiya</label>
            <input placeholder="Alisher Karimov" value={profile.name} onChange={e => setProfile(p => ({...p, name:e.target.value}))} className="input-neo" />
          </div>
          <div style={{ marginBottom: "0.75rem" }}>
            <label style={{ display: "block", fontSize: "0.68rem", letterSpacing: "0.1em", color: "#6B6760", textTransform: "uppercase", marginBottom: "0.4rem" }}>Email</label>
            <input type="email" placeholder="email@example.com" value={profile.email} onChange={e => setProfile(p => ({...p, email:e.target.value}))} className="input-neo" />
          </div>
          <button onClick={saveProfile} disabled={pSaving} className="btn-neo-dark gap-2">
            <Save className="h-4 w-4" />{pSaving ? "Saqlanmoqda..." : "Saqlash"}
          </button>
        </div>
      </div>

      {/* Password */}
      <div className="neo-card" style={{ padding: "1.25rem" }}>
        <div style={{ marginBottom: "1rem", paddingBottom: "0.75rem", borderBottom: "1px solid #E8E4DC" }}>
          <h4 style={{ fontWeight: 600, fontSize: "0.875rem", color: "#1A1A18", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Lock className="h-4 w-4" />Parolni O&apos;zgartirish
          </h4>
          <p style={{ fontSize: "0.78rem", color: "#9B978F", marginTop: "0.25rem" }}>Xavfsizlik uchun parolni muntazam yangilab turing</p>
        </div>
        <div className="space-y-4">
          {[
            { key:"c",  label:"Joriy parol",             val:pass.current,  sh:show.c,  onChange:(v:string) => setPass(p=>({...p,current:v})),  toggle:() => setShow(s=>({...s,c:!s.c})) },
            { key:"n",  label:"Yangi parol",              val:pass.new,     sh:show.n,  onChange:(v:string) => setPass(p=>({...p,new:v})),       toggle:() => setShow(s=>({...s,n:!s.n})) },
            { key:"cf", label:"Yangi parolni tasdiqlang", val:pass.confirm, sh:show.cf, onChange:(v:string) => setPass(p=>({...p,confirm:v})),   toggle:() => setShow(s=>({...s,cf:!s.cf})) },
          ].map(f => (
            <div key={f.key} style={{ marginBottom: "0.75rem" }}>
              <label style={{ display: "block", fontSize: "0.68rem", letterSpacing: "0.1em", color: "#6B6760", textTransform: "uppercase", marginBottom: "0.4rem" }}>{f.label}</label>
              <div style={{ position: "relative" }}>
                <input type={f.sh ? "text" : "password"} placeholder="••••••••" value={f.val} onChange={e => f.onChange(e.target.value)} className="input-neo" style={{ paddingRight: "2.5rem" }} />
                <button type="button" onClick={f.toggle} style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#9B978F" }}
                  className="hover:text-[#1A1A18] transition-colors">
                  {f.sh ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          ))}
          {pass.new && pass.confirm && pass.new !== pass.confirm && <p style={{ fontSize: "0.75rem", color: "#6B6760" }}>Parollar mos kelmadi</p>}
          <button onClick={savePassword} disabled={wSaving} className="btn-neo-light gap-2">
            <Lock className="h-4 w-4" />{wSaving ? "O&apos;zgartirilmoqda..." : "Parolni o&apos;zgartirish"}
          </button>
        </div>
      </div>

      {/* App info */}
      <div className="neo-card" style={{ padding: "1rem 1.25rem" }}>
        <div className="flex items-center gap-3">
          <div style={{ width: 40, height: 40, background: "#1A1A18", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Building2 className="h-5 w-5 text-white" />
          </div>
          <div>
            <p style={{ fontWeight: 600, color: "#1A1A18", fontSize: "0.875rem", fontFamily: "'Playfair Display', Georgia, serif" }}>Arxitektor Kundaligi</p>
            <p style={{ fontSize: "0.72rem", color: "#9B978F" }}>v1.0.0 · Next.js 14 + Prisma + SQLite</p>
          </div>
        </div>
        <div style={{ height: "1px", background: "#E8E4DC", margin: "0.875rem 0" }}/>
        <p style={{ fontSize: "0.75rem", color: "#9B978F" }}>Professional arxitektorlar uchun to&apos;liq bepul, offline ishlaydigan boshqaruv platformasi. Hech qanday tashqi API yoki pullik servis ishlatilmaydi.</p>
      </div>
    </div>
  )
}
