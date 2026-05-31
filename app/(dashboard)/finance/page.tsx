"use client"
import { useState, useEffect, useCallback } from "react"
import { TrendingUp, TrendingDown, DollarSign, Trash2, Plus } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { cn, formatDate, formatCurrency, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "@/lib/utils"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts"

const MONTHS = ["Yan","Fev","Mar","Apr","May","Iyu","Iyl","Avg","Sen","Okt","Noy","Dek"]
const MONTHS_FULL = ["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"]

export default function FinancePage() {
  const [incomes,  setIncomes]  = useState<any[]>([])
  const [expenses, setExpenses] = useState<any[]>([])
  const [projects, setProjects] = useState<any[]>([])
  const [clients,  setClients]  = useState<any[]>([])
  const [loading,  setLoading]  = useState(true)
  const [year,     setYear]     = useState(new Date().getFullYear())
  const [month,    setMonth]    = useState<number|null>(null)
  const [incOpen,  setIncOpen]  = useState(false)
  const [expOpen,  setExpOpen]  = useState(false)
  const [saving,   setSaving]   = useState(false)
  const { toast } = useToast()

  const [incForm, setIncForm] = useState({ date: new Date().toISOString().split("T")[0], amount:"", description:"", category:"PROJECT_PAYMENT", projectId:"", clientId:"" })
  const [expForm, setExpForm] = useState({ date: new Date().toISOString().split("T")[0], amount:"", description:"", category:"OTHER" })

  const load = useCallback(async () => {
    setLoading(true)
    const p = month ? `year=${year}&month=${month}` : `year=${year}`
    const [inc, exp] = await Promise.all([fetch(`/api/finance/income?${p}`).then(r => r.json()), fetch(`/api/finance/expense?${p}`).then(r => r.json())])
    setIncomes(inc); setExpenses(exp); setLoading(false)
  }, [year, month])

  useEffect(() => { load() }, [load])
  useEffect(() => {
    fetch("/api/projects").then(r => r.json()).then(d => setProjects(d.map((p:any) => ({id:p.id,name:p.name}))))
    fetch("/api/clients").then(r => r.json()).then(d => setClients(d.map((c:any) => ({id:c.id,name:c.name}))))
  }, [])

  const totalIncome  = incomes.reduce((s,i) => s + i.amount, 0)
  const totalExpense = expenses.reduce((s,e) => s + e.amount, 0)
  const profit       = totalIncome - totalExpense

  const addIncome = async () => {
    if (!incForm.amount) return toast({ variant:"destructive", title:"Summa kiritilishi shart" })
    setSaving(true)
    try {
      await fetch("/api/finance/income", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ ...incForm, amount: +incForm.amount, projectId: incForm.projectId||null, clientId: incForm.clientId||null }) })
      toast({ title:"Daromad qo'shildi" }); setIncOpen(false); load()
    } catch { toast({ variant:"destructive", title:"Xatolik" }) }
    finally { setSaving(false) }
  }

  const addExpense = async () => {
    if (!expForm.amount) return toast({ variant:"destructive", title:"Summa kiritilishi shart" })
    setSaving(true)
    try {
      await fetch("/api/finance/expense", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ ...expForm, amount: +expForm.amount }) })
      toast({ title:"Xarajat qo'shildi" }); setExpOpen(false); load()
    } catch { toast({ variant:"destructive", title:"Xatolik" }) }
    finally { setSaving(false) }
  }

  const chartData = !month ? MONTHS.map((m,i) => ({
    month: m,
    daromad:  incomes.filter(x  => new Date(x.date).getMonth()===i).reduce((s,x)=>s+x.amount,0),
    xarajat: expenses.filter(x  => new Date(x.date).getMonth()===i).reduce((s,x)=>s+x.amount,0),
  })) : []

  const years = [year-1, year, year+1]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-arch">Moliya</h2>
          <p className="text-sm" style={{ color: "#9B978F" }}>{month ? MONTHS_FULL[month-1] : year} yil</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setExpOpen(true)} className="btn-neo-light gap-1.5" style={{ color: "#6B6760" }}>
            <TrendingDown className="h-4 w-4" />Xarajat
          </button>
          <button onClick={() => setIncOpen(true)} className="btn-neo-dark gap-1.5">
            <TrendingUp className="h-4 w-4" />Daromad
          </button>
        </div>
      </div>

      {/* Period */}
      <div className="flex items-center gap-2 flex-wrap">
        <Select value={String(year)} onValueChange={v => setYear(+v)}>
          <SelectTrigger className="w-24 h-9"><SelectValue /></SelectTrigger>
          <SelectContent>{years.map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}</SelectContent>
        </Select>
        <button onClick={() => setMonth(null)}
          style={{
            padding: "0.375rem 0.75rem", fontSize: "0.82rem", fontWeight: 500, cursor: "pointer",
            border: "1px solid", borderColor: !month ? "#1A1A18" : "#E8E4DC",
            background: !month ? "#1A1A18" : "transparent", color: !month ? "#fff" : "#6B6760",
          }}
          className={!month ? "" : "hover:bg-[#F5F3EE] transition-colors"}>Yil</button>
        {MONTHS_FULL.map((m,i) => (
          <button key={i} onClick={() => setMonth(month === i+1 ? null : i+1)}
            style={{
              padding: "0.375rem 0.625rem", fontSize: "0.78rem", fontWeight: 500, cursor: "pointer",
              border: "1px solid", borderColor: month===i+1 ? "#1A1A18" : "#E8E4DC",
              background: month===i+1 ? "#1A1A18" : "transparent", color: month===i+1 ? "#fff" : "#6B6760",
            }}
            className={month !== i+1 ? "hover:bg-[#F5F3EE] transition-colors" : ""}>
            {MONTHS[i]}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-neo">
          <div className="flex items-center justify-between">
            <div>
              <p style={{ fontSize: "0.72rem", color: "#9B978F", marginBottom: "0.375rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>Daromad</p>
              <p style={{ fontSize: "1.6rem", fontWeight: 700, color: "#1A1A18", fontFamily: "'Playfair Display', Georgia, serif" }}>{formatCurrency(totalIncome)}</p>
            </div>
            <div style={{ width: 40, height: 40, background: "#F5F3EE", border: "1px solid #E8E4DC", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <TrendingUp className="h-5 w-5" style={{ color: "#6B6760" }} />
            </div>
          </div>
        </div>
        <div className="stat-neo">
          <div className="flex items-center justify-between">
            <div>
              <p style={{ fontSize: "0.72rem", color: "#9B978F", marginBottom: "0.375rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>Xarajat</p>
              <p style={{ fontSize: "1.6rem", fontWeight: 700, color: "#1A1A18", fontFamily: "'Playfair Display', Georgia, serif" }}>{formatCurrency(totalExpense)}</p>
            </div>
            <div style={{ width: 40, height: 40, background: "#F5F3EE", border: "1px solid #E8E4DC", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <TrendingDown className="h-5 w-5" style={{ color: "#6B6760" }} />
            </div>
          </div>
        </div>
        <div className="stat-neo">
          <div className="flex items-center justify-between">
            <div>
              <p style={{ fontSize: "0.72rem", color: "#9B978F", marginBottom: "0.375rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>Sof foyda</p>
              <p style={{ fontSize: "1.6rem", fontWeight: 700, color: "#1A1A18", fontFamily: "'Playfair Display', Georgia, serif" }}>{profit >= 0 ? "+" : ""}{formatCurrency(profit)}</p>
            </div>
            <div style={{ width: 40, height: 40, background: "#F5F3EE", border: "1px solid #E8E4DC", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <DollarSign className="h-5 w-5" style={{ color: "#6B6760" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      {!month && chartData.some(d => d.daromad > 0 || d.xarajat > 0) && (
        <div className="neo-card" style={{ padding: "1.25rem" }}>
          <p style={{ fontSize: "0.7rem", letterSpacing: "0.1em", color: "#9B978F", textTransform: "uppercase", marginBottom: "1rem" }}>{year} yil — Oylik tahlil</p>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <XAxis dataKey="month" tick={{ fontSize:12, fill: "#6B6760" }} />
              <YAxis tick={{ fontSize:11, fill: "#9B978F" }} tickFormatter={v => (v/1000000).toFixed(0)+"M"} />
              <Tooltip formatter={(v:number) => formatCurrency(v)} contentStyle={{ background: "#fff", border: "1px solid #E8E4DC", borderRadius: "1px" }} />
              <Legend />
              <Bar dataKey="daromad" fill="#1A1A18" radius={[2,2,0,0]} />
              <Bar dataKey="xarajat" fill="#C8A96E" radius={[2,2,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Tabs */}
      <div>
        <div style={{ display: "flex", borderBottom: "2px solid #C8A96E", marginBottom: "1rem" }}>
          {["income", "expense"].map((tab) => (
            <button key={tab} id={`tab-${tab}`}
              onClick={() => { document.querySelectorAll("[data-tab-content]").forEach(el => (el as HTMLElement).style.display = "none"); const c = document.getElementById(`tab-content-${tab}`); if(c) c.style.display = "block"; document.querySelectorAll("[id^='tab-']").forEach(btn => { (btn as HTMLElement).style.borderBottom = "none"; (btn as HTMLElement).style.color = "#6B6760"; (btn as HTMLElement).style.background = "transparent"; }); (document.getElementById(`tab-${tab}`) as HTMLElement).style.borderBottom = "2px solid #1A1A18"; (document.getElementById(`tab-${tab}`) as HTMLElement).style.color = "#1A1A18"; }}
              style={{
                padding: "0.625rem 1.25rem", fontSize: "0.82rem", fontWeight: 500, cursor: "pointer",
                border: "none", borderBottom: tab === "income" ? "2px solid #1A1A18" : "none",
                background: "transparent",
                color: tab === "income" ? "#1A1A18" : "#6B6760",
                marginBottom: "-2px",
              }}>
              {tab === "income" ? `Daromadlar (${incomes.length})` : `Xarajatlar (${expenses.length})`}
            </button>
          ))}
        </div>
        <div id="tab-content-income" data-tab-content style={{ display: "block" }}>
          <div className="neo-card" style={{ padding: "1rem" }}>
            {loading ? <div className="h-24 skeleton-neo" /> : incomes.length === 0 ? <p style={{ textAlign: "center", color: "#9B978F", padding: "2rem 0", fontSize: "0.875rem" }}>Daromad yozuvi yo&apos;q</p> :
              <div className="space-y-2">
                {incomes.map((inc:any) => (
                  <div key={inc.id} className="flex items-center justify-between group" style={{ padding: "0.75rem", background: "#FAFAF8", border: "1px solid #E8E4DC" }}>
                    <div className="flex items-center gap-3">
                      <div style={{ width: 36, height: 36, background: "#1A1A18", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <TrendingUp className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p style={{ fontSize: "0.875rem", fontWeight: 500, color: "#1A1A18" }}>{inc.description || "Daromad"}</p>
                        <p style={{ fontSize: "0.72rem", color: "#9B978F" }}>{formatDate(inc.date)}{inc.project ? ` · ${inc.project.name}` : ""}{inc.client ? ` · ${inc.client.name}` : ""}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span style={{ fontWeight: 700, color: "#1A1A18" }}>+{formatCurrency(inc.amount)}</span>
                      <button onClick={async () => { await fetch(`/api/finance/income/${inc.id}`, {method:"DELETE"}); load() }}
                        style={{ background: "none", border: "none", cursor: "pointer", color: "#9B978F", opacity: 0 }}
                        className="group-hover:opacity-100 transition-opacity hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            }
          </div>
        </div>
        <div id="tab-content-expense" data-tab-content style={{ display: "none" }}>
          <div className="neo-card" style={{ padding: "1rem" }}>
            {loading ? <div className="h-24 skeleton-neo" /> : expenses.length === 0 ? <p style={{ textAlign: "center", color: "#9B978F", padding: "2rem 0", fontSize: "0.875rem" }}>Xarajat yozuvi yo&apos;q</p> :
              <div className="space-y-2">
                {expenses.map((exp:any) => (
                  <div key={exp.id} className="flex items-center justify-between group" style={{ padding: "0.75rem", background: "#FAFAF8", border: "1px solid #E8E4DC" }}>
                    <div className="flex items-center gap-3">
                      <div style={{ width: 36, height: 36, background: "#6B6760", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <TrendingDown className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p style={{ fontSize: "0.875rem", fontWeight: 500, color: "#1A1A18" }}>{exp.description || "Xarajat"}</p>
                        <p style={{ fontSize: "0.72rem", color: "#9B978F" }}>{formatDate(exp.date)}{exp.category ? ` · ${EXPENSE_CATEGORIES[exp.category]||exp.category}` : ""}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span style={{ fontWeight: 700, color: "#6B6760" }}>-{formatCurrency(exp.amount)}</span>
                      <button onClick={async () => { await fetch(`/api/finance/expense/${exp.id}`, {method:"DELETE"}); load() }}
                        style={{ background: "none", border: "none", cursor: "pointer", color: "#9B978F", opacity: 0 }}
                        className="group-hover:opacity-100 transition-opacity hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            }
          </div>
        </div>
      </div>

      {/* Income Dialog */}
      <Dialog open={incOpen} onOpenChange={setIncOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Daromad qo'shish</DialogTitle><DialogDescription>To'lov ma'lumotlarini kiriting</DialogDescription></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Sana *</Label><Input type="date" value={incForm.date} onChange={e => setIncForm(f => ({...f, date:e.target.value}))} /></div>
              <div className="space-y-1.5"><Label>Summa *</Label><Input type="number" placeholder="0" value={incForm.amount} onChange={e => setIncForm(f => ({...f, amount:e.target.value}))} /></div>
            </div>
            <div className="space-y-1.5"><Label>Kategoriya</Label>
              <Select value={incForm.category} onValueChange={v => setIncForm(f => ({...f, category:v}))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{Object.entries(INCOME_CATEGORIES).map(([k,v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5"><Label>Tavsif</Label><Input placeholder="To'lov maqsadi..." value={incForm.description} onChange={e => setIncForm(f => ({...f, description:e.target.value}))} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Loyiha</Label>
                <Select value={incForm.projectId} onValueChange={v => setIncForm(f => ({...f, projectId:v}))}>
                  <SelectTrigger><SelectValue placeholder="Tanlang" /></SelectTrigger>
                  <SelectContent><SelectItem value="">— Yo'q —</SelectItem>{projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Mijoz</Label>
                <Select value={incForm.clientId} onValueChange={v => setIncForm(f => ({...f, clientId:v}))}>
                  <SelectTrigger><SelectValue placeholder="Tanlang" /></SelectTrigger>
                  <SelectContent><SelectItem value="">— Yo'q —</SelectItem>{clients.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setIncOpen(false)}>Bekor</Button><Button onClick={addIncome} disabled={saving}>{saving?"Saqlanmoqda...":"Qo'shish"}</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Expense Dialog */}
      <Dialog open={expOpen} onOpenChange={setExpOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Xarajat qo'shish</DialogTitle><DialogDescription>Xarajat ma'lumotlarini kiriting</DialogDescription></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Sana *</Label><Input type="date" value={expForm.date} onChange={e => setExpForm(f => ({...f, date:e.target.value}))} /></div>
              <div className="space-y-1.5"><Label>Summa *</Label><Input type="number" placeholder="0" value={expForm.amount} onChange={e => setExpForm(f => ({...f, amount:e.target.value}))} /></div>
            </div>
            <div className="space-y-1.5"><Label>Kategoriya</Label>
              <Select value={expForm.category} onValueChange={v => setExpForm(f => ({...f, category:v}))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{Object.entries(EXPENSE_CATEGORIES).map(([k,v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5"><Label>Tavsif</Label><Input placeholder="Xarajat maqsadi..." value={expForm.description} onChange={e => setExpForm(f => ({...f, description:e.target.value}))} /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setExpOpen(false)}>Bekor</Button><Button variant="destructive" onClick={addExpense} disabled={saving}>{saving?"Saqlanmoqda...":"Qo'shish"}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
