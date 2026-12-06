import { Link } from "react-router";
import { paths } from "../routes/paths.js";

/** Landing page. Design: levelup-designs/{desktop,mobile}/landing_home_page.png */
function HomePage() {
  return (
    <main className="relative flex min-h-svh flex-1 flex-col overflow-hidden bg-space px-6 py-16 md:px-16">
      <img
        src="/assets/logos/softserve-logo.webp"
        alt="SoftServe"
        className="absolute top-8 left-1/2 z-10 w-20 -translate-x-1/2 md:top-10 md:w-28"
      />

      <section className="relative z-10 mt-28 flex flex-col items-start md:mt-auto md:mb-36">
        <img
          src="/assets/logos/time-to-level-up.webp"
          alt="Time to Level Up"
          className="w-[310px] max-w-[70vw] md:w-[560px] md:max-w-[48vw]"
        />
        <p className="text-pixel mt-3 text-2xl md:mt-5 md:text-4xl">
          The Graduate Experience
        </p>

        <Link
          to={paths.graduates}
          className="text-pixel mt-6 flex w-fit items-center gap-6 rounded-full bg-rocket-red px-6 py-3 text-xl text-orbit-green md:mt-8 md:px-8 md:text-2xl">
          View graduates
          <img
            src="/assets/icons/rocket_white.webp"
            alt=""
            aria-hidden="true"
            className="h-6 w-6"
          />
        </Link>
      </section>

      <img
        src="/assets/illustrations/cover.webp"
        alt=""
        className="absolute right-[-85px] bottom-8 h-[58%] object-contain md:right-0 md:bottom-0 md:h-[78%]"
      />

      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 left-0 h-16"
      >
        <div className="h-[25%] bg-lunar-blue" />
        <div className="h-[25%] bg-alien-green" />
        <div className="h-[25%] bg-solar-gold" />
        <div className="h-[25%] bg-rocket-red" />
      </div>
    </main>
  );
}

export default HomePage;
