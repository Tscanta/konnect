import { useId, useRef, useState } from 'react';
import { AlertCircle, ArrowLeft, CalendarX, Save } from 'lucide-react';
import { CONTACT_STATUSES, STATUS } from '../../utils/constants';
import { validateContactForm } from '../../utils/validation';

const EMPTY_FORM = {
  name: '',
  role: '',
  company: '',
  linkedin: '',
  event: '',
  notes: '',
  followUpDate: '',
  status: STATUS.TO_FOLLOW_UP,
};

export default function ContactForm({
  initialContact = null,
  onSave,
  onCancel,
}) {
  const isEditing = Boolean(initialContact);
  const headingId = useId();
  const baseId = useId();
  const nameInputRef = useRef(null);
  const linkedinInputRef = useRef(null);
  const dateInputRef = useRef(null);

  const [values, setValues] = useState(() =>
    initialContact
      ? {
          name: initialContact.name || '',
          role: initialContact.role || '',
          company: initialContact.company || '',
          linkedin: initialContact.linkedin || '',
          event: initialContact.event || '',
          notes: initialContact.notes || '',
          followUpDate: initialContact.followUpDate || '',
          status: initialContact.status || STATUS.TO_FOLLOW_UP,
        }
      : { ...EMPTY_FORM }
  );

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const fieldId = (name) => `${baseId}-${name}`;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    // Clear an existing field error as soon as the user starts fixing it.
    if (errors[name]) {
      const nextErrors = validateContactForm({ ...values, [name]: value });
      setErrors((prev) => {
        const copy = { ...prev };
        if (!nextErrors[name]) {
          delete copy[name];
        }
        return copy;
      });
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const nextErrors = validateContactForm(values);
    setErrors((prev) => {
      const copy = { ...prev };
      if (nextErrors[name]) {
        copy[name] = nextErrors[name];
      } else {
        delete copy[name];
      }
      return copy;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitAttempted(true);

    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) {
        nameInputRef.current?.focus();
      } else if (validationErrors.linkedin) {
        linkedinInputRef.current?.focus();
      } else if (validationErrors.followUpDate) {
        dateInputRef.current?.focus();
      }
      return;
    }

    onSave(values);
  };

  const showError = (field) => Boolean(errors[field] && (touched[field] || submitAttempted));

  const errorCount = Object.keys(errors).length;

  const inputBaseClass =
    'mt-1.5 block w-full min-h-[44px] rounded-lg border bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-blue-600';

  const getBorderClass = (field) =>
    showError(field)
      ? 'border-red-400 focus-visible:outline-red-600'
      : 'border-slate-300 hover:border-slate-400';

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-5">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer -ml-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="border-b border-slate-100 pb-4">
          <h1
            id={headingId}
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            {isEditing ? 'Edit Contact' : 'Add Contact'}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isEditing
              ? 'Update details, conversation notes, or follow-up timing.'
              : 'Save someone you met so you never lose context or forget a follow-up.'}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          aria-labelledby={headingId}
          noValidate
          className="mt-6 space-y-5"
        >
          {submitAttempted && errorCount > 0 && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span>
                Please fix {errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`} before saving.
              </span>
            </div>
          )}

          {/* 1. Full name (required) */}
          <div>
            <label
              htmlFor={fieldId('name')}
              className="block text-sm font-medium text-slate-800"
            >
              Full name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              ref={nameInputRef}
              id={fieldId('name')}
              name="name"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., Rahul Kumar"
              aria-invalid={showError('name') ? 'true' : 'false'}
              aria-describedby={showError('name') ? `${fieldId('name')}-error` : undefined}
              className={`${inputBaseClass} ${getBorderClass('name')}`}
            />
            {showError('name') && (
              <p
                id={`${fieldId('name')}-error`}
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.name}
              </p>
            )}
          </div>

          {/* 2 & 3. Role & Company */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor={fieldId('role')}
                className="block text-sm font-medium text-slate-800"
              >
                Role / designation
              </label>
              <input
                id={fieldId('role')}
                name="role"
                type="text"
                autoComplete="organization-title"
                enterKeyHint="next"
                value={values.role}
                onChange={handleChange}
                placeholder="e.g., Software Engineer"
                className={`${inputBaseClass} ${getBorderClass('role')}`}
              />
            </div>

            <div>
              <label
                htmlFor={fieldId('company')}
                className="block text-sm font-medium text-slate-800"
              >
                Company / organization
              </label>
              <input
                id={fieldId('company')}
                name="company"
                type="text"
                autoComplete="organization"
                enterKeyHint="next"
                value={values.company}
                onChange={handleChange}
                placeholder="e.g., Google"
                className={`${inputBaseClass} ${getBorderClass('company')}`}
              />
            </div>
          </div>

          {/* 4. LinkedIn URL */}
          <div>
            <label
              htmlFor={fieldId('linkedin')}
              className="block text-sm font-medium text-slate-800"
            >
              LinkedIn URL
            </label>
            <input
              ref={linkedinInputRef}
              id={fieldId('linkedin')}
              name="linkedin"
              type="url"
              inputMode="url"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              value={values.linkedin}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="https://linkedin.com/in/rahulkumar"
              aria-invalid={showError('linkedin') ? 'true' : 'false'}
              aria-describedby={
                showError('linkedin')
                  ? `${fieldId('linkedin')}-error`
                  : `${fieldId('linkedin')}-help`
              }
              className={`${inputBaseClass} ${getBorderClass('linkedin')}`}
            />
            {showError('linkedin') ? (
              <p
                id={`${fieldId('linkedin')}-error`}
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.linkedin}
              </p>
            ) : (
              <p
                id={`${fieldId('linkedin')}-help`}
                className="mt-1.5 text-xs text-slate-500"
              >
                Optional. Full profile link or linkedin.com/in/username.
              </p>
            )}
          </div>

          {/* 5. Event where we met */}
          <div>
            <label
              htmlFor={fieldId('event')}
              className="block text-sm font-medium text-slate-800"
            >
              Event where we met
            </label>
            <input
              id={fieldId('event')}
              name="event"
              type="text"
              enterKeyHint="next"
              value={values.event}
              onChange={handleChange}
              placeholder="e.g., Google DevFest, Smart India Hackathon"
              className={`${inputBaseClass} ${getBorderClass('event')}`}
            />
          </div>

          {/* 6. Conversation notes */}
          <div>
            <label
              htmlFor={fieldId('notes')}
              className="block text-sm font-medium text-slate-800"
            >
              Conversation notes
            </label>
            <textarea
              id={fieldId('notes')}
              name="notes"
              rows={4}
              value={values.notes}
              onChange={handleChange}
              placeholder="What did you talk about? Shared interests, projects, promised links..."
              className={`mt-1.5 block w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-base sm:text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-blue-600 ${getBorderClass('notes')}`}
            />
          </div>

          {/* 7. Follow-up date (optional) */}
          <div className={isEditing ? 'grid grid-cols-1 gap-5 sm:grid-cols-2' : ''}>
            <div>
              <label
                htmlFor={fieldId('followUpDate')}
                className="block text-sm font-medium text-slate-800"
              >
                Follow-up date
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  ref={dateInputRef}
                  id={fieldId('followUpDate')}
                  name="followUpDate"
                  type="date"
                  value={values.followUpDate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={showError('followUpDate') ? 'true' : 'false'}
                  aria-describedby={
                    showError('followUpDate')
                      ? `${fieldId('followUpDate')}-error`
                      : `${fieldId('followUpDate')}-help`
                  }
                  className={`block w-full min-h-[44px] rounded-lg border bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-blue-600 ${getBorderClass('followUpDate')}`}
                />
                {values.followUpDate && (
                  <button
                    type="button"
                    onClick={() =>
                      setValues((prev) => ({ ...prev, followUpDate: '' }))
                    }
                    title="Clear follow-up date"
                    aria-label="Clear follow-up date"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
                  >
                    <CalendarX className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              {showError('followUpDate') ? (
                <p
                  id={`${fieldId('followUpDate')}-error`}
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.followUpDate}
                </p>
              ) : (
                <p
                  id={`${fieldId('followUpDate')}-help`}
                  className="mt-1.5 text-xs text-slate-500"
                >
                  Optional. Contacts with a date appear in Follow-ups.
                </p>
              )}
            </div>

            {isEditing && (
              <div>
                <label
                  htmlFor={fieldId('status')}
                  className="block text-sm font-medium text-slate-800"
                >
                  Status
                </label>
                <select
                  id={fieldId('status')}
                  name="status"
                  value={values.status}
                  onChange={handleChange}
                  className={`${inputBaseClass} border-slate-300 hover:border-slate-400`}
                >
                  {CONTACT_STATUSES.map((statusOption) => (
                    <option key={statusOption} value={statusOption}>
                      {statusOption}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              {isEditing ? 'Save Changes' : 'Save Contact'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
