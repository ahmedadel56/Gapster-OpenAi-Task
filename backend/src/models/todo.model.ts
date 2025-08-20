export interface Todo {
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  tags: string[];
  due_date: string | null;
  estimate_minutes: number | null;
  blocked_by: string[];
  resources: string[];
}
