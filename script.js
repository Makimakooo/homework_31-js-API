const input = document.getElementById("search");
const resultsEl = document.getElementById("results");

input.addEventListener("input", async () => {
  const q = input.value.trim();
  resultsEl.innerHTML = "";
  if (q.length < 2) return;
  const res = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(q)}`);
  const items = await res.json();
  items.forEach(({ show }) => {
    resultsEl.innerHTML += `
      <article class="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
        <div class="aspect-[2/3] bg-slate-800">
          <img src="${show.image?.medium||''}" alt="${show.name}" class="w-full h-full object-cover"/>
        </div>
        <div class="p-3">
          <h3 class="font-medium">${show.name}</h3>
        </div>
      </article>
    `;
  });
});