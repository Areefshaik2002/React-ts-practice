import { Button } from './button'
import { useState } from 'react';

interface CounterProps {
    step?: number;
    max?: number;
    min?: number;
}

export function Counter({step = 1, max, min = 0}: CounterProps) {
    const [count, setCount] = useState(0);
    const increment = () => {
        setCount(prev => prev + step);
    }
    const decrement = () => {
        setCount(prev => prev - step);
    }
    const reset = () => {
        setCount(0);
    }
    return(
        <div className="flex-col">
        <div className="flex flex-row pb-2">
            <Button onClick={increment} label="+" variant='primary' disabled={max !== undefined && count >= max}/>
            <h1 className="px-4 py-2 text-lg font-bold">{count}</h1>
            <Button onClick={decrement} label="-" variant='primary' disabled={min !== undefined && count <= min}/>         
        </div>
            <Button onClick={reset} label="Reset" variant='secondary'/>         
        </div>
    );
}