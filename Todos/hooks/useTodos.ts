import { useReducer, useState } from 'react';
import type { Task } from '../types/Todo';

type Action =
    | { type: 'ADD'; payload: Task }
    | { type: 'TOGGLE'; payload: number }
    | { type: 'REMOVE'; payload: number };

function todoReducer(state: Task[], action: Action): Task[] {
    switch (action.type) {
        case 'ADD':
            return [...state, action.payload];

        case 'TOGGLE':
            return state.map((task) =>
                task.id === action.payload
                    ? { ...task, completed: task.completed ? 0 : 1 }
                    : task
            );

        case 'REMOVE':
            return state.filter((task) => task.id !== action.payload);

        default:
            return state;
    }
}

export function useTodos() {
  const [tasks, dispatch] = useReducer(todoReducer, []);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (!input.trim()) return;
    dispatch({
      type: 'ADD',
      payload: { id: Date.now(), text: input.trim(), completed: 0 },
    });
    setInput('');
  };

  const toggleTask = (id: number) => {
    dispatch({ type: 'TOGGLE', payload: id });
  };

  const removeTask = (id: number) => {
    dispatch({ type: 'REMOVE', payload: id });
  };

  return { tasks, input, setInput, addTask, toggleTask, removeTask };
}