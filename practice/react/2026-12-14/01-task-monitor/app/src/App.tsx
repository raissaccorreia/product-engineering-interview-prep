import React, { useState, useMemo } from "react"
import tasks from "../public/tasks.json"

export type Task = {
   id: number
   title: string
   status: "open" | "done"
}

export default function App() {
  const [search, setSearch] = useState<string>("")
  
  const searchResult = useMemo(() => {
     return tasks.filter(t => t.title.includes(search))
  }, [search])
  
  return (
     <main>
        <h1>Task monitor</h1>
        <input
           id="search"
           name="search"
           value={search}
           onChange={(e) => setSearch(e.currentTarget.value)}
        />
        {searchResult.length == 0 && <p>Nenhuma tarefa corresponde a busca</p>}
        {searchResult.map((t: Task) => {
           return (
           <>
              <p>{t.title}</p>
              <p>{t.status}</p>
           </>
          )}
        )}
     </main>
 )
}
