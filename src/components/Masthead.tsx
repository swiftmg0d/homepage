import { useEffect, useState } from 'react';
import { row } from '../styles/masthead';
import { profile } from '../content';
import { About } from './About';

const clock = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: profile.timeZone,
});

function useLocalTime() {
  const [now, setNow] = useState(() => clock.format(new Date()));
  useEffect(() => {
    let timer: number;
    const tick = () => {
      setNow(clock.format(new Date()));
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000));
    };
    timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000));
    return () => clearTimeout(timer);
  }, []);
  return now;
}

export function Masthead() {
  const time = useLocalTime();
  return (
    <div className={row}>
      <span className='rule' />
      <span className='meta'>
        {profile.city}
        <time dateTime={time}>{time}</time>
      </span>
      <About />
    </div>
  );
}
