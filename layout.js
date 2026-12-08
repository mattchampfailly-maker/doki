// Positions mesurées sur tes images, en % de l'image (x, y, largeur, hauteur). gear = centre de l'engrenage.
const RATIO = 852 / 1846;   // largeur / hauteur des images de lieux
const CURSED = ["toit", "classroom", "cdi", "stop", "room", "coffee", "self", "portail", "cour", "couloir"];   // lieux qui ont des versions c.<lieu>-1 et -2
// Zone utile de bar-pa1/2/3.png (x, y, largeur, hauteur en fraction du fichier, marges transparentes retirées)
const BAR_BBOX = [[0.0326, 0.2380, 0.9349, 0.5239], [0.0624, 0.1883, 0.8751, 0.4038], [0.0571, 0.2215, 0.8858, 0.4620]];
const LIEUX = {
  toit: { pill: [25.59, 2.98, 48.83, 2.98], tab: [12.91, 75.73, 34.39, 2.71], panel: [6.57, 78.93, 86.85, 9.59], gear: [90.38, 4.5] },
  classroom: { pill: [26.73, 4.72, 46.54, 2.82], tab: [14.07, 75.87, 33.06, 3.2], panel: [5.63, 79.34, 88.75, 9.6], gear: [91.08, 6.14] },
  cdi: { pill: [27.23, 4.93, 45.54, 2.93], tab: [13.62, 77.14, 32.98, 3.09], panel: [6.69, 80.55, 86.38, 8.83], gear: [89.91, 6.34] },
  stop: { pill: [26.88, 4.55, 44.95, 2.93], tab: [12.56, 76.44, 34.04, 2.82], panel: [6.57, 79.69, 86.5, 8.61], gear: [89.79, 6.07] },
  room: { pill: [26.06, 4.6, 47.89, 3.09], tab: [13.73, 77.25, 32.98, 3.09], panel: [6.69, 80.44, 86.62, 8.34], gear: [89.32, 5.96] },
  coffee: { pill: [24.88, 4.6, 48.59, 3.09], tab: [15.38, 77.79, 31.92, 2.71], panel: [6.69, 80.72, 86.62, 8.34], gear: [90.26, 6.07] },
  self: { pill: [25.94, 4.6, 48.12, 2.98], tab: [14.2, 77.63, 32.51, 2.87], panel: [6.57, 80.77, 86.85, 8.13], gear: [89.91, 6.18] },
  portail: { pill: [27.58, 4.93, 44.84, 2.82], tab: [12.21, 72.26, 35.45, 2.82], panel: [6.22, 75.46, 87.56, 9.75], gear: [90.96, 6.28] },
  cour: { pill: [27.35, 3.9, 45.31, 2.93], tab: [11.97, 74.11, 35.8, 2.6], panel: [6.22, 77.3, 87.56, 9.48], gear: [91.08, 5.31] },
  couloir: { pill: [26.41, 5.15, 47.18, 2.98], tab: [13.03, 75.62, 34.51, 2.87], panel: [6.22, 79.04, 87.56, 9.43], gear: [90.96, 6.66] },
};
