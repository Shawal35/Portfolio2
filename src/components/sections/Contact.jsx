import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CircleAlert, LoaderCircle, Mail, Phone, Send } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { contact, links } from '../../data/portfolio';
import Button from '../ui/Button';
import { EASE } from '../ui/cn';
import CopyButton from '../ui/CopyButton';
import FormField from '../ui/FormField';
import GlassCard from '../ui/GlassCard';
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal';
import Section from '../ui/Section';

const FORM_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_FORM = { name: '', email: '', message: '' };
const FIELD_ORDER = ['name', 'email', 'message'];

const displayUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const CHANNELS = [
  {
    label: 'Email',
    value: links.email,
    href: `mailto:${links.email}`,
    icon: Mail,
    copyable: true,
  },
  {
    label: 'LinkedIn',
    value: displayUrl(links.linkedin),
    href: links.linkedin,
    icon: FaLinkedinIn,
    external: true,
  },
  {
    label: 'GitHub',
    value: displayUrl(links.github),
    href: links.github,
    icon: FaGithub,
    external: true,
  },
  links.showPhone && {
    label: 'Phone',
    value: links.phone,
    href: `tel:${links.phone.replace(/[^+\d]/g, '')}`,
    icon: Phone,
  },
].filter(Boolean);

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!values.email.trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = 'Enter an email address like name@example.com.';
  if (!values.message.trim()) errors.message = 'Write a short message.';
  return errors;
}

function ChannelCard({ label, value, href, icon: Icon, external, copyable }) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <GlassCard interactive className="group flex items-center gap-4 p-5">
      {/* The icon tile is dropped on very narrow screens so the address fits on one line. */}
      <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent-gradient group-hover:text-on-accent min-[400px]:inline-flex">
        <Icon size={22} aria-hidden="true" />
      </span>
      <a
        href={href}
        {...externalProps}
        className="min-w-0 flex-1 after:absolute after:inset-0 after:rounded-[inherit]"
      >
        <span className="block font-mono text-xs text-muted">{label}</span>
        <span className="mt-0.5 block break-all font-display text-[15px] font-semibold text-ink sm:text-base">
          {value}
        </span>
      </a>
      {copyable ? (
        <CopyButton
          value={value}
          label={`Copy ${label.toLowerCase()} address`}
          className="relative z-10"
        />
      ) : (
        <ArrowUpRight
          size={20}
          aria-hidden="true"
          className="shrink-0 text-muted transition duration-300 group-hover:text-accent motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
        />
      )}
    </GlassCard>
  );
}

// Checkmark that draws itself when the message has been sent.
function DrawnCheck({ size }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} fill="none" aria-hidden="true">
      <motion.path
        d="M4 10.5l4 4 8-9"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
      />
    </svg>
  );
}

const SUBMIT_STATES = {
  idle: { Icon: Send, text: contact.form.submit },
  sending: { Icon: LoaderCircle, text: contact.form.sending, iconClass: 'motion-safe:animate-spin' },
  success: { Icon: DrawnCheck, text: contact.form.success },
  error: { Icon: CircleAlert, text: contact.form.error },
};

function SubmitLabel({ status }) {
  const { Icon, text, iconClass } = SUBMIT_STATES[status];

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={status}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: EASE }}
        className="inline-flex items-center gap-2"
      >
        <Icon size={17} aria-hidden="true" className={iconClass} />
        {text}
      </motion.span>
    </AnimatePresence>
  );
}

function ContactForm() {
  const { form } = contact;
  const formRef = useRef(null);
  const [values, setValues] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const errors = validate(values);

  const fieldProps = (field) => ({
    id: field,
    value: values[field],
    error: touched[field] ? errors[field] : undefined,
    onChange: (event) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      if (status === 'success' || status === 'error') setStatus('idle');
    },
    onBlur: () => setTouched((current) => ({ ...current, [field]: true })),
  });

  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;

    const firstInvalid = FIELD_ORDER.find((field) => errors[field]);
    if (firstInvalid) {
      setTouched({ name: true, email: true, message: true });
      formRef.current.elements[firstInvalid].focus();
      return;
    }

    // No form service configured: hand the message to the visitor's email app.
    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`);
      const body = encodeURIComponent(
        `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`,
      );
      window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
      return;
    }

    // A filled honeypot means a bot; report success without sending anything.
    if (formRef.current.elements.company.value) {
      setStatus('success');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Form endpoint responded with ${response.status}`);
      setStatus('success');
      setValues(EMPTY_FORM);
      setTouched({});
    } catch {
      setStatus('error');
    }
  };

  return (
    <GlassCard className="p-6 sm:p-8">
      <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
        <FormField label={form.nameLabel} autoComplete="name" required {...fieldProps('name')} />
        <FormField
          label={form.emailLabel}
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          {...fieldProps('email')}
        />
        <FormField
          label={form.messageLabel}
          multiline
          required
          className="sm:col-span-2"
          {...fieldProps('message')}
        />
        {/* Honeypot: hidden from people, tempting to bots. */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
          <Button
            type="submit"
            aria-disabled={status === 'sending'}
            className="min-w-[11.5rem] overflow-hidden"
          >
            <SubmitLabel status={status} />
          </Button>
          <p role="status" className="text-sm text-muted">
            {status === 'success' && form.successNote}
            {status === 'error' && (
              <>
                {form.errorNote}{' '}
                <a href={`mailto:${links.email}`} className="text-accent underline underline-offset-4">
                  {links.email}
                </a>
              </>
            )}
            {(status === 'idle' || status === 'sending') && !FORM_ENDPOINT && form.mailtoNote}
          </p>
        </div>
      </form>
    </GlassCard>
  );
}

export default function Contact() {
  return (
    <Section id="contact" title={contact.title} description={contact.description}>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <RevealGroup as="ul" className="grid content-start gap-4 lg:col-span-5">
          {CHANNELS.map((channel) => (
            <RevealItem as="li" key={channel.label}>
              <ChannelCard {...channel} />
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
