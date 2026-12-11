import React, { useState } from 'react';
import axios from 'axios';
import Meta from '../../Meta';
import PageLayout from '../../Sections/PageLayout';
import PageSection from '../../Sections/PageSection';
import SectionHeader from '../../Sections/SectionHeader';
import Heading from '../../Sections/Heading';
import Paragraph from '../../Sections/Paragraph';
import Button from '../../Sections/Button';
import Reveal, { ReducedMotionProvider } from '../../Sections/Reveal';
import validateFormFields from '../../../utils/validateFormFields';
import { ContactData, SocialMediaData } from '../../../AppData/Data';

// Page-only copy lives in this file. Phone and email come from ContactData.
const EMPTY_FORM = { name: '', email: '', phone: '', question: '' };

const RULES = {
  name: [{ rule: 'required', message: 'Ime je obavezno' }],
  email: [
    { rule: 'required', message: 'Email je obavezan' },
    { rule: 'email', message: 'Molimo vas unesite ispravnu email adresu' },
  ],
  phone: [
    { rule: 'required', message: 'Broj telefona je obavezan' },
    { rule: 'pattern', message: 'Dozvoljeni su samo brojevi', pattern: /^[0-9]*$/ },
  ],
  question: [{ rule: 'required', message: 'Molimo vas unesite vaše pitanje' }],
};

// Same endpoint and payload as before. The backend sends the message with SendGrid.
const getEndpoint = () => (
  process.env.NODE_ENV === 'development'
    ? 'http://localhost:5000/api/send-email'
    : `${process.env.REACT_APP_API_URL}/api/send-email`
);

const Field = ({ id, label, error, children }) => (
  <div className='hp-field'>
    <label className='hp-field__label' htmlFor={id}>{label}</label>
    {children}
    {error && <p className='hp-field__error' id={`${id}-error`}>{error}</p>}
  </div>
);

const ContactPage = () => {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const isLoading = status === 'loading';

  const handleChange = (event) => {
    const { name, value } = event.target;
    const clean = name === 'phone' ? value.replace(/\D/g, '') : value;
    setValues((prev) => ({ ...prev, [name]: clean }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const found = validateFormFields(values, RULES);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('loading');
    try {
      await axios.post(getEndpoint(), values);
      setValues(EMPTY_FORM);
      setStatus('success');
    } catch (error) {
      console.error('ERROR: ', error);
      setStatus('error');
    }
  };

  return (
    <ReducedMotionProvider>
      <Meta
        title='Kontakt – Ancy Friz frizerski salon za žene i muškarce'
        description='Kontaktirajte frizerski salon Ancy Friz u Sarajevu. Pošaljite nam pitanje putem obrasca, pozovite ili pišite na email i zakažite termin.'
      />
      <PageLayout>
        <PageSection tone='light' labelledBy='contact-hero-title'>
          <div className='hp-intro-split'>
            <Reveal className='hp-stack'>
              <Paragraph variant='eyebrow'>Kontakt · Sarajevo</Paragraph>
              <Heading level={1} id='contact-hero-title'>Javite nam se, rado ćemo pomoći.</Heading>
              <Paragraph variant='lead'>
                Imate pitanje o usluzi ili terminu? Pošaljite nam poruku ili nas nazovite.
              </Paragraph>
              <div className='hp-contact__actions'>
                <Button
                  variant='primary'
                  href={ContactData.phoneHref}
                  ariaLabel={`Pozovite nas na broj ${ContactData.phone}`}
                >
                  {ContactData.phone}
                </Button>
              <ul className='hp-social' aria-label='Pratite nas na društvenim mrežama'>
                {SocialMediaData.filter((social) => social.link.startsWith('http')).map((social) => (
                  <li key={social.id}>
                    <a
                      className='hp-social__link'
                      href={social.link}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={`Pratite nas na: ${social.title}`}
                    >
                      {social.icon}
                    </a>
                  </li>
                ))}
              </ul>
              </div>
            </Reveal>
            <div className='hp-media'>
              <img
                src='/images/AboutPage/frizerski-salon-ancy-friz-sarajevo.webp'
                alt='Unutrašnjost frizerskog salona Ancy Friz u Sarajevu, na Dolac Malti, s foteljama za šišanje'
                width={750}
                height={1000}
                loading='eager'
                decoding='async'
              />
            </div>
          </div>
        </PageSection>

        <PageSection tone='cream' labelledBy='contact-form-title'>
          <SectionHeader
            titleId='contact-form-title'
            eyebrow='Pišite nam'
            title='Pošaljite nam poruku.'
            lead='Ostavite ime, email i broj telefona, a mi ćemo odgovoriti na vaše pitanje.'
          />

          <Reveal className='hp-form-card'>
            <form className='hp-form' onSubmit={handleSubmit} noValidate>
              <Field id='contact-name' label='Ime' error={errors.name}>
                <input
                  id='contact-name'
                  className='hp-field__input'
                  name='name'
                  type='text'
                  autoComplete='name'
                  required
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
              </Field>

              <Field id='contact-email' label='Email' error={errors.email}>
                <input
                  id='contact-email'
                  className='hp-field__input'
                  name='email'
                  type='email'
                  autoComplete='email'
                  required
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
              </Field>

              <Field id='contact-phone' label='Broj telefona' error={errors.phone}>
                <input
                  id='contact-phone'
                  className='hp-field__input'
                  name='phone'
                  type='tel'
                  autoComplete='tel'
                  inputMode='numeric'
                  required
                  value={values.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                />
              </Field>

              <Field id='contact-question' label='Vaše pitanje' error={errors.question}>
                <textarea
                  id='contact-question'
                  className='hp-field__input hp-field__input--area'
                  name='question'
                  rows={5}
                  required
                  value={values.question}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.question)}
                  aria-describedby={errors.question ? 'contact-question-error' : undefined}
                />
              </Field>

              <div className='hp-form__footer'>
                <Button
                  type='submit'
                  variant='primary'
                  disabled={isLoading}
                  ariaLabel='Pošaljite poruku'
                >
                  {isLoading ? 'Šaljemo poruku…' : 'Pošalji poruku'}
                </Button>

                <div className='hp-form__status' aria-live='polite'>
                  {status === 'success' && (
                    <p className='hp-form__message hp-form__message--success'>
                      Hvala vam, vaša poruka je poslana.
                    </p>
                  )}
                  {status === 'error' && (
                    <p className='hp-form__message hp-form__message--error' role='alert'>
                      Došlo je do greške. Pokušajte ponovo ili nas pozovite.
                    </p>
                  )}
                </div>
              </div>
            </form>

            <Paragraph variant='muted'>
              Slanjem ovog obrasca slažete se s našom{' '}
              <a className='hp-link' href='/privacy-policy'>politikom privatnosti</a>.
            </Paragraph>
          </Reveal>
        </PageSection>
      </PageLayout>
    </ReducedMotionProvider>
  );
};

export default ContactPage;
