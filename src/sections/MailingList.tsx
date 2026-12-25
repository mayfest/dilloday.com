'use client';
import styles from './MailingList.module.css';
import { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/app';

export default function MailingList() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');

  const handleSubmit = () => {
    setState('submitting');
    setDoc(doc(db, 'members', email), {
      firstName,
      lastName,
      email,
      createdAt: new Date(),
    })
      .then(() => setState('success'))
      .catch((error) => {
        console.error(error);
        setState('error');
      });
  };

  return (
    <form
      className={styles.signup}
      aria-labelledby="signup-title"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
    >
      <div>
        <h2 id="signup-title">Join the mailing list</h2>
        <p>Get Dillo Day news and giveaways from Mayfest Productions.</p>
      </div>
      {state === 'success' ? (
        <p role="status">Thanks for joining the Mayfest mailing list!</p>
      ) : (
        <div className={styles.fields}>
          <input
            aria-label="First name"
            placeholder="First name"
            autoComplete="given-name"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <input
            aria-label="Last name"
            placeholder="Last name"
            autoComplete="family-name"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          <input
            type="email"
            aria-label="Email address"
            placeholder="Email address"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" disabled={state === 'submitting'}>
            {state === 'submitting' ? 'Subscribing…' : 'Subscribe'}
          </button>
          {state === 'error' && (
            <p role="alert">
              We couldn’t add you to the list. Please try again.
            </p>
          )}
        </div>
      )}
    </form>
  );
}
