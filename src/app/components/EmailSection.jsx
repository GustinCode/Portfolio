"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { CheckCircleIcon, ExclamationCircleIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline'

const EmailSection = () => {
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, subject, message, website })
      });

      if (response.ok) {
        setStatus('success');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error("Error during fetch:", error);
      setStatus('error');
    }
  };

  return (
    <section id='contact' className='pt-12 border-t border-white/10'>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start'>
        <div className='lg:col-span-5'>
          <span className='text-xs font-semibold uppercase tracking-widest text-primary block mb-2'>
            Contact
          </span>
          <h2 className='text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4'>
            {"Let's Connect"}
          </h2>
          <p className='text-zinc-400 text-sm sm:text-base leading-relaxed mb-6 max-w-md'>
            Looking for a developer for a new project, a software opportunity, or just want to exchange ideas? Feel free to reach out through the form or connect on my social profiles below.
          </p>

          <div className='flex items-center gap-3'>
            <Link
              href="https://github.com/GustinCode"
              target='_blank'
              rel='noopener noreferrer'
              aria-label="GitHub profile"
              className='flex items-center gap-2.5 rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-2.5 text-sm text-zinc-300 hover:text-white hover:border-white/25 transition-colors'
            >
              <Image src="/images/github-reversed.png" alt='GitHub icon' height={20} width={20} />
              <span>GitHub</span>
            </Link>
            <Link
              href="https://www.linkedin.com/in/gustavohenrique-dev/"
              target='_blank'
              rel='noopener noreferrer'
              aria-label="LinkedIn profile"
              className='flex items-center gap-2.5 rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-2.5 text-sm text-zinc-300 hover:text-white hover:border-white/25 transition-colors'
            >
              <Image src="/images/linkedin-reversed.png" alt='LinkedIn icon' height={20} width={20} />
              <span>LinkedIn</span>
            </Link>
          </div>
        </div>

        <div className='lg:col-span-7'>
          <form
            className='rounded-2xl border border-white/10 bg-zinc-900/40 p-6 sm:p-8 space-y-5'
            onSubmit={handleSubmit}
          >
            {/* Anti-spam honeypot field (hidden from human visitors) */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <div>
              <label htmlFor="email" className='text-zinc-300 block mb-2 text-xs font-medium uppercase tracking-wider'>
                Your Email
              </label>
              <input
                name='email'
                type='email'
                id='email'
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='bg-zinc-950/90 border border-white/10 focus:border-primary/60 focus:outline-none placeholder-zinc-600 text-zinc-100 text-sm rounded-xl block w-full px-3.5 py-2.5 transition-colors'
                placeholder='you@example.com'
              />
            </div>

            <div>
              <label htmlFor="subject" className='text-zinc-300 block mb-2 text-xs font-medium uppercase tracking-wider'>
                Subject
              </label>
              <input
                name='subject'
                type='text'
                id='subject'
                required
                maxLength={150}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className='bg-zinc-950/90 border border-white/10 focus:border-primary/60 focus:outline-none placeholder-zinc-600 text-zinc-100 text-sm rounded-xl block w-full px-3.5 py-2.5 transition-colors'
                placeholder='Opportunity or project inquiry'
              />
            </div>

            <div>
              <label htmlFor="message" className='text-zinc-300 block mb-2 text-xs font-medium uppercase tracking-wider'>
                Message
              </label>
              <textarea
                name='message'
                id='message'
                rows={4}
                required
                maxLength={4000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className='bg-zinc-950/90 border border-white/10 focus:border-primary/60 focus:outline-none placeholder-zinc-600 text-zinc-100 text-sm rounded-xl block w-full px-3.5 py-2.5 transition-colors resize-y'
                placeholder="Hi Gustavo, I'd like to talk about..."
              />
            </div>

            <button
              type='submit'
              disabled={status === 'submitting'}
              className='inline-flex items-center justify-center gap-2 bg-white hover:bg-zinc-200 disabled:opacity-60 disabled:cursor-not-allowed text-zinc-950 font-medium text-sm py-3 px-6 rounded-xl w-full transition-colors'
            >
              <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              <PaperAirplaneIcon className='h-4 w-4' />
            </button>

            {status === 'success' && (
              <div className='flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300'>
                <CheckCircleIcon className='h-5 w-5 shrink-0' />
                <span>{"Message sent successfully! I'll get back to you soon."}</span>
              </div>
            )}

            {status === 'error' && (
              <div className='flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300'>
                <ExclamationCircleIcon className='h-5 w-5 shrink-0' />
                <span>Could not send message right now. Please try again or reach out via LinkedIn.</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default EmailSection
