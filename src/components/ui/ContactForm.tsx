'use client'
import { useState, FormEvent } from 'react';
import styles from '@/styles/components/ui/contactForm.module.scss';
import { inter } from "@/lib/fonts";


interface FormData {
  name: string;
  email: string;
  message: string;
  agree: boolean;
}

export default function ContactForm () {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
    agree: false,
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [messageServer, setMessageServer] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  const { name, value, type } = e.target;

  if (type === 'checkbox') {
    setFormData(prev => ({
      ...prev,
      [name]: (e.target as HTMLInputElement).checked,
    }));
  } else {
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  }
};

  const validate = (): boolean => {
    const newErrors: Partial<Record<string, string>> = {};
    if (!formData.name.trim()) newErrors.name = 'Ви не вказали ім’я';
    if (!formData.email.trim()) newErrors.email = 'Ви не вказали email';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Ви ввели неправельний email';
    if (!formData.message.trim()) newErrors.message = 'Напишіть повідомлення';
    if (!formData.agree) newErrors.agree = 'Ви не дали згоду на обробку персональних даних';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setMessageServer('');
    setIsSubmitting(true);
    setSubmitSuccess(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        if (res.status === 400) {
          setErrors(data.message);
        } else {
          setMessageServer(data.message);
        }
        setSubmitSuccess(false);
        return;
      }

      // Успішна відправка
      setSubmitSuccess(true);
      setMessageServer(data.message);
      setFormData({ name: '', email: '', message: '', agree: false });
      setErrors({});

    } catch (error) {
      console.error('Помилка fetch:', error);
      setSubmitSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
};

  return (
  
    <form className={`${styles.contactForm} ${inter.className}`} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <input
          type="text"
          id="name"
          name="name"
          placeholder='Ім’я'
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <span className={styles.error}>{errors.name}</span>}
      </div>

      <div className={styles.field}>
        <input
          type="email"
          id="email"
          name="email"
          placeholder='email'
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span className={styles.error}>{errors.email}</span>}
      </div>

      <div className={styles.field}>

        <textarea
          id="message"
          name="message"
          placeholder='Повідомлення'
          value={formData.message}
          onChange={handleChange}
        />
        {errors.message && <span className={styles.error}>{errors.message}</span>}
      </div>

      <div className={styles.checkboxField}>
        <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
          />
        <label>
          Я даю згоду на обробку даних
        </label>
      </div>
      {errors.agree && <span className={styles.error}>{errors.agree}</span>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Відправлення...' : 'Відправити'}
      </button>

      <p className={submitSuccess ? styles.success : styles.error}>{messageServer}</p>
    </form>
  );
};




