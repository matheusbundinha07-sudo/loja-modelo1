// ===== VALORES PADRÃO (a identidade real de cada loja fica no banco, em Configurações do painel) =====
var LOJA = "Sua loja";
var LOGO_URL = "";              // vazio: cada loja usa a logo que enviar em Configurações
var COR = "#c9a24a";            // cor principal (dourado). Ex.: #1e88e5 azul, #c4161c vermelho
var INSTAGRAM = "";
var LOJA_PADRAO = "";           // opcional: nome do link da loja aberta quando o endereço não tem ?loja=
// ================================================================
var WHATSAPP = "";              // vem das Configurações de cada loja
var SUPABASE_URL = "https://yvhybrujgsksxmpkqlcp.supabase.co";
var SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl2aHlicnVqZ3Nrc3htcGtxbGNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM5MTg5MzQsImV4cCI6MjEwOTQ5NDkzNH0.iZvphpiEP887uR24MRffP1L7mE1fQR1yyoKVmJRVBXs";
// nome da loja no endereço: /nome-da-loja (os links antigos ?loja= continuam valendo)
var SLUG_URL=(new URLSearchParams(location.search).get("loja")||(/^\/((admin|loja|vendas|mostruario|index)(\.html)?)?\/?$/.test(location.pathname)?"":location.pathname.split("/")[1])||"").toLowerCase();
