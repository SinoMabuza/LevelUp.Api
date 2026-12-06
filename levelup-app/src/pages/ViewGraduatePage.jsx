import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { graduateService } from "../services/graduateService.js";
import { getCurrentYear } from "../utils/date.js";

/**
 * Shows one graduate's details. Connects to: GET /api/graduates/{id}
 * Design: levelup-designs/{desktop,mobile}/view_graduate_page.png
 */
function ViewGraduatePage() {
  const { graduateId } = useParams();
  const [graduate, setGraduate] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    graduateService
      .getOne(graduateId)
      .then((loadedGraduate) => {
        if (!ignore) setGraduate(loadedGraduate);
      })
      .catch((loadError) => {
        if (!ignore) setError(loadError.message || "Could not load graduate details.");
      });

    return () => {
      ignore = true;
    };
  }, [graduateId]);

  const formatDate = (value) => {
    if (!value) return "-";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "-";
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  };

  return (
    <section className="px-6 py-10 md:px-16 md:py-14">
      <p className="text-base text-orbit-green/80 md:text-xl">
        Level Up {getCurrentYear()}
      </p>

      <div className="mt-2 flex items-end gap-8">
        <h1 className="text-3xl whitespace-nowrap md:text-6xl lg:text-7xl">
          View Graduate
        </h1>
        <div aria-hidden="true" className="mb-2 hidden h-7 w-64 shrink-0 md:block">
          <div className="h-1/3 bg-lunar-blue" />
          <div className="h-1/3 bg-alien-green" />
          <div className="h-1/3 bg-rocket-red" />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-10 text-sm text-rocket-red">
          {error}
        </p>
      )}

      {graduate && (
        <div className="mt-12 md:mt-14">
          <h2 className="rounded-sm bg-orbit-green px-4 py-4 text-base font-normal text-black-hole md:px-7 md:text-2xl">
            {graduate.firstName} {graduate.lastName}
          </h2>

          <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-3 md:gap-x-0">
            <Detail label="Phone Number" value={graduate.phoneNumber || "-"} />
            <Detail label="Age" value={graduate.age ?? "-"} />
            <Detail
              label="Email Address"
              value={graduate.emailAddress || "-"}
              className="col-span-2 md:col-span-1"
            />
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-8 md:max-w-xl md:gap-x-0">
            <Detail label="Date Created" value={formatDate(graduate.dateCreated)} />
            <Detail
              label="Last Edited"
              value={graduate.dateEdited ? formatDate(graduate.dateEdited) : "-"}
            />
          </div>
        </div>
      )}
    </section>
  );
}

function Detail({ label, value, className = "" }) {
  return (
    <div className={`min-w-0 border-stardust/70 md:border-r md:px-7 md:first:pl-0 ${className}`}>
      <p className="text-pixel text-xs text-solar-gold md:text-sm">{label}</p>
      <p className="mt-2 break-words text-base md:text-xl">{value}</p>
    </div>
  );
}

export default ViewGraduatePage;
