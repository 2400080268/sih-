
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ListTodo, BookOpenCheck, CalendarClock, Plus } from 'lucide-react';
import { format } from 'date-fns';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import type { Deadline, Subject } from '@/services/dashboard';

type TodoItem = {
  id: string;
  text: string;
  completed: boolean;
};

type DashboardClientProps = {
  deadlines: Deadline[];
  subjects: Subject[];
};

export function DashboardClient({ deadlines, subjects }: DashboardClientProps) {
  const [todos, setTodos] = useState<TodoItem[]>([
    { id: 'todo-1', text: 'Finish MATH201 Assignment', completed: false },
    { id: 'todo-2', text: 'Prepare for CS303 quiz', completed: false },
    { id: 'todo-3', text: 'Buy new notebook', completed: true },
  ]);
  const [newTodo, setNewTodo] = useState('');

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    const newId = `todo-${Date.now()}`;
    setTodos([...todos, { id: newId, text: newTodo, completed: false }]);
    setNewTodo('');
  };

  const handleToggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };
  
  const cardStyle = "border-border/80 shadow-lg shadow-black/20 hover:border-primary/50 transition-all duration-300";

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className={cardStyle}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Upcoming Deadlines</CardTitle>
          <CalendarClock className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {deadlines.map((item) => (
              <div key={item.id} className="flex items-start justify-between">
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">
                  {format(new Date(item.due), 'MMM dd')}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className={cardStyle}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Your Subjects</CardTitle>
          <BookOpenCheck className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {subjects.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-md bg-secondary/50 p-3"
              >
                <p className="font-semibold">{item.name}</p>
                <p className="text-xs font-mono text-muted-foreground">{item.code}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className={cardStyle}>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center justify-between text-sm font-medium">
            <span>To-Do List</span>
            <ListTodo className="h-4 w-4 text-primary" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <form onSubmit={handleAddTodo} className="flex gap-2">
              <Input
                placeholder="Add a new task..."
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                className="h-9"
              />
              <Button type="submit" size="icon" className="h-9 w-9 flex-shrink-0">
                <Plus className="h-4 w-4" />
                <span className="sr-only">Add task</span>
              </Button>
            </form>
            <div className="space-y-2 pt-2">
              {todos.map((todo) => (
                <div key={todo.id} className="flex items-center gap-3 rounded-md bg-secondary/50 p-2.5">
                  <Checkbox
                    id={todo.id}
                    checked={todo.completed}
                    onCheckedChange={() => handleToggleTodo(todo.id)}
                  />
                  <Label
                    htmlFor={todo.id}
                    className={`flex-grow text-sm ${
                      todo.completed ? 'text-muted-foreground line-through' : 'font-medium'
                    }`}
                  >
                    {todo.text}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
