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

const partsSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  vehicleModel: z.string().trim().min(2, 'Please enter the vehicle model.'),
  vinOrReg: z.string().trim().optional(),
  partDescription: z.string().trim().min(3, 'Please describe the part you require.'),
  websiteFax: z.string().optional(),
});

type PartsValues = z.infer<typeof partsSchema>;

export function PartsForm() {
  const { whatsappUrl, isSubmitting, handleValidSubmit, resetSubmission } =
    useDealershipFormSubmit('Genuine Parts Enquiry — Sunny Motors Lekki');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PartsValues>({
    resolver: zodResolver(partsSchema),
  });

  const onSubmit = (data: PartsValues) => {
    void handleValidSubmit(
      {
        Name: data.fullName,
        Phone: data.phone,
        Vehicle: data.vehicleModel,
        'VIN / Chassis (Optional)': data.vinOrReg,
        'Part Needed': data.partDescription,
      },
      data.websiteFax
    );
  };

  return (
    <EnquiryFormShell
      formTitle="Genuine Parts Enquiry"
      submitLabel="Enquire About Part"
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
        <label htmlFor="pt-fax">Leave blank</label>
        <input id="pt-fax" type="text" tabIndex={-1} autoComplete="off" {...register('websiteFax')} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="pt-name" className={FIELD_LABEL_CLASS}>
            Full Name *
          </label>
          <input id="pt-name" type="text" placeholder="Your full name" className={FIELD_INPUT_CLASS} {...register('fullName')} />
          {errors.fullName && <p className={FIELD_ERROR_CLASS}>{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="pt-phone" className={FIELD_LABEL_CLASS}>
            Phone Number *
          </label>
          <input id="pt-phone" type="tel" placeholder="0808..." className={FIELD_INPUT_CLASS} {...register('phone')} />
          {errors.phone && <p className={FIELD_ERROR_CLASS}>{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="pt-model" className={FIELD_LABEL_CLASS}>
            Vehicle Model *
          </label>
          <input id="pt-model" type="text" placeholder="e.g. E-Class, GLC, V-Class" className={FIELD_INPUT_CLASS} {...register('vehicleModel')} />
          {errors.vehicleModel && <p className={FIELD_ERROR_CLASS}>{errors.vehicleModel.message}</p>}
        </div>

        <div>
          <label htmlFor="pt-vin" className={FIELD_LABEL_CLASS}>
            VIN / Chassis Reference (Optional)
          </label>
          <input id="pt-vin" type="text" placeholder="Helps verify exact part fitment" className={FIELD_INPUT_CLASS} {...register('vinOrReg')} />
        </div>
      </div>

      <div>
        <label htmlFor="pt-desc" className={FIELD_LABEL_CLASS}>
          Part Name or Description *
        </label>
        <textarea
          id="pt-desc"
          rows={3}
          placeholder="Specify the component, service kit, or part number."
          className={FIELD_INPUT_CLASS}
          {...register('partDescription')}
        />
        {errors.partDescription && <p className={FIELD_ERROR_CLASS}>{errors.partDescription.message}</p>}
      </div>
    </EnquiryFormShell>
  );
}
