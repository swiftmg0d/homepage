import { useState } from 'react';
import { block } from '../styles/identity';
import { jobs, profile } from '../content';
import { experience } from '../lib/experience';
import { AgePill } from './AgePill';

export function Identity({ className }: { className?: string }) {
  const [showExperience, setShowExperience] = useState(false);
  const total = experience(jobs);
  const swapped = showExperience && Boolean(total);

  return (
    <div className={`${block} ${className ?? ''}`}>
      <h1>{profile.name}</h1>
      <div className='row'>
        <AgePill />
      </div>
      <div className='row'>
        <p className='role'>
          <button
            type='button'
            aria-pressed={showExperience}
            onClick={() => setShowExperience((s) => !s)}
            onBlur={() => setShowExperience(false)}
          >
            <span className={swapped ? 'off' : undefined}>{profile.role}</span>
            {total && (
              <span className={swapped ? undefined : 'off'}>{total}</span>
            )}
          </button>
        </p>
        <span className='sep' aria-hidden='true'>
          •
        </span>
        <p className='role'>
          <a
            href={profile.company.href}
            target='_blank'
            rel='noopener noreferrer'
          >
            {profile.company.name}
            <span className='sr'> (opens in new tab)</span>
          </a>
        </p>
      </div>
    </div>
  );
}
