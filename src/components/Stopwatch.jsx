import { useState, useEffect } from 'react';
import './Stopwatch.css';

function Stopwatch() {

    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {

        let intervalId;

        if (isRunning) {
            intervalId = setInterval(() => {
                setTime(time + 1);
            }, 1000);
        }

        return () => {
            clearInterval(intervalId);
        }

    }, [isRunning, time])

    function start() {
        setIsRunning(true);
    }
    function stop() {
        setIsRunning(false);
    }
    function reset() {
        setIsRunning(false);
        setTime(0);
    }

    function formatTime() {
        const hours = String( Math.floor( time / 3600 )).padStart(2, "0");
        const minutes = String( Math.floor(( time / 60 ) % 60 )).padStart(2, "0");
        const seconds = String( time % 60 ).padStart(2, "0");
        return `${hours}:${minutes}:${seconds}`;
    }

    return (
        <div className="stopwatch">
            <div className="display">{formatTime()}</div>
            <div className="controls">
                <button 
                    className='start-button'
                    onClick={start}
                >Start</button>
                <button 
                    className='stop-button'
                    onClick={stop}
                >Stop</button>
                <button 
                    className='reset-button'
                    onClick={reset}
                >Reset</button>
            </div>
        </div>
    );
}

export default Stopwatch;