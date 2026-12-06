import { useState } from "react";
import { useNavigate } from "react-router";
import { graduateService } from "../services/graduateService.js";
import { paths } from "../routes/paths.js";
import { getCurrentYear } from "../utils/date.js";

/**
 * Form to add a graduate. Connects to: POST /api/graduates
 * Design: levelup-designs/{desktop,mobile}/create_graduate_page.png
 */
function CreateGraduatePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    emailAddress: "",
    dateOfBirth: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const updateField = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const submitGraduate = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      await graduateService.create(form);
      navigate(paths.graduates);
    } catch (submissionError) {
      setError(submissionError.message || "Could not create the graduate.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="px-6 py-10 md:px-16 md:py-14">
      <p className="text-base text-orbit-green/80 md:text-xl">
        Level Up {getCurrentYear()}
      </p>

      <div className="mt-2 flex items-end gap-8">
        <h1 className="text-3xl whitespace-nowrap md:text-6xl lg:text-7xl">
          Create Graduate
        </h1>
        <div
          aria-hidden="true"
          className="mb-2 hidden h-7 w-64 shrink-0 md:block"
        >
          <div className="h-1/3 bg-lunar-blue" />
          <div className="h-1/3 bg-alien-green" />
          <div className="h-1/3 bg-rocket-red" />
        </div>
      </div>

      <form
        className="mt-10 grid gap-x-28 gap-y-12 md:grid-cols-2 md:mt-14"
        onSubmit={submitGraduate}
      >
        <label className="flex flex-col gap-3">
          <span className="text-pixel text-sm text-solar-gold md:text-base">Name</span>
          <input
            name="firstName"
            value={form.firstName}
            onChange={updateField}
            required
            className="border-b border-stardust/80 bg-transparent px-0 py-2 text-lg outline-none transition-colors focus:border-solar-gold"
          />
        </label>

        <label className="flex flex-col gap-3">
          <span className="text-pixel text-sm text-solar-gold md:text-base">Surname</span>
          <input
            name="lastName"
            value={form.lastName}
            onChange={updateField}
            required
            className="border-b border-stardust/80 bg-transparent px-0 py-2 text-lg outline-none transition-colors focus:border-solar-gold"
          />
        </label>

        <label className="flex flex-col gap-3">
          <span className="text-pixel text-sm text-solar-gold md:text-base">Phone Number</span>
          <input
            name="phoneNumber"
            value={form.phoneNumber}
            onChange={updateField}
            required
            type="tel"
            className="border-b border-stardust/80 bg-transparent px-0 py-2 text-lg outline-none transition-colors focus:border-solar-gold"
          />
        </label>

        <label className="flex flex-col gap-3">
          <span className="text-pixel text-sm text-solar-gold md:text-base">Email Address</span>
          <input
            name="emailAddress"
            value={form.emailAddress}
            onChange={updateField}
            required
            type="email"
            className="border-b border-stardust/80 bg-transparent px-0 py-2 text-lg outline-none transition-colors focus:border-solar-gold"
          />
        </label>

        <label className="flex flex-col gap-3">
          <span className="text-pixel text-sm text-solar-gold md:text-base">Date of Birth</span>
          <input
            name="dateOfBirth"
            value={form.dateOfBirth}
            onChange={updateField}
            required
            type="date"
            className="border-b border-stardust/80 bg-transparent px-0 py-2 text-lg text-orbit-green outline-none transition-colors focus:border-solar-gold"
          />
        </label>

        <div className="flex items-end md:justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="text-pixel flex h-14 w-full items-center justify-between rounded-full bg-rocket-red px-8 text-xl text-orbit-green disabled:cursor-wait disabled:opacity-70 md:w-80 md:text-2xl"
          >
            {isSubmitting ? "Adding..." : "Add New Graduate"}
            <span aria-hidden="true">👁</span>
          </button>
        </div>

        {error && (
          <p role="alert" className="text-sm text-rocket-red md:col-span-2">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}

export default CreateGraduatePage;
