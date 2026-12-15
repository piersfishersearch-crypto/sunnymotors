import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MODELS } from '../../data/models';
import { getNextWeekdayDateString, isWeekdayBusinessHour, isWeekdayDateString } from '../../lib/format';
import {
  EnquiryFormShell,
  FIELD_ERROR_CLASS,
  FIELD_INPUT_CLASS,
  FIELD_LABEL_CLASS,
  useDealershipFormSubmit,
} from './EnquiryFormShell';

const testDriveSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email address.').optional().or(z.literal('')),
  model: z.string().min(1, 'Please select a model of interest.'),
  preferredDate: z
    .string()
    .refine(isWeekdayDateString, 'Please choose a Monday to Friday date.'),
  preferredTime: z
    .string()
    .refine(isWeekdayBusinessHour, 'Showroom hours are 09:00 to 17:00.'),
  notes: z.string().trim().max(500).optional(),
  websiteFax: z.string().optional(),
});

type TestDriveValues = z.infer<typeof testDriveSchema>;

export function TestDriveForm({ defaultModel }: { defaultModel?: string }) {
  const { whatsappUrl, isSubmitting, handleValidSubmit, resetSubmission } =
    useDealershipFormSubmit('Test Drive Request — Sunny Motors Lekki');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TestDriveValues>({
    resolver: zodResolver(testDriveSchema),
    defaultValues: {
      model: defaultModel || MODELS[0]?.name || 'C-Class',
      preferredDate: getNextWeekdayDateString(),
      preferredTime: '10:00',
    },
  });

  const onSubmit = (data: TestDriveValues) => {
    void handleValidSubmit(
      {
        Name: data.fullName,
        Phone: data.phone,
        Email: data.email,
        Model: data.model,
        'Preferred Date': data.preferredDate,
        'Preferred Time': data.preferredTime,
        Notes: data.notes,
      },
      data.websiteFax
    );
  };

  return (
    <EnquiryFormShell
      formTitle="Test Drive Request"
      submitLabel="Request Test Drive"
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
        <label htmlFor="td-fax">Leave blank</label>
        <input id="td-fax" type="text" tabIndex={-1} autoComplete="off" {...register('websiteFax')} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="td-name" className={FIELD_LABEL_CLASS}>
            Full Name *
          </label>
          <input id="td-name" type="text" placeholder="Your full name" className={FIELD_INPUT_CLASS} {...register('fullName')} />
          {errors.fullName && <p className={FIELD_ERROR_CLASS}>{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="td-phone" className={FIELD_LABEL_CLASS}>
            Phone Number *
          </label>
          <input id="td-phone" type="tel" placeholder="0808..." className={FIELD_INPUT_CLASS} {...register('phone')} />
          {errors.phone && <p className={FIELD_ERROR_CLASS}>{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="td-email" className={FIELD_LABEL_CLASS}>
            Email (Optional)
          </label>
          <input id="td-email" type="email" placeholder="you@example.com" className={FIELD_INPUT_CLASS} {...register('email')} />
          {errors.email && <p className={FIELD_ERROR_CLASS}>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="td-model" className={FIELD_LABEL_CLASS}>
            Model of Interest *
          </label>
          <select id="td-model" className={FIELD_INPUT_CLASS} {...register('model')}>
            {MODELS.map((m) => (
              <option key={m.slug} value={m.name}>
                {m.name} ({m.category})
              </option>
            ))}
          </select>
          {errors.model && <p className={FIELD_ERROR_CLASS}>{errors.model.message}</p>}
        </div>

        <div>
          <label htmlFor="td-date" className={FIELD_LABEL_CLASS}>
            Preferred Weekday *
          </label>
          <input id="td-date" type="date" min={getNextWeekdayDateString()} className={FIELD_INPUT_CLASS} {...register('preferredDate')} />
          {errors.preferredDate && <p className={FIELD_ERROR_CLASS}>{errors.preferredDate.message}</p>}
        </div>

        <div>
          <label htmlFor="td-time" className={FIELD_LABEL_CLASS}>
            Preferred Time (09:00–17:00) *
          </label>
          <input id="td-time" type="time" min="09:00" max="17:00" className={FIELD_INPUT_CLASS} {...register('preferredTime')} />
          {errors.preferredTime && <p className={FIELD_ERROR_CLASS}>{errors.preferredTime.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="td-notes" className={FIELD_LABEL_CLASS}>
          Additional Notes (Optional)
        </label>
        <textarea
          id="td-notes"
          rows={3}
          placeholder="Let us know any questions or preferred seating/body style."
          className={FIELD_INPUT_CLASS}
          {...register('notes')}
        />
      </div>
    </EnquiryFormShell>
  );
}
