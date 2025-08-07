'use client';

import { useState, useCallback, useEffect } from 'react';
import { Todo, TodoInput, TodoUpdate, UseTodosReturn, TODO_STATUS } from '@/types/todo';
import { generateId, isValidText, storage } from '@/lib/utils';

const STORAGE_KEY = 'todos';

/**
 * Custom hook for managing todo state and operations
 * Provides CRUD operations, filtering, and persistence
 */
export function useTodos(): UseTodosReturn {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load todos from localStorage on mount
  useEffect(() => {
    try {
      const savedTodos = storage.getItem(STORAGE_KEY);
      if (savedTodos) {
        const parsedTodos = JSON.parse(savedTodos) as Todo[];
        setTodos(parsedTodos);
      }
    } catch (err) {
      console.error('Failed to load todos from storage:', err);
      setError('Failed to load saved todos');
    } finally {
      setLoading(false);
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    if (!loading) {
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(todos));
      } catch (err) {
        console.error('Failed to save todos to storage:', err);
        setError('Failed to save todos');
      }
    }
  }, [todos, loading]);

  /**
   * Add a new todo
   */
  const addTodo = useCallback((input: TodoInput) => {
    try {
      setError(null);
      
      if (!isValidText(input.text)) {
        throw new Error('Todo text cannot be empty');
      }

      const newTodo: Todo = {
        id: generateId(),
        text: input.text.trim(),
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      setTodos(prev => [...prev, newTodo]);
      return newTodo;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add todo';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, []);

  /**
   * Update an existing todo
   */
  const updateTodo = useCallback((id: string, updates: TodoUpdate) => {
    try {
      setError(null);

      setTodos(prev => prev.map(todo => {
        if (todo.id === id) {
          const updatedTodo = {
            ...todo,
            ...updates,
            updatedAt: new Date(),
          };

          // Validate text if it's being updated
          if (updates.text !== undefined && !isValidText(updates.text)) {
            throw new Error('Todo text cannot be empty');
          }

          return updatedTodo;
        }
        return todo;
      }));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update todo';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, []);

  /**
   * Delete a todo
   */
  const deleteTodo = useCallback((id: string) => {
    try {
      setError(null);
      setTodos(prev => prev.filter(todo => todo.id !== id));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete todo';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, []);

  /**
   * Toggle todo completion status
   */
  const toggleTodo = useCallback((id: string) => {
    updateTodo(id, { completed: !todos.find(todo => todo.id === id)?.completed });
  }, [todos, updateTodo]);

  /**
   * Clear all completed todos
   */
  const clearCompleted = useCallback(() => {
    try {
      setError(null);
      setTodos(prev => prev.filter(todo => !todo.completed));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to clear completed todos';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, []);

  /**
   * Clear all todos
   */
  const clearAll = useCallback(() => {
    try {
      setError(null);
      setTodos([]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to clear all todos';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, []);

  /**
   * Mark all todos as completed or incomplete
   */
  const toggleAll = useCallback((completed: boolean) => {
    try {
      setError(null);
      setTodos(prev => prev.map(todo => ({
        ...todo,
        completed,
        updatedAt: new Date(),
      })));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to toggle all todos';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, []);

  /**
   * Get filtered todos based on status
   */
  const getFilteredTodos = useCallback((filter: 'all' | 'active' | 'completed' = 'all') => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }, [todos]);

  /**
   * Get todo statistics
   */
  const getStats = useCallback(() => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const pending = total - completed;
    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      completed,
      pending,
      completionPercentage,
    };
  }, [todos]);

  /**
   * Search todos by text
   */
  const searchTodos = useCallback((query: string) => {
    if (!query.trim()) return todos;
    
    const lowercaseQuery = query.toLowerCase();
    return todos.filter(todo => 
      todo.text.toLowerCase().includes(lowercaseQuery)
    );
  }, [todos]);

  /**
   * Sort todos by various criteria
   */
  const sortTodos = useCallback((sortBy: 'createdAt' | 'updatedAt' | 'text' | 'completed', order: 'asc' | 'desc' = 'desc') => {
    return [...todos].sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'createdAt':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
        case 'updatedAt':
          comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
          break;
        case 'text':
          comparison = a.text.localeCompare(b.text);
          break;
        case 'completed':
          comparison = Number(a.completed) - Number(b.completed);
          break;
        default:
          return 0;
      }

      return order === 'asc' ? comparison : -comparison;
    });
  }, [todos]);

  /**
   * Find a todo by ID
   */
  const findTodo = useCallback((id: string) => {
    return todos.find(todo => todo.id === id);
  }, [todos]);

  /**
   * Check if a todo exists
   */
  const todoExists = useCallback((id: string) => {
    return todos.some(todo => todo.id === id);
  }, [todos]);

  /**
   * Get todos by completion status
   */
  const getTodosByStatus = useCallback((completed: boolean) => {
    return todos.filter(todo => todo.completed === completed);
  }, [todos]);

  return {
    // State
    todos,
    loading,
    error,

    // CRUD operations
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,

    // Bulk operations
    clearCompleted,
    clearAll,
    toggleAll,

    // Query operations
    getFilteredTodos,
    searchTodos,
    sortTodos,
    findTodo,
    todoExists,
    getTodosByStatus,

    // Statistics
    getStats,
  };
}

export default useTodos;