"use client"
import { useState, useEffect, useCallback } from "react"
import { Plus, CheckSquare, Trash2, Edit, GripVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { cn, formatDate, TASK_PRIORITIES, TASK_STATUSES } from "@/lib/utils"

interface Task {
  id:string; title:string; description:string|null
  deadline:string|null; priority:string; status:string; order:number
  project: { id:string; name:string } | null
}

const COLS = [
  { key:"TODO",        label:"Bajarilmagan", dotColor:"bg-slate-400",  bg:"bg-slate-50 dark:bg-slate-900/40" },
  { key:"IN_PROGRESS", label:"Jarayonda",    dotColor:"bg-blue-500",   bg:"bg-blue-50 dark:bg-blue-900/20" },
  { key:"DONE",        label:"Bajarildi",    dotColor:"bg-green-500",  bg:"bg-green-50 dark:bg-green-900/20" },
]

const EMPTY = { title:"", description:"", deadline:"", priority:"MEDIUM", status:"TODO", projectId:"" }

export default function TasksPage() {
  const [tasks,    setTasks]    = useState<Task[]>([])
  const [projects, setProjects] = useState<{ id:string; name:string }[]>([])
  const [loading,  setLoading]  = useState(true)
  const [open,     setOpen]     = useState(false)
  const [editing,  setEditing]  = useState<Task|null>(null)
  const [form,     setForm]     = useState(EMPTY)
  const [saving,   setSaving]   = useState(false)
  const [dragOver, setDragOver] = useState<string|null>(null)
  const { toast } = useToast()

  const load = useCallback(async () => {
    setLoading(true)
    setTasks(await fetch("/api/tasks").then(r => r.json()))
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])
  useEffect(() => { fetch("/api/projects").then(r => r.json()).then(d => setProjects(d.map((p:any) => ({ id:p.id, name:p.name })))) }, [])

  const openCreate = (status = "TODO") => { setEditing(null); setForm({ ...EMPTY, status }); setOpen(true) }
  const openEdit   = (t: Task) => {
    setEditing(t)
    setForm({ title:t.title, description:t.description??"", deadline: t.deadline ? t.deadline.split("T")[0] : "",
      priority:t.priority, status:t.status, projectId:t.project?.id??"" })
    setOpen(true)
  }

  const save = async () => {
    if (!form.title.trim()) return toast({ variant:"destructive", title:"Vazifa nomi kiritilishi shart" })
    setSaving(true)
    try {
      const res = await fetch(editing ? `/api/tasks/${editing.id}` : "/api/tasks", {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type":"application/json" },
        body: JSON.stringify({ ...form, projectId: form.projectId || null, deadline: form.deadline || null }),
      })
      if (!res.ok) throw new Error()
      toast({ title: editing ? "Yangilandi" : "Yaratildi" }); setOpen(false); load()
    } catch { toast({ variant:"destructive", title:"Xatolik" }) }
    finally { setSaving(false) }
  }

  const del = async (id: string) => {
    await fetch(`/api/tasks/${id}`, { method:"DELETE" })
    toast({ title:"O'chirildi" }); load()
  }

  const changeStatus = async (id: string, status: string) => {
    await fetch(`/api/tasks/${id}`, { method:"PUT", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ status }) })
    load()
  }

  const onDragStart = (e: React.DragEvent, id: string) => e.dataTransfer.setData("taskId", id)
  const onDrop = async (e: React.DragEvent, status: string) => {
    e.preventDefault(); setDragOver(null)
    const id = e.dataTransfer.getData("taskId")
    const task = tasks.find(t => t.id === id)
    if (!task || task.status === status) return
    await changeStatus(id, status)
  }

  const colTasks  = (key: string) => tasks.filter(t => t.status === key)
  const done      = tasks.filter(t => t.status === "DONE").length
  const progress  = tasks.length ? Math.round((done / tasks.length) * 100) : 0

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-arch">Vazifalar — Kanban</h2>
          <p className="text-sm" style={{ color: "#9B978F" }}>{tasks.length} ta vazifa · {progress}% bajarildi</p>
        </div>
        <button onClick={() => openCreate()} className="btn-neo-dark gap-2"><Plus className="h-4 w-4" />Yangi Vazifa</button>
      </div>

      {tasks.length > 0 && (
        <div className="space-y-1">
          <div className="h-1.5 progress-neo">
            <div className="progress-neo-bar" style={{ width:`${progress}%` }} />
          </div>
          <p style={{ fontSize: "0.72rem", color: "#9B978F" }}>{done}/{tasks.length} bajarildi</p>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-3 gap-4">{[1,2,3].map(i => <div key={i} className="h-64 skeleton-neo" />)}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {COLS.map(col => (
            <div key={col.key}
              className="kanban-neo"
              style={{
                padding: "1rem",
                minHeight: 420,
                border: dragOver === col.key ? "2px solid #C8A96E" : "1px solid #E8E4DC",
                borderTop: "2px solid #C8A96E",
              }}
              onDragOver={e => { e.preventDefault(); setDragOver(col.key) }}
              onDragLeave={() => setDragOver(null)}
              onDrop={e => onDrop(e, col.key)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className={cn("h-2 w-2 rounded-full", col.dotColor)} />
                  <span style={{ fontWeight: 600, fontSize: "0.82rem", color: "#1A1A18" }}>{col.label}</span>
                  <span style={{
                    background: "#1A1A18", color: "#fff",
                    fontSize: "0.65rem", fontWeight: 700, padding: "0.1rem 0.45rem",
                  }}>{colTasks(col.key).length}</span>
                </div>
                <button style={{ background: "none", border: "1px solid #E8E4DC", cursor: "pointer", padding: "3px", color: "#9B978F" }}
                  onClick={() => openCreate(col.key)}
                  className="hover:border-[#C8A96E] hover:text-[#1A1A18] transition-colors">
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="space-y-2">
                {colTasks(col.key).map(task => {
                  const pr = TASK_PRIORITIES[task.priority as keyof typeof TASK_PRIORITIES]
                  const overdue = task.deadline && new Date(task.deadline) < new Date() && task.status !== "DONE"
                  return (
                    <div key={task.id} draggable onDragStart={e => onDragStart(e, task.id)}
                      className="task-neo group cursor-grab active:cursor-grabbing">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-1.5 flex-1 min-w-0">
                          <GripVertical className="h-4 w-4 mt-0.5 flex-shrink-0 opacity-30 group-hover:opacity-60" style={{ color: "#9B978F" }} />
                          <p style={{
                            fontSize: "0.8rem",
                            fontWeight: 500,
                            color: task.status === "DONE" ? "#9B978F" : "#1A1A18",
                            lineHeight: 1.35,
                            textDecoration: task.status === "DONE" ? "line-through" : "none",
                          }}>{task.title}</p>
                        </div>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                          <button onClick={() => openEdit(task)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9B978F" }}
                            className="hover:text-[#1A1A18] transition-colors"><Edit className="h-3.5 w-3.5" /></button>
                          <button onClick={() => del(task.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9B978F" }}
                            className="hover:text-red-600 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
                        </div>
                      </div>
                      {task.description && <p style={{ fontSize: "0.72rem", color: "#9B978F", marginTop: "0.25rem", marginLeft: "1.25rem" }} className="line-clamp-2">{task.description}</p>}
                      <div className="flex items-center gap-2 mt-2 ml-5 flex-wrap">
                        <span style={{
                          fontSize: "0.62rem", padding: "0.1rem 0.45rem",
                          background: "#F5F3EE", border: "1px solid #E8E4DC", color: "#6B6760",
                        }}>{pr?.label}</span>
                        {task.deadline && <span style={{ fontSize: "0.7rem", color: overdue ? "#1A1A18" : "#9B978F", fontWeight: overdue ? 500 : 400 }}>{overdue ? "⚠️ " : "📅 "}{formatDate(task.deadline)}</span>}
                      </div>
                      {task.project && <p style={{ fontSize: "0.7rem", color: "#9B978F", marginTop: "0.375rem", marginLeft: "1.25rem" }} className="truncate">📐 {task.project.name}</p>}
                      <div className="flex gap-1 mt-2 ml-5 opacity-0 group-hover:opacity-100 transition-opacity">
                        {COLS.filter(c => c.key !== task.status).map(c => (
                          <button key={c.key} onClick={() => changeStatus(task.id, c.key)}
                            style={{ fontSize: "0.68rem", padding: "0.15rem 0.5rem", background: "#F5F3EE", border: "1px solid #E8E4DC", cursor: "pointer", color: "#6B6760" }}
                            className="hover:bg-[#1A1A18] hover:text-white hover:border-[#1A1A18] transition-colors">→ {c.label}</button>
                        ))}
                      </div>
                    </div>
                  )
                })}
                {colTasks(col.key).length === 0 && (
                  <div onClick={() => openCreate(col.key)} style={{ textAlign: "center", padding: "2.5rem 0", cursor: "pointer", color: "#9B978F" }}
                    className="hover:bg-[#FAFAF8] transition-colors rounded">
                    <CheckSquare className="h-8 w-8 mx-auto mb-2 opacity-20" />
                    <p style={{ fontSize: "0.75rem" }}>Vazifa yo&apos;q</p>
                    <p style={{ fontSize: "0.7rem", opacity: 0.7 }}>+ Qo&apos;shish</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>{editing ? "Vazifani tahrirlash" : "Yangi Vazifa"}</DialogTitle><DialogDescription>Vazifa ma'lumotlarini kiriting</DialogDescription></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5"><Label>Nomi *</Label><Input placeholder="Vazifa nomi..." value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} /></div>
            <div className="space-y-1.5"><Label>Tavsif</Label><Textarea rows={2} placeholder="Qo'shimcha ma'lumot..." value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Prioritet</Label>
                <Select value={form.priority} onValueChange={v => setForm(f => ({...f, priority:v}))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{Object.entries(TASK_PRIORITIES).map(([k,v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Holat</Label>
                <Select value={form.status} onValueChange={v => setForm(f => ({...f, status:v}))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{Object.entries(TASK_STATUSES).map(([k,v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5"><Label>Deadline</Label><Input type="date" value={form.deadline} onChange={e => setForm(f => ({...f, deadline: e.target.value}))} /></div>
            <div className="space-y-1.5"><Label>Loyiha (ixtiyoriy)</Label>
              <Select value={form.projectId} onValueChange={v => setForm(f => ({...f, projectId:v}))}>
                <SelectTrigger><SelectValue placeholder="Tanlang" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="">— Yo'q —</SelectItem>
                  {projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Bekor</Button>
            <Button onClick={save} disabled={saving}>{saving ? "Saqlanmoqda..." : editing ? "Saqlash" : "Yaratish"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
