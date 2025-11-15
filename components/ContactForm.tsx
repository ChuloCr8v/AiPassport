import React, { useState, FormEvent } from 'react';

const FormField: React.FC<{label: string, name: string, error?: string, children: React.ReactNode}> = ({label, name, error, children}) => (
  <div>
    <label htmlFor={name} className="block text-sm font-bold text-light-fg dark:text-retro-fg mb-1">{label}</label>
    {children}
    {error && <p className="text-sm text-red-600 dark:text-retro-pink mt-1">{error}</p>}
  </div>
);

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim()) {
        newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Email is invalid.";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
        const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        submissions.push({ ...formData, submittedAt: new Date().toISOString() });
        localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' }); // Reset form
    } catch (error) {
        console.error("Failed to save to localStorage", error);
        setErrors({ form: "Could not submit your message. Please try again later." });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (isSubmitted) {
    return (
        <div className="text-center p-4">
            <h2 className="text-2xl font-bold mb-4 text-light-fg dark:text-retro-fg">Thank You!</h2>
            <p className="text-light-fg-muted dark:text-retro-fg-muted">Your message has been received. Our support team will get back to you shortly.</p>
            <button 
              onClick={() => setIsSubmitted(false)} 
              className="mt-6 px-5 py-2 bg-light-primary dark:bg-retro-pink text-white dark:text-retro-bg font-bold hover:opacity-90 dark:hover:bg-retro-cyan transition-all duration-300 rounded-lg dark:shadow-[4px_4px_0px_#00f5f5] dark:text-shadow-[1px_1px_2px_rgba(0,0,0,0.5)]"
            >
              Send Another Message
            </button>
        </div>
    );
  }
  
  const baseInputClasses = "w-full bg-light-bg dark:bg-retro-bg border-2 border-light-border dark:border-retro-border p-2 rounded-lg focus:ring-1 focus:ring-light-primary dark:focus:ring-retro-cyan focus:border-light-primary dark:focus:border-retro-cyan transition";

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-light-fg dark:text-retro-fg">Contact Us</h2>
      <p className="text-sm text-light-fg-muted dark:text-retro-fg-muted mb-6">Have a question or feedback? Fill out the form below and we'll get back to you as soon as possible.</p>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField label="Full Name" name="name" error={errors.name}>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className={baseInputClasses} required />
        </FormField>
        <FormField label="Email Address" name="email" error={errors.email}>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={baseInputClasses} required />
        </FormField>
        <FormField label="Subject" name="subject" error={errors.subject}>
          <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} className={baseInputClasses} required />
        </FormField>
        <FormField label="Message" name="message" error={errors.message}>
          <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={5} className={baseInputClasses} required />
        </FormField>
        
        {errors.form && <p className="text-sm text-red-600 dark:text-retro-pink">{errors.form}</p>}
        
        <div className="pt-2">
            <button type="submit" className="w-full px-4 py-2.5 bg-light-primary dark:bg-retro-pink text-white dark:text-retro-bg font-bold hover:opacity-90 dark:hover:bg-retro-cyan transition-colors duration-300 rounded-lg dark:shadow-[4px_4px_0px_#00f5f5] dark:text-shadow-[1px_1px_2px_rgba(0,0,0,0.5)]">
              Submit Inquiry
            </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
