import React from "react";

export default function BannerSection() {
  return (
    <section
      className="relative flex h-screen w-full items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          'url("https://images.openai.com/static-rsc-4/fki1aCldLxmopLAa55IV8ckzPXSYP8BlpxAi7AsxcDafj8FosuZRHA3ZfOtXf0Nbod3w0kqZt-w_da8fPTANMWIQLxNyIZfymNF-uCqMBEemkAr2Gbx81H2PtZHVs6BozwrSNZln9mTEjxKOc8yc0CuQN9USbZiYkm9ISp4o-km6jb2CLSUP0-jPrPc_Aicn?purpose=fullsize")',
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[5px] text-white/80">
          Discover Something New
        </p>

        <h1 className="text-5xl font-extrabold leading-tight text-white md:text-7xl">
          Explore. Imagine.
          <span className="block text-purple-300">Create.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-xl">
          The world is full of possibilities. Discover new ideas, explore
          different perspectives, and turn ordinary moments into something
          extraordinary.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="rounded-full bg-white px-8 py-3 font-semibold text-black transition hover:bg-purple-300">
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
}
