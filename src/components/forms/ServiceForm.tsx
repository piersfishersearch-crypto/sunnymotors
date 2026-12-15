import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getNextWeekdayDateString, isWeekdayBusinessHour, isWeekdayDateString } from '../../lib/format';
import {
  EnquiryFormShell,
  FIELD_ERROR_CLASS,
  FIELD_INPUT_CLASS,
  FIELD_LABEL_CLASS,
  useDealershipFormSubmit,
} from './EnquiryFormShell';

const serviceSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  vehicleModel: z.string().trim().min(2, 'Please enter your Mercedes-Benz model.'),
  serviceType: z.string().min(1, 'Please choose a service type.'),
  preferredDate: z.string().refine(isWeekdayDateString, 'Service bay operates Monday to Friday.'),
  preferredTime: z.string().refine(isWeekdayBusinessHour, 'Hours are 09:00 to 17:00.'),
  notes: z.string().trim().max(500).optional(),
  websiteFax: z.string().optional(),
});

type ServiceValues = z.infer<typeof serviceSchema>;

export function ServiceForm() {
  const { whatsappUrl, isSubmitting, handleValidSubmit, resetSubmission } =
    useDealershipFormSubmit('Service Booking — Sunny Motors Lekki');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ServiceValues>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      serviceType: 'Scheduled Maintenance',
      preferredDate: getNextWeekdayDateString(),
      preferredTime: '09:30',
    },
  });

  const onSubmit = (data: ServiceValues) => {
    void handleValidSubmit(
      {
        Name: data.fullName,
        Phone: data.phone,
        Vehicle: data.vehicleModel,
        'Service Type': data.serviceType,
        'Preferred Date': data.preferredDate,
        'Preferred Time': data.preferredTime,
        Notes: data.notes,
      },
      data.websiteFax
    );
  };

  return (
    <EnquiryFormShell
      formTitle="Service Appointment Request"
      submitLabel="Book Service Slot"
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
        <label htmlFor="sv-fax">Leave blank</label>
        <input id="sv-fax" type="text" tabIndex={-1} autoComplete="off" {...register('websiteFax')} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="sv-name" className={FIELD_LABEL_CLASS}>
            Full Name *
          </label>
          <input id="sv-name" type="text" placeholder="Your full name" className={FIELD_INPUT_CLASS} {...register('fullName')} />
          {errors.fullName && <p className={FIELD_ERROR_CLASS}>{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="sv-phone" className={FIELD_LABEL_CLASS}>
            Phone Number *
          </label>
          <input id="sv-phone" type="tel" placeholder="0808..." className={FIELD_INPUT_CLASS} {...register('phone')} />
          {errors.phone && <p className={FIELD_ERROR_CLASS}>{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="sv-model" className={FIELD_LABEL_CLASS}>
            Vehicle Model *
          </label>
          <input id="sv-model" type="text" placeholder="e.g. GLE, C-Class, Sprinter" className={FIELD_INPUT_CLASS} {...register('vehicleModel')} />
          {errors.vehicleModel && <p className={FIELD_ERROR_CLASS}>{errors.vehicleModel.message}</p>}
        </div>

        <div>
          <label htmlFor="sv-type" className={FIELD_LABEL_CLASS}>
            Service Category *
          </label>
          <select id="sv-type" className={FIELD_INPUT_CLASS} {...register('serviceType')}>
            <option value="Scheduled Maintenance">Scheduled Maintenance</option>
            <option value="Diagnostics & Inspection">Diagnostics & Inspection</option>
            <option value="Brakes & Suspension">Brakes & Suspension</option>
            <option value="Vans / Fleet Service">Vans / Fleet Service</option>
            <option value="Other Workshop Care">Other Workshop Care</option>
          </select>
        </div>

        <div>
          <label htmlFor="sv-date" className={FIELD_LABEL_CLASS}>
            Preferred Weekday *
          </label>
          <input id="sv-date" type="date" min={getNextWeekdayDateString()} className={FIELD_INPUT_CLASS} {...register('preferredDate')} />
          {errors.preferredDate && <p className={FIELD_ERROR_CLASS}>{errors.preferredDate.message}</p>}
        </div>

        <div>
          <label htmlFor="sv-time" className={FIELD_LABEL_CLASS}>
            Drop-off Time (09:00–17:00) *
          </label>
          <input id="sv-time" type="time" min="09:00" max="17:00" className={FIELD_INPUT_CLASS} {...register('preferredTime')} />
          {errors.preferredTime && <p className={FIELD_ERROR_CLASS}>{errors.preferredTime.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="sv-notes" className={FIELD_LABEL_CLASS}>
          Work Requested / Symptoms
        </label>
        <textarea
          id="sv-notes"
          rows={3}
          placeholder="Describe your scheduled service or inspection request."
          className={FIELD_INPUT_CLASS}
          {...register('notes')}
        />
      </div>
    </EnquiryFormShell>
  );
}
