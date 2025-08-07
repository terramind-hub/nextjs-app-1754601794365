'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Circle, ListTodo } from 'lucide-react';

interface TodoStatsProps {
  totalTodos: number;
  completedTodos: number;
}

export function TodoStats({ totalTodos, completedTodos }: TodoStatsProps) {
  const pendingTodos = totalTodos - completedTodos;
  const completionPercentage = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Total Todos */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <ListTodo className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total</p>
              <p className="text-2xl font-bold">{totalTodos}</p>
            </div>
          </div>

          {/* Completed Todos */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Completed</p>
              <div className="flex items-center space-x-2">
                <p className="text-2xl font-bold">{completedTodos}</p>
                <Badge variant="secondary" className="text-xs">
                  {completionPercentage}%
                </Badge>
              </div>
            </div>
          </div>

          {/* Pending Todos */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <Circle className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold">{pendingTodos}</p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {totalTodos > 0 && (
          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-muted-foreground">Progress</span>
              <span className="text-sm font-medium">{completionPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-300 ease-in-out"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
        )}

        {/* Motivational Message */}
        {totalTodos === 0 && (
          <div className="mt-4 text-center">
            <p className="text-muted-foreground text-sm">
              No todos yet. Add your first task to get started! 🚀
            </p>
          </div>
        )}

        {totalTodos > 0 && completedTodos === totalTodos && (
          <div className="mt-4 text-center">
            <p className="text-green-600 dark:text-green-400 text-sm font-medium">
              🎉 Congratulations! All tasks completed!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default TodoStats;