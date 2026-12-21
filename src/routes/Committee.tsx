import { createFileRoute } from "@tanstack/react-router";
import { Users } from "lucide-react";

export const Route = createFileRoute("/Committee")({
  component: CommitteesPage,
});

const committeeMembers = [
  {
    name: "Nigussie Mezgebe Gidey (PhD)",
    position: "Space and Planetary Science LEO",
    bio: "Dr. Nigussie Mezgebe Gidey is the Lead Executive Officer of the Space and Planetary Science Department at Ethiopia’s Space Science and Geospatial Institute (SSGI) and works with the Entoto Observatory and Research Center. His research centers on ionospheric physics, equatorial geomagnetic observations, and space weather over East Africa, including contributions to GPS TEC data assimilation and the early results from the Entoto equatorial geomagnetic station.",
    image: "/committee/committee1.jpg",
  },
  {
    name: "Daniel Atinafu Chekol",
    position: "Researcher",
    bio: "Daniel Atinafu Chekol is a researcher in the Space Science Research Division at the Space Science and Geospatial Institute (SSGI). His research focuses on plasma physics, MHD waves, heliophysics, and ionospheric dynamics and GPS TEC assimilation over the East African equatorial region.",
    image: "/committee/committee2.jpg",
  },
  {
    name: "Chane Moges Seid (PhD)",
    position: "Researcher",
    bio: "Dr. Chane Moges Seid is a researcher specializing in space sciences, radar and antenna systems, atmospheric coupling, and atmospheric dynamics. His  research includes interferometry observations of gravity wave effects on the sporadic E layer as well as studies on land use, land cover change, and surface temperature dynamics.",
    image: "/committee/committee3.jpg",
  },
  {
    name: "Lamessa Tamesgen Mogasa",
    position: "Researcher",
    bio: "Lamessa Tamesgen Mogasa is a researcher at the Space Science and Geospatial Institute (SSGI) in Ethiopia. His work focuses on geomagnetic activity and space weather impacts on the African ionosphere, including studies on major geomagnetic storms and collaborative observations from the equatorial geomagnetic station at the Entoto Observatory and Research Center.",
    image: "/committee/committee4.jpg",
  },
  {
    name: "Nardos Serkalem Shiferaw",
    position: "Assistant Researcher at the space science and geospatial institute (SSGI)",
    image: "/committee/committee5.jpg",
  },
];

function CommitteesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden">
        {/* Background atmosphere */}
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="absolute inset-0 bg-starfield opacity-30" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 text-center md:py-28">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-primary/5">
            <Users className="h-7 w-7 text-primary" />
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-primary">
            PAMSAC 2027
          </p>

          <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl">
            Organizing Committee
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
            Meet the researchers, scientists, and professionals contributing
            their expertise to the organization of PAMSAC 2027.
          </p>
        </div>
      </section>

      {/* =========================================================
          COMMITTEE MEMBERS
      ========================================================= */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-starfield opacity-20" />

        <div className="relative mx-auto max-w-6xl px-5 pb-24">
          {committeeMembers.map((member, index) => {
            const reversed = index % 2 !== 0;

            return (
              <article
                key={member.name}
                className="group border-t border-white/10 py-14 md:py-20"
              >
                <div
                  className={`grid items-center gap-10 md:grid-cols-12 md:gap-16 ${
                    reversed ? "md:[direction:rtl]" : ""
                  }`}
                >
                  {/* =================================================
                      PHOTO
                  ================================================= */}
                  <div className="md:col-span-4 md:[direction:ltr]">
                    <div className="relative mx-auto max-w-sm">
                      {/* subtle glow */}
                      <div className="absolute -inset-3 rounded-full bg-primary/5 blur-2xl transition-all duration-500 group-hover:bg-primary/10" />

                      <div className="relative aspect-square overflow-hidden rounded-full border border-primary/30 bg-secondary/30">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="h-full w-full object-cover grayscale-[10%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                        />
                      </div>

                      {/* Number */}
                      <div className="absolute bottom-2 right-2 flex h-12 w-12 items-center justify-center rounded-full border border-primary/40 bg-background/90 text-sm font-bold text-primary backdrop-blur-sm">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                    </div>
                  </div>

                  {/* =================================================
                      INFORMATION
                  ================================================= */}
                  <div className="md:col-span-8 md:[direction:ltr]">
                    <div className="max-w-2xl">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                        PAMSAC 2027 Committee
                      </p>

                      <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                        {member.name}
                      </h2>

                      <p className="mt-3 text-base font-semibold leading-7 text-primary">
                        {member.position}
                      </p>

                      <div className="my-6 h-px w-20 bg-primary/60" />

                      <p className="text-base leading-8 text-muted-foreground md:text-lg">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          CLOSING
      ========================================================= */}
      <section className="relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-mesh opacity-30" />

        <div className="relative mx-auto max-w-4xl px-5 py-20 text-center">
          <p className="text-base leading-8 text-muted-foreground md:text-lg">
            PAMSAC 2027 brings together researchers and professionals working
            across planetary aeronomy, magnetism, space weather, atmospheric
            science, and related disciplines to strengthen scientific
            collaboration and research capacity in Africa.
          </p>
        </div>
      </section>
    </main>
  );
}