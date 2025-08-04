
import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Trash2, PlusCircle, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true;
  });

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-4">📝 Modern ToDo App</h1>
      <div className="flex gap-2 mb-4">
        <Input 
          placeholder="Add new task..." 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          onKeyDown={(e) => e.key === 'Enter' && addTask()} 
        />
        <Button onClick={addTask}><PlusCircle className="mr-2" />Add</Button>
      </div>

      <div className="flex justify-between mb-4">
        <Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")}>All</Button>
        <Button variant={filter === "active" ? "default" : "outline"} onClick={() => setFilter("active")}>Active</Button>
        <Button variant={filter === "completed" ? "default" : "outline"} onClick={() => setFilter("completed")}>Completed</Button>
      </div>

      <div className="space-y-2">
        {filteredTasks.map(task => (
          <motion.div 
            key={task.id} 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -10 }}
          >
            <Card className="flex items-center justify-between p-3">
              <div className="flex items-center gap-3">
                <Checkbox checked={task.completed} onCheckedChange={() => toggleTask(task.id)} />
                <span className={`text-lg ${task.completed ? 'line-through text-gray-400' : ''}`}>{task.text}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => deleteTask(task.id)}>
                <Trash2 className="text-red-500" />
              </Button>
            </Card>
          </motion.div>
        ))}

        {filteredTasks.length === 0 && (
          <p className="text-center text-gray-500">No tasks found.</p>
        )}
      </div>
    </div>
  );
}
