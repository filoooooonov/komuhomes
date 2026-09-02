import type { Metadata } from "next";

import { mergeOpenGraph } from "@/utilities/mergeOpenGraph";

const description =
  "Tietosuojaseloste, jossa kerrotaan, miten Intu Enterprises Oy käsittelee henkilötietoja KomuHomes-verkkosivuilla.";

export const metadata: Metadata = {
  title: "Privacy · KomuHomes",
  description,
  openGraph: mergeOpenGraph({
    title: "Privacy · KomuHomes",
    description,
    url: "/privacy",
  }),
};

export default function PrivacyPage() {
  return (
    <main className="px-4 lg:px-20 pt-32 pb-[var(--footer-height-mobile)] md:pb-[var(--footer-height-desktop)] bg-background">
      <section className="max-w-4xl mx-auto py-16 space-y-8">
        <header className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-wider text-green">
            KomuHomes
          </p>
          <h1 className="text-3xl md:text-4xl font-medium text-neutral-900">
            Tietosuojaseloste
          </h1>
        </header>

        <div className="space-y-10 text-sm md:text-base text-neutral-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-medium text-neutral-900">
              Johdanto
            </h2>
            <p>
              Tämän tietosuojaselosteen tarkoituksena on kertoa teille, kuinka
              Intu Enterprises Oy (&quot;me&quot;) kerää ja käsittelee
              henkilötietojasi, joita olet antanut meille tai joita olemme
              keränneet sinulta verkkosivujemme kautta{" "}
              <a
                href="https://www.komuhomes.com/"
                className="text-green underline underline-offset-2 decoration-green/40 hover:decoration-green"
              >
                https://www.komuhomes.com/
              </a>{" "}
              (&quot;Verkkosivut&quot;).
            </p>
            <p>
              Käsittelemme henkilötietojasi ainoastaan tämän
              tietosuojaselosteen mukaisesti.
            </p>
            <p>
              Intu Enterprises Oy on tässä tietosuojaselosteessa kuvaillun
              henkilötietojen käsittelyn rekisterinpitäjä. Voitte ottaa
              yhteyttä meihin käyttämällä osiossa &quot;Yhteystiedot&quot;
              ilmoitettuja yhteystietoja.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg md:text-xl font-medium text-neutral-900">
              Keräämämme tiedot
            </h2>

            <p>
              Intu Enterprises Oy voi käsitellä seuraavia henkilötietoja, jotka
              on kerätty verkkosivujen varauskalenterin (Calendly) kautta:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Sähköpostiosoite</li>
              <li>Nimi</li>
            </ul>

            <p>
              Intu Enterprises Oy voi käsitellä seuraavia tietoja, jotka on
              kerätty verkkosivujen kautta käyttäen Google Analytics
              -palvelua:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Käyttäjien määrä verkkosivulla</li>
              <li>Istunnon tilastot</li>
              <li>Arvioitu maantieteellinen sijainti</li>
              <li>Selaimen ja laitteen tiedot</li>
            </ul>

            <p>
              Verkkosivujamme käyttämällä voimme kerätä tietoa teistä
              esimerkiksi evästeillä. Käytämme evästeitä vain, jos olette
              antaneet siihen suostumuksenne, ellei kyse ole sivuston toiminnan
              kannalta välttämättömistä evästeistä. Keräämme tietoa myös siitä,
              miten käytätte verkkosivujamme ja olette vuorovaikutuksessa niiden
              kanssa.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-medium text-neutral-900">
              Keräämämme tiedot
            </h2>
            <p>
              Käytämme syöttämäänne sähköpostiosoitetta ollaksemme yhteydessä
              teihin.
            </p>
            <p>
              Käsittelemme tietoja käyttäjäkokemuksen ja verkkosivujen
              toimivuuden optimoimiseksi, kuten tilastojen luomiseksi sekä
              palvelun parantamiseksi.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-medium text-neutral-900">
              Kerättyjen henkilötietojen oikeusperuste
            </h2>
            <p>
              Sähköpostin keräämisen peruste on rekisteröidyn suostumus
              sähköpostiosoitteen käyttöön yhteydenottoa varten. Suostumuksen
              voi peruuttaa olemalla yhteydessä osiossa &quot;Yhteystiedot&quot;
              sijaitsevia yhteystietoja käyttäen.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-medium text-neutral-900">
              Henkilötietojen säilyttäminen
            </h2>
            <p>
              Henkilötietoja säilytetään niin kauan kuin meillä on tarve olla
              teihin yhteydessä. Poistamme henkilötiedot pyynnöstä, tai kun
              viimeisimmästä yhteydenotosta on kulunut 24 kuukautta.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-medium text-neutral-900">
              Yhteystiedot
            </h2>
            <div className="space-y-1">
              <p>Intu Enterprises Oy</p>
              <p>Hämeentie 3,</p>
              <p>00530 Helsinki, Finland</p>
              <p>Y-tunnus 3218485-2</p>
            </div>
            <p className="mt-2">
              <a
                href="mailto:help@komuhomes.com"
                className="text-green underline underline-offset-2 decoration-green/40 hover:decoration-green"
              >
                help@komuhomes.com
              </a>
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}

