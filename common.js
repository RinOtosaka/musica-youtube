import OBR from "https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3.1.0/+esm";
export { OBR };
export const KEY = "com.musicayoutube/estado";
export const LISTA = "com.musicayoutube/lista";
export const PLAYER_ID = "com.musicayoutube/player";

export async function abrirPlayer() {
  const [w, h] = await Promise.all([OBR.viewport.getWidth(), OBR.viewport.getHeight()]);
  await OBR.popover.open({
    id: PLAYER_ID,
    url: new URL("player.html", import.meta.url).href,
    width: 280,
    height: 280,
    anchorReference: "POSITION",
    anchorPosition: { left: w - 12, top: h - 70 },
    transformOrigin: { horizontal: "RIGHT", vertical: "BOTTOM" },
    disableClickAway: true,
    hidePaper: true,
  });
}
