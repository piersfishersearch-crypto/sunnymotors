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

const tradeInSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  currentVehicle: z.string().trim().min(2, 'Please enter your current vehicle make and model.'),
  targetModel: z.string().min(1, 'Please choose a target Mercedes-Benz model.'),
  notes: z.string().trim().max(500).optional(),
  websiteFax: z.string().optional(),
});

type TradeInValues = z.infer<typeof tradeInSchema>;

export function TradeInForm() {
  const { whatsappUrl, isSubmitting, handleValidSubmit, resetSubmission } =
    useDealershipFormSubmit('Trade-In Enquiry — Sunny Motors Lekki');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TradeInValues>({
    resolver: zodResolver(tradeInSchema),
    defaultValues: {
      targetModel: MODELS[6]?.name || 'GLC',
    },
  });

  const onSubmit = (data: TradeInValues) => {
    void handleValidSubmit(
      {
        Name: data.fullName,
        Phone: data.phone,
        'Current Vehicle': data.currentVehicle,
        'Desired Model': data.targetModel,
        Notes: data.notes,
      },
      data.websiteFax
    );
  };

  return (
    <EnquiryFormShell
      formTitle="Trade-In Enquiry"
      submitLabel="Submit Trade-In Enquiry"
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
        <label htmlFor="ti-fax">Leave blank</label>
        <input id="ti-fax" type="text" tabIndex={-1} autoComplete="off" {...register('websiteFax')} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ti-name" className={FIELD_LABEL_CLASS}>
            Full Name *
          </label>
          <input id="ti-name" type="text" placeholder="Your full name" className={FIELD_INPUT_CLASS} {...register('fullName')} />
          {errors.fullName && <p className={FIELD_ERROR_CLASS}>{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="ti-phone" className={FIELD_LABEL_CLASS}>
            Phone Number *
          </label>
          <input id="ti-phone" type="tel" placeholder="0808..." className={FIELD_INPUT_CLASS} {...register('phone')} />
          {errors.phone && <p className={FIELD_ERROR_CLASS}>{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="ti-current" className={FIELD_LABEL_CLASS}>
            Current Vehicle *
          </label>
          <input id="ti-current" type="text" placeholder="Make, model, and year" className={FIELD_INPUT_CLASS} {...register('currentVehicle')} />
          {errors.currentVehicle && <p className={FIELD_ERROR_CLASS}>{errors.currentVehicle.message}</p>}
        </div>

        <div>
          <label htmlFor="ti-target" className={FIELD_LABEL_CLASS}>
            Model of Interest *
          </label>
          <select id="ti-target" className={FIELD_INPUT_CLASS} {...register('targetModel')}>
            {MODELS.map((m) => (
              <option key={m.slug} value={m.name}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="ti-notes" className={FIELD_LABEL_CLASS}>
          Additional Vehicle Details (Optional)
        </label>
        <textarea
          id="ti-notes"
          rows={3}
          placeholder="Condition, service history notes, or preferred weekday for appraisal."
          className={FIELD_INPUT_CLASS}
          {...register('notes')}
        />
      </div>
    </EnquiryFormShell>
  );
}
