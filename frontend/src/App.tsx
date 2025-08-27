import React, { useState } from 'react';
import { getTodos, handleApiError } from './utils/api';
import { AppError } from './utils/errorFactory';
import { Todo } from './types';
import './App.css';

function App() {
  const [rawTodos, setRawTodos] = useState('');
  const [structuredTodos, setStructuredTodos] = useState<Todo[] | null>(null);
  const [error, setError] = useState<AppError | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getTodos(rawTodos);
      setStructuredTodos(response as Todo[]);
    } catch (err) {
      const appError: AppError = err instanceof AppError ? err : await handleApiError(err);
      setError(appError);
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
        {error && (
          <div className="error">
            {error.message}
            {error.details && (
              <pre style={{ fontSize: '0.8em', marginTop: '10px' }}>
                Error details: {JSON.stringify(error.details, null, 2)}
              </pre>
            )}
          </div>
        )}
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