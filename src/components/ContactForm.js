'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '@/config/site';
import { services } from '@/data/services';

const budgets = ['Under ₹50,000', '₹50,000 – ₹2,00,000', '₹2,00,000 – ₹5,00,000', '₹5,00,000+', 'Not sure yet'];
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initial = (service) => ({ name: '', email: '', phone: '', company: '', service: service || '', budget: '', message: '' });

/**
 * Static-site friendly form: posts directly to formsubmit.co which emails the
 * submission to siteConfig.email. No backend required.
 */
export default function ContactForm({ defaultService = '', compact = false }) {
  const [values, setValues] = useState(initial(defaultService));
  const [errors, setErrors] = useState({});
  const [honey, setHoney] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [toast, setToast] = useState(null);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (values.name.trim().length < 2) e.name = 'Please enter your name';
    if (!emailRe.test(values.email.trim())) e.email = 'Please enter a valid email';
    if (values.phone && !/^[+\d][\d\s()-]{6,}$/.test(values.phone.trim())) e.phone = 'Please enter a valid phone number';
    if (values.message.trim().length < 10) e.message = 'Tell us a little more (min. 10 characters)';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (honey) {
      setSent(true);
      return;
    }
    setLoading(true);
    // Unique reference + timestamp so every enquiry arrives as its own email (Gmail won't thread them together).
    const ref = Date.now().toString(36).toUpperCase().slice(-6);
    const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          Name: values.name,
          Email: values.email,
          Phone: values.phone || '—',
          Company: values.company || '—',
          Service: values.service || 'General enquiry',
          Budget: values.budget || '—',
          Message: values.message,
          Reference: `#${ref}`,
          Submitted: `${submittedAt} IST`,
          _subject: `New enquiry #${ref} · ${values.service || 'General'} — ${values.name} (${submittedAt})`,
          _replyto: values.email,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== 'true') {
        const err = new Error(data.message || 'Submission failed');
        err.activation = /activat/i.test(data.message || '');
        throw err;
      }
      setSent(true);
      setValues(initial(defaultService));
      setToast({ severity: 'success', msg: 'Thanks! Your message has been sent.' });
    } catch (err) {
      setToast(
        err.activation
          ? { severity: 'info', msg: `Almost there — this form needs a one-time activation. Check ${siteConfig.email} for the FormSubmit "Activate Form" email.` }
          : { severity: 'error', msg: `Sorry, something went wrong. Please email us at ${siteConfig.email}` }
      );
      console.error('Form submission failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <Box sx={{ textAlign: 'center', py: { xs: 5, md: 8 }, px: 2 }}>
              <SuccessCheck />
              <Typography variant="h4" sx={{ mt: 3 }}>Message received!</Typography>
              <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 420, mx: 'auto' }}>
                Thank you for reaching out to AIVORA. Our team will get back to you within 24 hours.
              </Typography>
              <Button variant="outlined" sx={{ mt: 4 }} onClick={() => setSent(false)}>
                Send another message
              </Button>
            </Box>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* honeypot field for bots */}
            <input type="text" name="_honey" value={honey} onChange={(e) => setHoney(e.target.value)} tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />
            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField label="Full name" required value={values.name} onChange={set('name')} error={!!errors.name} helperText={errors.name} autoComplete="name" />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField label="Email address" type="email" required value={values.email} onChange={set('email')} error={!!errors.email} helperText={errors.email} autoComplete="email" />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField label="Phone (optional)" type="tel" value={values.phone} onChange={set('phone')} error={!!errors.phone} helperText={errors.phone} autoComplete="tel" />
              </Grid>
              {!compact && (
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField label="Company (optional)" value={values.company} onChange={set('company')} autoComplete="organization" />
                </Grid>
              )}
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField select label="Service of interest" value={values.service} onChange={set('service')}>
                  {services.map((s) => (
                    <MenuItem key={s.slug} value={s.title}>{s.title}</MenuItem>
                  ))}
                  <MenuItem value="Other / Not sure">Other / Not sure</MenuItem>
                </TextField>
              </Grid>
              <Grid size={{ xs: 12, sm: compact ? 12 : 6 }}>
                <TextField select label="Estimated budget" value={values.budget} onChange={set('budget')}>
                  {budgets.map((b) => (
                    <MenuItem key={b} value={b}>{b}</MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid size={12}>
                <TextField
                  label="Tell us about your project"
                  required
                  multiline
                  minRows={compact ? 4 : 5}
                  value={values.message}
                  onChange={set('message')}
                  error={!!errors.message}
                  helperText={errors.message}
                />
              </Grid>
              <Grid size={12}>
                <Button type="submit" variant="contained" size="large" fullWidth loading={loading} loadingPosition="end" endIcon={<SendRoundedIcon />}>
                  {loading ? 'Sending…' : 'Send message'}
                </Button>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', mt: 1.5 }}>
                  We respect your privacy. Your details are only used to respond to your enquiry.
                </Typography>
              </Grid>
            </Grid>
          </motion.form>
        )}
      </AnimatePresence>

      <Snackbar open={!!toast} autoHideDuration={6000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? (
          <Alert severity={toast.severity} variant="filled" onClose={() => setToast(null)} sx={{ width: '100%' }}>
            {toast.msg}
          </Alert>
        ) : undefined}
      </Snackbar>
    </>
  );
}

function SuccessCheck() {
  return (
    <Box sx={{ position: 'relative', width: 96, height: 96, mx: 'auto' }}>
      <Box sx={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(34,195,247,.35)', animation: 'pulse-ring 1.6s ease-out infinite' }} />
      <svg viewBox="0 0 96 96" width="96" height="96" style={{ position: 'relative' }}>
        <defs>
          <linearGradient id="okg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22C3F7" />
            <stop offset="1" stopColor="#0A7FD9" />
          </linearGradient>
        </defs>
        <motion.circle cx="48" cy="48" r="44" fill="url(#okg)" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 14 }} style={{ originX: '48px', originY: '48px' }} />
        <motion.path d="M30 50 L43 62 L67 36" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 0.5 }} />
      </svg>
    </Box>
  );
}
