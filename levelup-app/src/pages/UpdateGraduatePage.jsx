import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { paths } from "../routes/paths.js";
import { graduateService } from "../services/graduateService.js";
import { getCurrentYear } from "../utils/date.js";

/**
 * Form to edit a graduate. Connects to: GET /api/graduates/{id} and PUT /api/graduates/{id}
 * Design: levelup-designs/{desktop,mobile}/update_graduate_page.png
 */
function UpdateGraduatePage() {
  const { graduateId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    emailAddress: "",
    dateOfBirth: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let ignore = false;

    graduateService
      .getOne(graduateId)
      .then((graduate) => {
        if (ignore) return;
        setForm({
          firstName: graduate.firstName ?? "",
          lastName: graduate.lastName ?? "",
          phoneNumber: graduate.phoneNumber ?? "",
          emailAddress: graduate.emailAddress ?? "",
          dateOfBirth: graduate.dateOfBirth
            ? String(graduate.dateOfBirth).slice(0, 10)
            : "",
        });
      })
      .catch((loadError) => {
        if (!ignore) setError(loadError.message || "Could not load the graduate.");
      });

    return () => {
      ignore = true;
    };
  }, [graduateId]);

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
      await graduateService.update(graduateId, form);
      navigate(paths.viewGraduate(graduateId));
    } catch (submissionError) {
      setError(submissionError.message || "Could not update the graduate.");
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
          Update Graduate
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

      {error && (
        <p role="alert" className="mt-8 text-sm text-rocket-red">
          {error}
        </p>
      )}

      <form
        className="mt-10 grid gap-x-28 gap-y-12 md:mt-14 md:grid-cols-2"
        onSubmit={submitGraduate}
      >
        <label className="flex flex-col gap-3">
          <span className="text-pixel text-sm text-solar-gold md:text-base">
            Name
          </span>
          <input
            name="firstName"
            value={form.firstName}
            onChange={updateField}
            required
            className="border-b border-stardust/80 bg-transparent px-0 py-2 text-lg outline-none transition-colors focus:border-solar-gold"
          />
        </label>

        <label className="flex flex-col gap-3">
          <span className="text-pixel text-sm text-solar-gold md:text-base">
            Surname
          </span>
          <input
            name="lastName"
            value={form.lastName}
            onChange={updateField}
            required
            className="border-b border-stardust/80 bg-transparent px-0 py-2 text-lg outline-none transition-colors focus:border-solar-gold"
          />
        </label>

        <label className="flex flex-col gap-3">
          <span className="text-pixel text-sm text-solar-gold md:text-base">
            Phone Number
          </span>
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
          <span className="text-pixel text-sm text-solar-gold md:text-base">
            Email Address
          </span>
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
          <span className="text-pixel text-sm text-solar-gold md:text-base">
            Date of Birth
          </span>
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
            {isSubmitting ? "Updating..." : "Update Graduate"}
            <img
              src="/assets/icons/rocket_white.webp"
              alt=""
              aria-hidden="true"
              className="h-6 w-6"
            />
          </button>
        </div>
      </form>
    </section>
  );
}

export default UpdateGraduatePage;
