// BIO QUIZ PRO - v2
let CODIGOS_VALIDOS = ["BIO-TESTE-1234"];
let CODIGOS_USADOS = JSON.parse(localStorage.getItem("usados")||"[]");
function gerarCodigoNovo(){
  let c="BIO-"+Math.random().toString(36).substring(2,6).toUpperCase()+"-"+Math.random().toString(36).substring(2,6).toUpperCase();
  CODIGOS_VALIDOS.push(c);
  return c;
}
function podeEntrar(codigo){
  codigo=codigo.trim().toUpperCase();
  if(codigo==="BIO-TESTE-1234") return true;
  if(CODIGOS_USADOS.includes(codigo)) return false;
  if(CODIGOS_VALIDOS.includes(codigo)){
    CODIGOS_USADOS.push(codigo);
    localStorage.setItem("usados",JSON.stringify(CODIGOS_USADOS));
    return true;
  }
  return false;
}
