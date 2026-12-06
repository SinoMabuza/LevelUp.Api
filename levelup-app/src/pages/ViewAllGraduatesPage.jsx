import { useEffect, useState } from "react";
import { Link } from "react-router";
import { paths } from "../routes/paths.js";
import { graduateService } from "../services/graduateService.js";
import { getCurrentYear } from "../utils/date.js";

/**
 * Lists every graduate. Connects to: GET /api/graduates
 * Design: levelup-designs/{desktop,mobile}/view_all_graduates_page.png
 * Deleting is done from this page with a confirmation popup (delete_graduate_popup.png),
 * which connects to: DELETE /api/graduates/{id}
 */
function ViewAllGraduatesPage() {
  const [graduates, setGraduates] = useState([]);
  const [error, setError] = useState("");
  const [graduateToDelete, setGraduateToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadGraduates = async () => {
    try {
      setError("");
      setGraduates(await graduateService.getAll());
    } catch (loadError) {
      setError(loadError.message || "Could not load graduates.");
    }
  };

  useEffect(() => {
    let ignore = false;

    graduateService
      .getAll()
      .then((loadedGraduates) => {
        if (!ignore) setGraduates(loadedGraduates);
      })
      .catch((loadError) => {
        if (!ignore) setError(loadError.message || "Could not load graduates.");
      });

    return () => {
      ignore = true;
    };
  }, []);

  const deleteGraduate = async () => {
    if (!graduateToDelete) return;

    setIsDeleting(true);
    try {
      await graduateService.delete(graduateToDelete.graduateId);
      setGraduateToDelete(null);
      await loadGraduates();
    } catch (deleteError) {
      setError(deleteError.message || "Could not delete the graduate.");
      setGraduateToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="px-6 py-10 md:px-16 md:py-14">
      <p className="text-base text-orbit-green/80 md:text-xl">
        Level Up {getCurrentYear()}
      </p>

      <div className="mt-2 flex items-end gap-8">
        <h1 className="text-3xl whitespace-nowrap md:text-6xl lg:text-7xl">
          Graduate List
        </h1>
        <div aria-hidden="true" className="mb-2 hidden h-7 w-64 shrink-0 md:block">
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

      <div className="mt-10 overflow-hidden rounded-sm border border-orbit-green/60 bg-black-hole/35 md:mt-14">
        <div className="grid grid-cols-[minmax(0,1fr)_145px] items-center bg-orbit-green px-4 py-4 text-black-hole md:grid-cols-[minmax(0,1.4fr)_minmax(220px,1fr)_260px] md:px-8">
          <span className="text-pixel text-xs md:text-base">Full name/names</span>
          <span className="text-pixel hidden text-base md:block">Contact details</span>
          <span className="text-pixel justify-self-end text-xs md:text-base">Actions</span>
        </div>

        {graduates.map((graduate) => {
          const fullName = `${graduate.firstName} ${graduate.lastName}`.trim();
          const contact = graduate.emailAddress || graduate.phoneNumber || "Field Empty";

          return (
            <article
              key={graduate.graduateId}
              className="grid grid-cols-[minmax(0,1fr)_145px] items-center border-t border-stardust/70 px-4 py-5 md:grid-cols-[minmax(0,1.4fr)_minmax(220px,1fr)_260px] md:px-8"
            >
              <p className="max-w-40 text-base leading-tight md:max-w-none md:text-lg">
                {fullName}
              </p>

              <p className={`hidden text-sm md:block ${!graduate.emailAddress && !graduate.phoneNumber ? "text-rocket-red" : "text-orbit-green"}`}>
                {contact}
              </p>

              <div className="flex flex-col items-end gap-3">
                <Link
                  to={paths.viewGraduate(graduate.graduateId)}
                  className="text-pixel flex h-9 w-28 items-center justify-center rounded-full border border-solar-gold text-xs text-solar-gold md:h-8 md:w-28"
                >
                  View more
                </Link>
                <Link
                  to={paths.updateGraduate(graduate.graduateId)}
                  className="text-pixel flex h-9 w-28 items-center justify-center rounded-full border border-lunar-blue text-xs text-lunar-blue md:h-8"
                >
                  Update
                </Link>
                <button
                  type="button"
                  onClick={() => setGraduateToDelete(graduate)}
                  className="text-pixel h-9 w-28 rounded-full border border-rocket-red text-xs text-rocket-red md:h-8"
                >
                  Delete
                </button>
              </div>
            </article>
          );
        })}

        {!error && graduates.length === 0 && (
          <p className="border-t border-stardust/70 px-8 py-10 text-stardust">
            No graduates found.
          </p>
        )}
      </div>

      {graduateToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-title"
          onClick={() => setGraduateToDelete(null)}
        >
          <div
            className="w-full max-w-sm bg-orbit-green px-8 py-10 text-center text-black-hole"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-pixel text-xs">Delete Graduate</p>
            <h2 id="delete-title" className="mt-2 text-4xl">
              Delete
            </h2>
            <p className="mt-2 font-sans text-xl">
              {graduateToDelete.firstName} {graduateToDelete.lastName}
            </p>

            <button
              type="button"
              onClick={deleteGraduate}
              disabled={isDeleting}
              className="text-pixel mt-8 h-12 w-full rounded-full border-2 border-rocket-red text-lg text-rocket-red disabled:opacity-60"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
            <button
              type="button"
              onClick={() => setGraduateToDelete(null)}
              className="text-pixel mt-5 h-12 w-full rounded-full border-2 border-alien-green text-lg text-alien-green"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default ViewAllGraduatesPage;
