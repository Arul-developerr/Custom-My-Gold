import { personalErrors } from '../utils/profileSetup';
import { LoadingImage } from '../components/loading/LoadingImage';
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  DashboardLayout,
  DashboardLink,
} from "../components/dashboard/DashboardLayout";
import { useApp } from "../context/AppContext";

export function EditProfile() {
  const { user, updateProfile } = useApp();
  const [form, setForm] = useState({
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    dateOfBirth: user.dateOfBirth || "",
    city: user.city || "",
    gender: user.gender || "unspecified",
    avatarDataUrl: user.avatarDataUrl || "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const reader = useRef<FileReader | null>(null);
  useEffect(() => () => reader.current?.abort(), []);
  const today = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(new Date());
  const update = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };
  function save(event: FormEvent) {
    event.preventDefault();
    const next = personalErrors(form, false);
    if (!form.fullName.trim()) next.fullName = "Enter your full name.";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email address.";
    if (
      form.phone && (!/^[+\d\s()-]+$/.test(form.phone) ||
      form.phone.replace(/\D/g, "").length < 7 ||
      form.phone.replace(/\D/g, "").length > 15)
    )
      next.phone = "Enter a valid mobile number.";
    if (form.dateOfBirth && form.dateOfBirth > today)
      next.dateOfBirth = "Date of birth cannot be in the future.";
    setErrors(next);
    if (Object.keys(next).length) {
      document
        .querySelector<HTMLInputElement>(
          `.dash-form input[name="${Object.keys(next)[0]}"]`,
        )
        ?.focus();
      return;
    }
    try { updateProfile({
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      gender: form.gender as typeof user.gender,
      avatarDataUrl: form.avatarDataUrl || undefined,
    });
    setSaved(true); } catch { setErrors({ submit: "Your changes could not be saved. Please try again." }); }
  }
  const photo = (file?: File) => {
    if (!file) return;
    reader.current?.abort();
    if (
      !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
      file.size > 200000
    ) {
      setErrors((current) => ({
        ...current,
        photo: "Choose a PNG, JPEG or WebP image under 200 KB.",
      }));
      return;
    }
    const next = new FileReader();
    reader.current = next;
    next.onload = () => {
      update("avatarDataUrl", String(next.result));
      setErrors((current) => ({ ...current, photo: "" }));
    };
    next.onerror = () =>
      setErrors((current) => ({
        ...current,
        photo: "The photograph could not be read. Try another file.",
      }));
    next.readAsDataURL(file);
  };
  return (
    <DashboardLayout
      title="Personal information"
      description="A few details that make this account yours."
    >
      <form className="dash-form" onSubmit={save} noValidate>
        <div className="dash-photo-edit">
          <span className="dash-avatar dash-avatar-large">
            {form.avatarDataUrl ? (
              <LoadingImage src={form.avatarDataUrl} alt="Profile preview" />
            ) : (
              form.fullName.charAt(0)
            )}
          </span>
          <label className="dash-field">
            Profile image
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) => photo(event.target.files?.[0])}
            />
            <small>PNG, JPEG or WebP · up to 200 KB · saved locally</small>
          </label>
          {form.avatarDataUrl && (
            <button
              type="button"
              className="dash-text-link"
              onClick={() => {
                reader.current?.abort();
                update("avatarDataUrl", "");
              }}
            >
              Remove photo
            </button>
          )}
          {errors.photo && (
            <p role="alert" className="dash-error">
              {errors.photo}
            </p>
          )}
        </div>
        <div className="dash-form-grid">
          {(
            [
              {
                key: "fullName",
                label: "Full name",
                type: "text",
                complete: "name",
              },
              {
                key: "email",
                label: "Email address",
                type: "email",
                complete: "email",
              },
              {
                key: "phone",
                label: "Mobile number",
                type: "tel",
                complete: "tel",
              },
              {
                key: "dateOfBirth",
                label: "Date of birth (optional)",
                type: "date",
                complete: "bday",
              },
              {
                key: "city",
                label: "City (optional)",
                type: "text",
                complete: "address-level2",
              },
            ] as const
          ).map((field) => (
            <label className="dash-field" key={field.key}>
              {field.label}
              <input
                name={field.key}
                type={field.type}
                autoComplete={field.complete}
                value={form[field.key]}
                onChange={(event) => update(field.key, event.target.value)}
                max={field.type === "date" ? today : undefined}
                maxLength={field.key === "fullName" ? 80 : 120}
                aria-invalid={Boolean(errors[field.key])}
                aria-describedby={
                  errors[field.key] ? `error-${field.key}` : undefined
                }
              />
              {errors[field.key] && (
                <small id={`error-${field.key}`} className="dash-error">
                  {errors[field.key]}
                </small>
              )}
            </label>
          ))}
          <label className="dash-field">
            Gender (optional)
            <select
              value={form.gender}
              onChange={(event) => update("gender", event.target.value)}
            >
              <option value="unspecified">Prefer not to say</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
          </label>
        </div>
        <p className="dash-note">
          This updates your local demo profile. It does not change an
          authentication credential.
        </p>
        {errors.submit && <p role="alert" className="dash-error">{errors.submit}</p>}
        {saved && (
          <p role="status" className="dash-message is-success">
            Your profile has been saved.
          </p>
        )}
        {Object.values(errors).some(Boolean) && (
          <p role="alert" className="dash-error">
            Please correct the highlighted fields.
          </p>
        )}
        <div className="dash-form-actions">
          <button type="submit" className="dash-primary">
            Save changes
          </button>
          <DashboardLink to="/profile" className="dash-secondary">
            {saved ? "Return to dashboard" : "Cancel"}
          </DashboardLink>
        </div>
      </form>
    </DashboardLayout>
  );
}
