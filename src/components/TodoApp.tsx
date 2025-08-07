'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TodoItem } from '@/components/TodoItem';
import { TodoStats } from '@/components/TodoStats';
import { useTodos } from '@/hooks/useTodos';
import { Plus } from 'lucide-react';

export function TodoApp() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputValue.trim()) {
      setError('Please enter a todo item');
      return;
    }

    if (inputValue.trim().length > 100) {
      setError('Todo item must be less than 100 characters');
      return;
    }

    addTodo(inputValue.trim());
    setInputValue('');
    setError('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (error) {
      setError('');
    }
  };

  return (
    <div className="todo-container">
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="todo-header">
          <CardTitle className="todo-title">Todo App</CardTitle>
          <p className="todo-subtitle">Stay organized and get things done</p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Add Todo Form */}
          <form onSubmit={handleSubmit} className="todo-form">
            <div className="flex gap-2">
              <div className="flex-1">
                <Input
                  type="text"
                  value={inputValue}
                  onChange={handleInputChange}
                  placeholder="What needs to be done?"
                  className={`todo-input ${error ? 'border-red-500 focus:border-red-500' : ''}`}
                  maxLength={100}
                />
                {error && (
                  <p className="text-sm text-red-500 mt-1">{error}</p>
                )}
              </div>
              <Button 
                type="submit" 
                className="px-4"
                disabled={!inputValue.trim()}
              >
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            </div>
          </form>

          {/* Todo Stats */}
          <TodoStats todos={todos} />

          {/* Todo List */}
          <div className="todo-list">
            {todos.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p className="text-lg mb-2">No todos yet</p>
                <p className="text-sm">Add your first todo above to get started!</p>
              </div>
            ) : (
              <div className="space-y-2">
                {todos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                  />
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default TodoApp;