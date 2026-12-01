import { Header } from "@/components/sections/header/Header";
import { MAIN_CONTENT_ID } from "@/content/navigation";

export default function Home() {
  return (
    <>
      <Header />
      <main
        id={MAIN_CONTENT_ID}
        tabIndex={-1}
        // The outline is inset because this element spans the whole viewport.
        className="px-4 py-16 focus-visible:-outline-offset-2 md:px-8"
      >
        <div className="mx-auto flex max-w-content flex-col gap-4">
          <h1 className="font-heading text-h1 font-bold">
            God of War Ragnarök
          </h1>
          <p className="text-body-m">Página em construção.</p>
          <p>
            Projeto de fã, sem fins comerciais e sem vínculo com a Sony. Marcas
            e imagens pertencem aos seus donos.
          </p>
        </div>
      </main>
    </>
  );
}
