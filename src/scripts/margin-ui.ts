import { calculate, fields, summary, type Field, type Scenario } from "./margin";

export function initMargin() {
  const locale = document.documentElement.lang === "es" ? "es" : "en";
  const en = locale === "en";
  const get = (id: string) => document.getElementById(id)!;
  const input = (key: Field) => get(key) as HTMLInputElement;
  const set = get("scenario") as HTMLFieldSetElement;
  const radios = [...set.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  const chosen = () => radios.find(radio => radio.checked)!;
  const save = get("save-estimate") as HTMLButtonElement;
  const live = get("announcement");
  const result = get("valid-result");
  const bar = result.querySelector<HTMLElement>(".margin-split div")!;
  const outputs = result.querySelectorAll<HTMLElement>("[data-out]");
  let timer: number;

  function announce(message: string) {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { live.textContent = message; }, 300);
  }

  function update(notify = true) {
    const values = Object.fromEntries(fields.map(key => [key, input(key).value])) as Scenario;
    const r = calculate(values);
    for (const key of fields) {
      const error = !r.ok && r.invalid.includes(key);
      get("err-" + key).hidden = !error;
      input(key).setAttribute("aria-invalid", String(error));
    }
    result.hidden = save.disabled = !r.ok;
    get("input-warning").hidden = r.ok || !r.invalid.length;
    get("zero-warning").hidden = r.ok || !!r.invalid.length;
    if (!r.ok) {
      get("quick-result").textContent = "—";
      if (notify) announce(r.invalid.length ? get("input-warning").innerText : get("zero-warning").innerText);
      return;
    }

    const plan = chosen().dataset;
    const custom = r.vendor !== Number(plan.rate) * 100;
    get("base-warning").hidden = custom || plan.kind !== "from";
    get("edit-warning").hidden = !custom;
    const view = summary(r, locale);
    get("quick-result").textContent = `${view.margin} · ${view.contribution}`;
    for (const node of outputs) node.textContent = view[node.dataset.out as keyof typeof view];
    result.querySelector("[data-out=margin]")!.toggleAttribute("data-long", view.margin.length > 8);
    bar.style.width = view.share;
    bar.parentElement!.hidden = r.contribution < 0;
    if (notify) announce([get("result-title").innerText, view.margin, view.balance, view.contribution,
      view.goal, view.minimum, view.status, get("base-warning").hidden ? "" : get("base-warning").innerText].join(" "));
  }

  function selectPlan() {
    const radio = chosen();
    for (const block of document.querySelectorAll<HTMLElement>("[data-plan], [data-rate-for]")) {
      block.hidden = (block.dataset.plan ?? block.dataset.rateFor) !== radio.value;
      if (block.hidden) block.querySelector("details")?.removeAttribute("open");
    }
  }

  for (const radio of radios) radio.addEventListener("change", () => {
    input("vendor").value = radio.dataset.rate!;
    selectPlan();
    update();
  });
  for (const key of fields) input(key).addEventListener("input", () => update());
  get("restore").addEventListener("click", () => {
    for (const radio of radios) radio.checked = radio.defaultChecked;
    for (const key of fields) input(key).value = input(key).defaultValue;
    selectPlan();
    update();
  });

  // Explicit local export only. The contact templates are rendered at build time.
  save.addEventListener("click", () => {
    const lines = [
      en ? "Agency estimate · USD" : "Cálculo de agencia · USD",
      chosen().labels![0].innerText, "",
      ...fields.map(key => [input(key).labels![0].innerText, input(key).value, get("unit-" + key).innerText].join(" ")),
      "", get("result-title").innerText, result.innerText, "",
      en ? "Before overhead and tax." : "Antes de gastos generales e impuestos.",
    ];
    const file = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = en ? "agency-margin.txt" : "margen-agencia.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });

  // Recalculate after a back/forward navigation if the browser restored controls.
  function refresh() {
    selectPlan();
    update(false);
  }
  window.addEventListener("pageshow", refresh);
  refresh();
  set.disabled = false;
}
