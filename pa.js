// Système de PA : 200 PA max, chaque action coûte 2 PA.
// v1 = 1 quand PA < 200. Toutes les 60 s, si v1 = 1, le jeu envoie 60 PA (plafonné à 200).

const PA_MAX = 200;
const PA_COUT_ACTION = 2;
const PA_GAIN = 60;
const PA_INTERVALLE = 60000; // ms

const PA = {
  pa: PA_MAX,
  v1: 0,
  dernierTick: Date.now(),
  onChange: null,

  _maj() {
    this.v1 = this.pa < PA_MAX ? 1 : 0;
    if (this.onChange) this.onChange(this.pa);
  },

  depenser(cout = PA_COUT_ACTION) {
    if (this.pa < cout) return false;
    this.pa -= cout;
    this._maj();
    return true;
  },

  tick() {
    if (this.v1 === 1) this.pa = Math.min(PA_MAX, this.pa + PA_GAIN);
    this._maj();
  },

  rattraper() {
    const n = Math.floor((Date.now() - this.dernierTick) / PA_INTERVALLE);
    for (let i = 0; i < n && this.v1 === 1; i++) this.tick();
    this.dernierTick += n * PA_INTERVALLE;
  },

  exporter() {
    return { pa: this.pa, dernierTick: this.dernierTick };
  },

  importer(s) {
    this.pa = s.pa;
    this.dernierTick = s.dernierTick;
    this._maj();
    this.rattraper();
  },

  demarrer() {
    this._maj();
    setInterval(() => this.rattraper(), 1000);
    document.addEventListener("visibilitychange", () => this.rattraper());
  },
};
