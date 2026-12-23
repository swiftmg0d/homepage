import { TearStub } from './TearStub';
import { cv, profile } from '../content';
import { avoid } from '../lib/dom';
import { card } from '../styles/bib';

export function Bib({ className }: { className: string }) {
  return (
    <div
      className={`${card} ${className}`}
      role='group'
      aria-label='CV race bib'
      {...avoid.hard}
    >
      <div className='paper'>
        <div className='band'>
          <span className='event'>{cv.event}</span>
        </div>
        <div className='face'>
          <span className='number'>{cv.number}</span>
          <span className='name'>{profile.name.split(' ')[0]}</span>
          <span className='line'>{profile.role}</span>
        </div>
      </div>
      <TearStub />
    </div>
  );
}
