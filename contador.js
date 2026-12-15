/* =====================================================================
   CONTADOR DE VISITAS (GoatCounter)
   Cuenta visitas de forma anónima: sin cookies y sin datos personales.
   Escribe entre las comillas el código de tu cuenta de GoatCounter
   (lo que va delante de .goatcounter.com). Si está vacío, no cuenta nada.
   ===================================================================== */
var CODIGO_GOATCOUNTER = "simuladoresagraria";

(function () {
  if (!CODIGO_GOATCOUNTER) return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + CODIGO_GOATCOUNTER + ".goatcounter.com/count");
  document.head.appendChild(s);
})();
