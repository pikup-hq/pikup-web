/** The picture shown when someone shares a Pikup link. scripts/make-images.mjs photographs it. */
export default function ShareCard() {
  return (
    <div id="share-card" className="fixed inset-0 z-50 flex h-[630px] w-[1200px] flex-col justify-between bg-white p-16">
      <img src="/brand/logo.svg" alt="" width={220} />
      <div>
        <p className="max-w-4xl text-[116px] leading-[0.95] font-extrabold tracking-display">Your stomach is calling.</p>
        <p className="mt-8 text-[34px] font-bold text-slate">Food delivery in Ikole-Ekiti</p>
      </div>
      <div className="absolute inset-y-0 right-0 w-10 bg-pikup" />
    </div>
  );
}
