export default function UploadPage() {
  return (
    <div className="max-w-2xl flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold mb-2">Загрузить трек</h1>
        <p className="text-muted text-sm">
          Платформа для артистов 16–25 лет. Без лейблов, без посредников.
        </p>
      </header>

      <form className="glass rounded-xl p-6 flex flex-col gap-5">
        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-muted">Название</span>
          <input
            type="text"
            placeholder="Название трека"
            className="bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-accent2"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-muted">Жанр</span>
          <select className="bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-accent2">
            <option>Lo-fi</option>
            <option>Indie-electronica</option>
            <option>Bedroom-pop</option>
            <option>Hyperpop</option>
            <option>Shoegaze</option>
            <option>Indie-folk</option>
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-muted">Файл</span>
          <div className="border-2 border-dashed border-white/15 rounded-lg p-8 text-center text-muted text-sm">
            Перетащи .wav или .mp3 сюда
            <div className="text-[11px] mt-1">до 50 MB · мастер-версия</div>
          </div>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-muted">Описание</span>
          <textarea
            rows={4}
            placeholder="Расскажи о треке. Что вдохновило, как записывал."
            className="bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-accent2 resize-none"
          />
        </label>

        <button
          type="button"
          className="self-start px-5 py-2.5 rounded-full bg-white text-bg font-semibold text-sm hover:scale-[1.02] transition"
        >
          Опубликовать
        </button>
      </form>
    </div>
  );
}
