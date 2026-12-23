import { useRef } from 'react';
import { about } from '../content';
import { dialog, trigger } from '../styles/about';
import { motion } from '../styles/motion';
import { Close, Info } from './icons';

export function About() {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedOutside = useRef(false);

  return (
    <>
      <button
        type='button'
        className={trigger}
        aria-label={about.label}
        aria-haspopup='dialog'
        onClick={() => ref.current?.showModal()}
      >
        <Info />
      </button>
      <dialog
        ref={ref}
        className={`${dialog} ${motion.popIn(0)}`}
        aria-labelledby='about-title'
        onPointerDown={(e) => {
          pressedOutside.current = e.target === e.currentTarget;
        }}
        onClick={(e) => {
          if (pressedOutside.current && e.target === e.currentTarget)
            e.currentTarget.close();
        }}
      >
        <div className='card'>
          <button
            type='button'
            className='close'
            aria-label='Close'
            onClick={() => ref.current?.close()}
          >
            <Close />
          </button>
          <p className='label'>{about.label}</p>
          <h2 id='about-title'>{about.title}</h2>
          {about.paragraphs.map((text) => (
            <p key={text} className='text'>
              {text}
            </p>
          ))}
        </div>
      </dialog>
    </>
  );
}
