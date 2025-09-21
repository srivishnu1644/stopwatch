import React, {useState, useRef, useEffect} from 'react';
import './Stopwatch.css';

function Stopwatch() {
    const [isRunning, setIsRunning] = useState(false);
    const [text, setText] = useState('Stop');
    const [elapsedTime, setElapsedTime] = useState(0);
    const intervalIdRef = useRef(null);
    const startTimeRef = useRef(0); 
    const [laps, setLaps] =useState([])

    
    useEffect(() => {
        if (isRunning) {
            intervalIdRef.current = setInterval(() => {
                setElapsedTime(Date.now() - startTimeRef.current);
            }, 10);
        }


        return () => {
            clearInterval(intervalIdRef.current);
        };
    }, [isRunning]);

    function start() {
        setIsRunning(true);
        startTimeRef.current = Date.now() - elapsedTime;
    }

    function stop() {
       
        if(text === 'Stop'){
            setIsRunning(false);
            setText('Resume');
        }else{
            setIsRunning(true);
            startTimeRef.current=Date.now() - elapsedTime;
            setText('Stop');
        }
    }

    function reset() {
        setElapsedTime(0);
        setIsRunning(false);
        setLaps([]);
        setText('Stop')
    }

    function lap(){
        if(isRunning){
            const lapTime = formatTime();
            setLaps(prevLaps => [...prevLaps, lapTime]);
        }
    }

    function formatTime() {
        let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
        let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
        let seconds = Math.floor((elapsedTime / 1000) % 60);
        let milliseconds = Math.floor((elapsedTime % 1000) / 10);

        hours = String(hours).padStart(2, '0');
        minutes = String(minutes).padStart(2, '0');
        seconds = String(seconds).padStart(2, '0');
        milliseconds = String(milliseconds).padStart(2, '0');

        return `${hours}:${minutes}:${seconds}.${milliseconds}`;
    }

    return (
    
        <div className="stopwatch">
              <h1>STOPWATCH</h1>
            <div className='display'>{formatTime()}</div>
            <div className='buttons'>
                <button onClick={start} className='start-button'>Start</button>
                <button onClick={stop} className='stop-button'>{text}</button>
                <button onClick={reset} className='reset-button'>Reset</button>
                <button onClick={lap} className='lap-button'>Lap</button>
            </div>
            {laps.length > 0 &&(
            <ul className='lap-list'>
                {laps.map((lap, index) => (
                    <li key = {index}> 
                        Lap {index + 1}: <span>{lap}</span>
                     </li>
                )) }
            </ul>
            )}
        </div>
    );
}

export default Stopwatch;