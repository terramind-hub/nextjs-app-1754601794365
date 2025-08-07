/**
 * Todo type definitions for the todo application
 */

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TodoInput {
  text: string;
}

export interface TodoUpdate {
  id: string;
  text?: string;
  completed?: boolean;
}

export interface TodoStats {
  total: number;
  completed: number;
  pending: number;
  completionPercentage: number;
}

export interface TodoFilter {
  status: 'all' | 'completed' | 'pending';
  searchTerm?: string;
}

export interface TodoState {
  todos: Todo[];
  filter: TodoFilter;
  isLoading: boolean;
  error: string | null;
}

export interface TodoActions {
  addTodo: (input: TodoInput) => void;
  updateTodo: (update: TodoUpdate) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  clearCompleted: () => void;
  setFilter: (filter: TodoFilter) => void;
}

export type TodoContextType = TodoState & TodoActions;

export interface CreateTodoRequest {
  text: string;
}

export interface UpdateTodoRequest {
  text?: string;
  completed?: boolean;
}

export interface TodoValidationError {
  field: string;
  message: string;
}

export interface TodoApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  errors?: TodoValidationError[];
}

export type TodoSortBy = 'createdAt' | 'updatedAt' | 'text' | 'completed';
export type TodoSortOrder = 'asc' | 'desc';

export interface TodoSortOptions {
  sortBy: TodoSortBy;
  sortOrder: TodoSortOrder;
}

export interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (update: TodoUpdate) => void;
}

export interface TodoFormProps {
  onSubmit: (input: TodoInput) => void;
  isLoading?: boolean;
  placeholder?: string;
}

export interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (update: TodoUpdate) => void;
}

export interface TodoStatsProps {
  stats: TodoStats;
}

export interface TodoFilterProps {
  filter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
}

export interface UseTodosReturn extends TodoState, TodoActions {
  stats: TodoStats;
  filteredTodos: Todo[];
}

export interface TodoStorageAdapter {
  getTodos: () => Promise<Todo[]>;
  saveTodos: (todos: Todo[]) => Promise<void>;
  addTodo: (todo: Todo) => Promise<Todo>;
  updateTodo: (id: string, updates: Partial<Todo>) => Promise<Todo>;
  deleteTodo: (id: string) => Promise<void>;
  clearAll: () => Promise<void>;
}

export interface TodoConfig {
  maxTodoLength: number;
  enableLocalStorage: boolean;
  enableAutoSave: boolean;
  autoSaveDelay: number;
  defaultFilter: TodoFilter;
  defaultSort: TodoSortOptions;
}

export const TODO_STATUS = {
  ALL: 'all',
  COMPLETED: 'completed',
  PENDING: 'pending'
} as const;

export const TODO_SORT_BY = {
  CREATED_AT: 'createdAt',
  UPDATED_AT: 'updatedAt',
  TEXT: 'text',
  COMPLETED: 'completed'
} as const;

export const TODO_SORT_ORDER = {
  ASC: 'asc',
  DESC: 'desc'
} as const;

export const TODO_VALIDATION = {
  MIN_LENGTH: 1,
  MAX_LENGTH: 500,
  REQUIRED_FIELDS: ['text']
} as const;

export const TODO_ERRORS = {
  EMPTY_TEXT: 'Todo text cannot be empty',
  TEXT_TOO_LONG: 'Todo text is too long',
  TODO_NOT_FOUND: 'Todo not found',
  INVALID_ID: 'Invalid todo ID',
  SAVE_FAILED: 'Failed to save todo',
  LOAD_FAILED: 'Failed to load todos'
} as const;