import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MODELS } from '../../data/models';
import {
  EnquiryFormShell,
  FIELD_ERROR_CLASS,
  FIELD_INPUT_CLASS,
  FIELD_LABEL_CLASS,
  useDealershipFormSubmit,
} from './EnquiryFormShell';

const financeSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email address.').optional().or(z.literal('')),
  model: z.string().min(1, 'Please select a model.'),
  buyerType: z.enum(['Individual', 'Corporate / Fleet']),
  message: z.string().trim().max(500).optional(),
  websiteFax: z.string().optional(),
});

type FinanceValues = z.infer<typeof financeSchema>;

export function FinanceForm() {
  const { whatsappUrl, isSubmitting, handleValidSubmit, resetSubmission } =
    useDealershipFormSubmit('Finance & Payment Enquiry — Sunny Motors Lekki');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FinanceValues>({
    resolver: zodResolver(financeSchema),
    defaultValues: {
      model: MODELS[2]?.name || 'E-Class',
      buyerType: 'Individual',
    },
  });

  const onSubmit = (data: FinanceValues) => {
    void handleValidSubmit(
      {
        Name: data.fullName,
        Phone: data.phone,
        Email: data.email,
        Model: data.model,
        'Enquiry Type': data.buyerType,
        Message: data.message,
      },
      data.websiteFax
    );
  };

  return (
    <EnquiryFormShell
      formTitle="Finance & Payment Enquiry"
      submitLabel="Request Finance Information"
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
        <label htmlFor="fn-fax">Leave blank</label>
        <input id="fn-fax" type="text" tabIndex={-1} autoComplete="off" {...register('websiteFax')} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fn-name" className={FIELD_LABEL_CLASS}>
            Full Name *
          </label>
          <input id="fn-name" type="text" placeholder="Your full name" className={FIELD_INPUT_CLASS} {...register('fullName')} />
          {errors.fullName && <p className={FIELD_ERROR_CLASS}>{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="fn-phone" className={FIELD_LABEL_CLASS}>
            Phone Number *
          </label>
          <input id="fn-phone" type="tel" placeholder="0808..." className={FIELD_INPUT_CLASS} {...register('phone')} />
          {errors.phone && <p className={FIELD_ERROR_CLASS}>{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="fn-model" className={FIELD_LABEL_CLASS}>
            Model of Interest *
          </label>
          <select id="fn-model" className={FIELD_INPUT_CLASS} {...register('model')}>
            {MODELS.map((m) => (
              <option key={m.slug} value={m.name}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="fn-type" className={FIELD_LABEL_CLASS}>
            Buyer Profile *
          </label>
          <select id="fn-type" className={FIELD_INPUT_CLASS} {...register('buyerType')}>
            <option value="Individual">Individual</option>
            <option value="Corporate / Fleet">Corporate / Fleet</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="fn-msg" className={FIELD_LABEL_CLASS}>
          Enquiry Notes (Optional)
        </label>
        <textarea
          id="fn-msg"
          rows={3}
          placeholder="Let our sales team know what payment or documentation details you would like to confirm."
          className={FIELD_INPUT_CLASS}
          {...register('message')}
        />
      </div>
    </EnquiryFormShell>
  );
}
