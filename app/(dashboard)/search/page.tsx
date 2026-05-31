"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Search, FolderKanban, Users, BookOpen, CheckSquare } from "lucide-react"
import { cn, formatDate, PROJECT_STATUSES, TASK_PRIORITIES, TASK_STATUSES } from "@/lib/utils"

function useDebounce<T>(val: T, ms: number): T {
  const [dv, setDv] = useState(val)
  useEffect(() => { const t = setTimeout(() => setDv(val), ms); return () => clearTimeout(t) }, [val, ms])
  return dv
}

export default function SearchPage() {
  const [q,       setQ]       = useState("")
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const dq = useDebounce(q, 350)

  useEffect(() => {
    if (dq.length < 2) { setResults(null); return }
    setLoading(true)
    fetch(`/api/search?q=${encodeURIComponent(dq)}`).then(r => r.json()).then(d => { setResults(d); setLoading(false) })
  }, [dq])

  const total = results ? results.projects.length + results.clients.length + results.diaries.length + results.tasks.length : 0

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h2 className="text-xl font-bold text-arch mb-4">Global Qidiruv</h2>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5" style={{ color: "#9B978F" }} />
          {loading && <div className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 border-2 border-[#1A1A18] border-t-transparent rounded-full animate-spin" />}
          <input placeholder="Loyiha, mijoz, kundalik, vazifa..." value={q} onChange={e => setQ(e.target.value)}
            className="input-neo pl-12 pr-10" style={{ height: "3rem", fontSize: "1rem" }} autoFocus />
        </div>
        {q.length > 0 && q.length < 2 && <p style={{ fontSize: "0.72rem", color: "#9B978F", marginTop: "0.5rem" }}>Kamida 2 ta belgi kiriting</p>}
      </div>

      {results && q.length >= 2 && (
        <div>
          <p style={{ fontSize: "0.82rem", color: "#9B978F", marginBottom: "1rem" }}>&quot;{q}&quot; — {total} ta natija</p>
          {total === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 0", color: "#9B978F" }}>
              <Search className="h-12 w-12 mx-auto mb-3 opacity-20" />
              <p style={{ fontSize: "1rem", fontWeight: 500, color: "#6B6760" }}>Natija topilmadi</p>
              <p style={{ fontSize: "0.82rem", marginTop: "0.25rem" }}>Boshqa kalit so&apos;z bilan qidiring</p>
            </div>
          ) : (
            <div className="space-y-6">
              {results.projects.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <FolderKanban className="h-4 w-4" style={{ color: "#6B6760" }} />
                    <h3 style={{ fontWeight: 600, fontSize: "0.82rem", color: "#1A1A18" }}>Loyihalar</h3>
                    <span style={{ background: "#1A1A18", color: "#fff", fontSize: "0.65rem", padding: "0.1rem 0.4rem", fontWeight: 700 }}>{results.projects.length}</span>
                  </div>
                  <div className="space-y-2">
                    {results.projects.map((p: any) => {
                      const s = PROJECT_STATUSES[p.status as keyof typeof PROJECT_STATUSES]
                      return (
                        <Link key={p.id} href={`/projects/${p.id}`}>
                          <div className="flex items-center justify-between neo-card" style={{ padding: "0.75rem 1rem", cursor: "pointer" }}>
                            <div>
                              <p style={{ fontWeight: 500, fontSize: "0.875rem", color: "#1A1A18" }}>{p.name}</p>
                              <p style={{ fontSize: "0.72rem", color: "#9B978F" }}>{p.client?.name && `${p.client.name} · `}{p.address}</p>
                            </div>
                            <span style={{ fontSize: "0.62rem", padding: "0.15rem 0.5rem", background: "#F5F3EE", border: "1px solid #E8E4DC", color: "#6B6760", flexShrink: 0, marginLeft: "0.5rem" }}>{s?.label}</span>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </section>
              )}
              {results.clients.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="h-4 w-4" style={{ color: "#6B6760" }} />
                    <h3 style={{ fontWeight: 600, fontSize: "0.82rem", color: "#1A1A18" }}>Mijozlar</h3>
                    <span style={{ background: "#1A1A18", color: "#fff", fontSize: "0.65rem", padding: "0.1rem 0.4rem", fontWeight: 700 }}>{results.clients.length}</span>
                  </div>
                  <div className="space-y-2">
                    {results.clients.map((c: any) => (
                      <Link key={c.id} href={`/clients/${c.id}`}>
                        <div className="flex items-center gap-3 neo-card" style={{ padding: "0.75rem 1rem", cursor: "pointer" }}>
                          <div style={{ width: 36, height: 36, background: "#1A1A18", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <span style={{ color: "#fff", fontWeight: 700, fontSize: "0.75rem" }}>{c.name.slice(0,2).toUpperCase()}</span>
                          </div>
                          <div>
                            <p style={{ fontWeight: 500, fontSize: "0.875rem", color: "#1A1A18" }}>{c.name}</p>
                            <p style={{ fontSize: "0.72rem", color: "#9B978F" }}>{c.company && `${c.company} · `}{c.phone}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
              {results.diaries.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="h-4 w-4" style={{ color: "#6B6760" }} />
                    <h3 style={{ fontWeight: 600, fontSize: "0.82rem", color: "#1A1A18" }}>Kundaliklar</h3>
                    <span style={{ background: "#1A1A18", color: "#fff", fontSize: "0.65rem", padding: "0.1rem 0.4rem", fontWeight: 700 }}>{results.diaries.length}</span>
                  </div>
                  <div className="space-y-2">
                    {results.diaries.map((d: any) => (
                      <Link key={d.id} href={`/diary/${d.id}`}>
                        <div className="neo-card" style={{ padding: "0.75rem 1rem", cursor: "pointer" }}>
                          <div className="flex items-center justify-between">
                            <p style={{ fontWeight: 500, fontSize: "0.875rem", color: "#1A1A18" }}>{d.title}</p>
                            <p style={{ fontSize: "0.72rem", color: "#9B978F" }}>{formatDate(d.date)}</p>
                          </div>
                          {d.description && <p style={{ fontSize: "0.78rem", color: "#6B6760", marginTop: "0.25rem" }} className="line-clamp-1">{d.description}</p>}
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
              {results.tasks.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <CheckSquare className="h-4 w-4" style={{ color: "#6B6760" }} />
                    <h3 style={{ fontWeight: 600, fontSize: "0.82rem", color: "#1A1A18" }}>Vazifalar</h3>
                    <span style={{ background: "#1A1A18", color: "#fff", fontSize: "0.65rem", padding: "0.1rem 0.4rem", fontWeight: 700 }}>{results.tasks.length}</span>
                  </div>
                  <div className="space-y-2">
                    {results.tasks.map((t: any) => {
                      const pr = TASK_PRIORITIES[t.priority as keyof typeof TASK_PRIORITIES]
                      const st = TASK_STATUSES[t.status   as keyof typeof TASK_STATUSES]
                      return (
                        <Link key={t.id} href="/tasks">
                          <div className="flex items-center justify-between neo-card" style={{ padding: "0.75rem 1rem", cursor: "pointer" }}>
                            <div>
                              <p style={{ fontWeight: 500, fontSize: "0.875rem", color: t.status === "DONE" ? "#9B978F" : "#1A1A18", textDecoration: t.status === "DONE" ? "line-through" : "none" }}>{t.title}</p>
                              {t.project && <p style={{ fontSize: "0.72rem", color: "#9B978F" }}>📐 {t.project.name}</p>}
                            </div>
                            <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
                              <span style={{ fontSize: "0.62rem", padding: "0.1rem 0.4rem", background: "#F5F3EE", border: "1px solid #E8E4DC", color: "#6B6760" }}>{pr?.label}</span>
                              <span style={{ fontSize: "0.62rem", padding: "0.1rem 0.4rem", background: "#F5F3EE", border: "1px solid #E8E4DC", color: "#6B6760" }}>{st?.label}</span>
                            </div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      )}

      {!q && (
        <div style={{ textAlign: "center", padding: "5rem 0", color: "#9B978F" }}>
          <Search className="h-16 w-16 mx-auto mb-4 opacity-20" />
          <p style={{ fontSize: "1rem", fontWeight: 500, color: "#6B6760" }}>Nima qidirmoqchisiz?</p>
          <p style={{ fontSize: "0.82rem", marginTop: "0.25rem" }}>Loyiha, mijoz, kundalik yoki vazifa nomini yozing</p>
        </div>
      )}
    </div>
  )
}
