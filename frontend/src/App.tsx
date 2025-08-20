import React, { useState } from 'react';
import { apiPost, handleApiError } from './utils/api';
import { AppError } from './utils/errorFactory';
import './App.css';

interface Todo {
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  tags: string[];
  due_date: string | null;
  estimate_minutes: number | null;
  blocked_by: string[];
  resources: string[];
}

function App() {
  const [rawTodos, setRawTodos] = useState('');
  const [structuredTodos, setStructuredTodos] = useState<Todo[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiPost<Todo[]>('/todos', { rawTodos });
      setStructuredTodos(response);
    } catch (err) {
      const appError: AppError = err instanceof AppError ? err : handleApiError(err);
      setError(appError.message);
      setStructuredTodos(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Raw Todos to Structured Action Plan</h1>
        <textarea
          className="textarea"
          value={rawTodos}
          onChange={(e) => setRawTodos(e.target.value)}
          placeholder="Enter your raw todos here..."
        />
        <button className="button" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Processing...' : 'Submit'}
        </button>
        {error && <div className="error">{error}</div>}
        {structuredTodos && (
          <div className="output">
            <h2>Structured Todos</h2>
            <pre>{JSON.stringify(structuredTodos, null, 2)}</pre>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;