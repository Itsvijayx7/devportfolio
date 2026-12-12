import emailjs from '@emailjs/browser';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Please add a subject line.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!message) {
    errors.message = 'Please write a short message.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export function getContactConfigStatus() {
  const env = import.meta.env || {};
  const provider = (env.VITE_CONTACT_PROVIDER || '').toLowerCase().trim();
  const formspreeEndpoint = (env.VITE_FORMSPREE_ENDPOINT || '').trim();
  const emailjsServiceId = (env.VITE_EMAILJS_SERVICE_ID || '').trim();
  const emailjsTemplateId = (env.VITE_EMAILJS_TEMPLATE_ID || '').trim();
  const emailjsPublicKey = (env.VITE_EMAILJS_PUBLIC_KEY || '').trim();

  const hasFormspree = Boolean(formspreeEndpoint);
  const hasEmailjs = Boolean(emailjsServiceId && emailjsTemplateId && emailjsPublicKey);

  if (provider === 'formspree' && hasFormspree) {
    return { configured: true, provider: 'formspree', formspreeEndpoint };
  }
  if (provider === 'emailjs' && hasEmailjs) {
    return {
      configured: true,
      provider: 'emailjs',
      emailjsServiceId,
      emailjsTemplateId,
      emailjsPublicKey,
    };
  }
  if (hasFormspree) {
    return { configured: true, provider: 'formspree', formspreeEndpoint };
  }
  if (hasEmailjs) {
    return {
      configured: true,
      provider: 'emailjs',
      emailjsServiceId,
      emailjsTemplateId,
      emailjsPublicKey,
    };
  }

  return { configured: false, provider: null };
}

export async function submitContactMessage(formData) {
  const config = getContactConfigStatus();

  if (!config.configured) {
    return {
      ok: false,
      unconfigured: true,
      message:
        'Direct form submission is not connected to an EmailJS or Formspree endpoint yet. You can send this message directly via your email client below.',
    };
  }

  if (config.provider === 'formspree') {
    const response = await fetch(config.formspreeEndpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      }),
    });

    if (!response.ok) {
      let errText = 'Failed to deliver message via Formspree.';
      try {
        const body = await response.json();
        if (body?.errors?.[0]?.message) errText = body.errors[0].message;
      } catch {
        // Keep default error text
      }
      throw new Error(errText);
    }

    return {
      ok: true,
      provider: 'Formspree',
      message: 'Thank you! Your message has been sent successfully.',
    };
  }

  await emailjs.send(
    config.emailjsServiceId,
    config.emailjsTemplateId,
    {
      from_name: formData.name.trim(),
      from_email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    },
    { publicKey: config.emailjsPublicKey }
  );

  return {
    ok: true,
    provider: 'EmailJS',
    message: 'Thank you! Your message has been delivered via EmailJS.',
  };
}

export function buildMailtoHref(recipientEmail, formData) {
  const subject = encodeURIComponent(formData.subject.trim() || 'Portfolio Inquiry');
  const body = encodeURIComponent(
    `Hi,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
