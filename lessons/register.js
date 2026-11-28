/* Fusion Academy: format materiałów. Każda lekcja ma własne instrukcje, punkty kontrolne i pytania. */
window.registerFusionLessons=function(records,extraSources=[]){
const common=[["Autodesk — ćwiczenia Fusion (PL)","https://help.autodesk.com/cloudhelp/PLK/Fusion-GetStarted/files/GS-TUTORIALS.htm"],["Autodesk — skróty klawiaturowe (PL)","https://help.autodesk.com/cloudhelp/PLK/Fusion-GetStarted/files/GUID-F0491540-0324-470A-B651-2238D0EFAC30.htm"],["Autodesk — ograniczenia licencji osobistej (EN)","https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Fusion-360-Free-License-Changes.html"]];
for(const [id,duration,intro,steps,exercise,quiz] of records){
if(window.LESSONS[id])throw Error("Powtórzona lekcja "+id);
const data={duration,intro,steps:steps.map(s=>{const [title,path,instructions,why,check,trouble,visual]=s.split("|");if(!visual||!trouble||!check)throw Error("Niepełny krok "+id);return {title,path,instructions:instructions.split("~"),why,check,trouble,visual}}),exercise:exercise.split("|"),quiz:quiz.map(s=>{const [q,correct,wrong1,wrong2,why]=s.split("|");const a=[correct,wrong1,wrong2],i=Number(id.split(".")[1])%3;a.unshift(...a.splice(3-i,i));return {q,a,correct:a.indexOf(correct),why}}),sources:[...common,...extraSources]};
window.LESSONS[id]=data;
}
};
