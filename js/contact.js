(() => {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  const setError = (field, hasError) => field.closest('.field')?.classList.toggle('has-error', hasError);

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    [...form.querySelectorAll('[required]')].forEach(field => {
      const invalid = !field.value.trim() || (field.type === 'email' && !/^\S+@\S+\.\S+$/.test(field.value));
      setError(field, invalid);
      if (invalid) valid = false;
    });
    if (!valid) {
      status.textContent = 'Please complete the required fields.';
      return;
    }

    const data = new FormData(form);
    const subject = `Portfolio enquiry from ${data.get('name') || 'Website visitor'}`;
    const body = [
      `Name: ${data.get('name') || ''}`,
      `Email: ${data.get('email') || ''}`,
      `Company: ${data.get('company') || ''}`,
      '',
      data.get('message') || ''
    ].join('\n');

    const email = window.siteConfig?.email || 'aliraza.pksol@gmail.com';
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Your email app should open with the message prepared.';
  });

  form.addEventListener('input', e => {
    if (e.target.matches('[required]')) setError(e.target, false);
  });
})();
