// Nom dans le jeu -> dossier, préfixe du fichier, zéro devant le numéro, numéros de sprites par émotion
// Rina : sprites 8 et 12 (oeil mi-clos) gardés de côté exprès, émotion "mort" pour sa mort
// Fichier = place/characters/<dossier>/<pre><numéro>.png  (ex : Haru/hugo_01.png, Shiori/ines-1.png)
const PERSOS = {
  "Haru":  { dossier: "Haru",   pre: "hugo_",  pad: true,  e: { content:[2,3,6,13,16,20], neutre:[1,9,11,15], colere:[5,7,8,10,14,18], peur:[12,18], honteux:[17,10], surprise:[4,19], triste:[11,17] } },
  "Midori": { dossier: "Midori", pre: "maeva_", pad: true,  e: { content:[2,3,6,13,16], neutre:[1,7,11,15,17,18], colere:[20,14,10], peur:[12,5], honteux:[19,12,10,8], surprise:[4,8], triste:[5,9] } },
  "Shiori":  { dossier: "Shiori", pre: "ines-",  pad: false, e: { content:[2,19,13,15,20], neutre:[1,3,8,9,12], colere:[5,10,8], peur:[18,14,7,16], honteux:[17,14,11,10,9,4], surprise:[7], triste:[6,5] } },
  "Akane":  { dossier: "Akane",  pre: "jade_",  pad: true,  e: { content:[20,16,9,3,2], neutre:[1,7,8,17,18], colere:[5,15,17], peur:[19,14,12], honteux:[12,11,10], surprise:[12,4,3], triste:[6,13] } },
  "Rina":   { dossier: "Rina",   pre: "lea-",   pad: false, e: { content:[1,2,13,17], neutre:[3,4,7,9,19], colere:[5,16,19], peur:[20], honteux:[18,16,11,15], surprise:[10,14], triste:[6], mort:[8,12] } }
};
