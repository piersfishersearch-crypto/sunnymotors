import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  EnquiryFormShell,
  FIELD_ERROR_CLASS,
  FIELD_INPUT_CLASS,
  FIELD_LABEL_CLASS,
  useDealershipFormSubmit,
} from './EnquiryFormShell';

const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email address.').optional().or(z.literal('')),
  topic: z.string().min(1, 'Please select a topic.'),
  message: z.string().trim().min(5, 'Please enter your message.'),
  websiteFax: z.string().optional(),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const { whatsappUrl, isSubmitting, handleValidSubmit, resetSubmission } =
    useDealershipFormSubmit('General Enquiry — Sunny Motors Lekki');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      topic: 'Vehicle Sales Enquiry',
    },
  });

  const onSubmit = (data: ContactValues) => {
    void handleValidSubmit(
      {
        Name: data.fullName,
        Phone: data.phone,
        Email: data.email,
        Topic: data.topic,
        Message: data.message,
      },
      data.websiteFax
    );
  };

  return (
    <EnquiryFormShell
      formTitle="Message"
      submitLabel="Send Enquiry"
      whatsappUrl={whatsappUrl}
      isSubmitting={isSubmitting}
      hasErrors={Object.keys(errors).length > 0}
      onReset={() => {
        resetSubmission();
        reset();
      }}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="ct-fax">Leave blank</label>
        <input id="ct-fax" type="text" tabIndex={-1} autoComplete="off" {...register('websiteFax')} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ct-name" className={FIELD_LABEL_CLASS}>
            Full Name *
          </label>
          <input id="ct-name" type="text" placeholder="Your full name" className={FIELD_INPUT_CLASS} {...register('fullName')} />
          {errors.fullName && <p className={FIELD_ERROR_CLASS}>{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="ct-phone" className={FIELD_LABEL_CLASS}>
            Phone Number *
          </label>
          <input id="ct-phone" type="tel" placeholder="0808..." className={FIELD_INPUT_CLASS} {...register('phone')} />
          {errors.phone && <p className={FIELD_ERROR_CLASS}>{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="ct-email" className={FIELD_LABEL_CLASS}>
            Email (Optional)
          </label>
          <input id="ct-email" type="email" placeholder="you@example.com" className={FIELD_INPUT_CLASS} {...register('email')} />
          {errors.email && <p className={FIELD_ERROR_CLASS}>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="ct-topic" className={FIELD_LABEL_CLASS}>
            Department / Topic *
          </label>
          <select id="ct-topic" className={FIELD_INPUT_CLASS} {...register('topic')}>
            <option value="Vehicle Sales Enquiry">Vehicle Sales Enquiry</option>
            <option value="After-Sales Service">After-Sales Service</option>
            <option value="Genuine Spare Parts">Genuine Spare Parts</option>
            <option value="Vans & Commercial">Vans & Commercial</option>
            <option value="General Question">General Question</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="ct-message" className={FIELD_LABEL_CLASS}>
          Message *
        </label>
        <textarea
          id="ct-message"
          rows={4}
          placeholder="How can our Lekki team assist you?"
          className={FIELD_INPUT_CLASS}
          {...register('message')}
        />
        {errors.message && <p className={FIELD_ERROR_CLASS}>{errors.message.message}</p>}
      </div>
    </EnquiryFormShell>
  );
}
