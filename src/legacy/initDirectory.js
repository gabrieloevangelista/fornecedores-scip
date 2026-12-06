export function initDirectory(callbacks) {

const COUNTRY_META={"Brasil":{"iso":"BR","ddi":"+55","icon":"https://img.icons8.com/color/48/brazil-circular.png","lat":-14.24,"lng":-51.93},"Colômbia":{"iso":"CO","ddi":"+57","icon":"https://img.icons8.com/color/48/colombia-circular.png","lat":4.57,"lng":-74.3},"Equador":{"iso":"EC","ddi":"+593","icon":"https://img.icons8.com/color/48/ecuador-circular.png","lat":-1.83,"lng":-78.18},"Bolívia":{"iso":"BO","ddi":"+591","icon":"https://img.icons8.com/color/48/bolivia-circular.png","lat":-16.29,"lng":-63.59},"Argentina":{"iso":"AR","ddi":"+54","icon":"https://img.icons8.com/color/48/argentina-circular.png","lat":-38.42,"lng":-63.62},"Uruguai":{"iso":"UY","ddi":"+598","icon":"https://img.icons8.com/color/48/uruguay-circular.png","lat":-32.52,"lng":-55.77},"Venezuela":{"iso":"VE","ddi":"+58","icon":"https://img.icons8.com/color/48/venezuela-circular.png","lat":6.42,"lng":-66.59},"Peru":{"iso":"PE","ddi":"+51","icon":"https://img.icons8.com/color/48/peru-circular.png","lat":-9.19,"lng":-75.02},"Chile":{"iso":"CL","ddi":"+56","icon":"https://img.icons8.com/color/48/chile-circular.png","lat":-35.68,"lng":-71.54},"Panamá":{"iso":"PA","ddi":"+507","icon":"https://img.icons8.com/color/48/panama-circular.png","lat":8.54,"lng":-80.78},"Nicarágua":{"iso":"NI","ddi":"+505","icon":"https://img.icons8.com/color/48/nicaragua-circular.png","lat":12.87,"lng":-85.21},"Costa Rica":{"iso":"CR","ddi":"+506","icon":"https://img.icons8.com/color/48/costa-rica.png","zoom":true,"lat":9.75,"lng":-83.75},"República Dominicana":{"iso":"DO","ddi":"+1 809","icon":"https://img.icons8.com/color/48/dominican-republic-circular.png","lat":18.74,"lng":-70.16},"Trinidad e Tobago":{"iso":"TT","ddi":"+1 868","icon":"https://img.icons8.com/color/48/trinidad-and-tobago-circular.png","lat":10.69,"lng":-61.22},"México":{"iso":"MX","ddi":"+52","icon":"https://img.icons8.com/color/48/mexico-circular.png","lat":23.63,"lng":-102.55},"Estados Unidos":{"iso":"US","ddi":"+1","icon":"https://img.icons8.com/color/48/usa-circular.png","lat":39.83,"lng":-98.58},"Canadá":{"iso":"CA","ddi":"+1","icon":"https://img.icons8.com/color/48/canada-circular.png","lat":56.13,"lng":-106.35},"Itália":{"iso":"IT","ddi":"+39","icon":"https://img.icons8.com/color/48/italy-circular.png","lat":41.87,"lng":12.57},"San Marino":{"iso":"SM","ddi":"+378","icon":"https://img.icons8.com/color/48/san-marino-circular.png","lat":43.94,"lng":12.46},"Áustria":{"iso":"AT","ddi":"+43","icon":"https://img.icons8.com/color/48/austria-circular.png","lat":47.52,"lng":14.55},"Espanha":{"iso":"ES","ddi":"+34","icon":"https://img.icons8.com/color/48/spain-circular.png","lat":40.46,"lng":-3.75},"Alemanha":{"iso":"DE","ddi":"+49","icon":"https://img.icons8.com/color/48/germany-circular.png","lat":51.17,"lng":10.45},"Portugal":{"iso":"PT","ddi":"+351","icon":"https://img.icons8.com/color/48/portugal-circular.png","lat":39.4,"lng":-8.22},"França":{"iso":"FR","ddi":"+33","icon":"https://img.icons8.com/color/48/france-circular.png","lat":46.23,"lng":2.21},"Reino Unido":{"iso":"GB","ddi":"+44","icon":"https://img.icons8.com/color/48/great-britain-circular.png","lat":55.38,"lng":-3.44},"Arábia Saudita":{"iso":"SA","ddi":"+966","icon":"https://img.icons8.com/color/48/saudi-arabia-circular.png","lat":23.89,"lng":45.08},"Omã":{"iso":"OM","ddi":"+968","icon":"https://img.icons8.com/color/48/oman-circular.png","lat":21.47,"lng":55.98},"Emirados Árabes Unidos":{"iso":"AE","ddi":"+971","icon":"https://img.icons8.com/color/48/united-arab-emirates-circular.png","lat":23.42,"lng":53.85},"Índia":{"iso":"IN","ddi":"+91","icon":"https://img.icons8.com/color/48/india-circular.png","lat":20.59,"lng":78.96},"Paquistão":{"iso":"PK","ddi":"+92","icon":"https://img.icons8.com/color/48/pakistan-circular.png","lat":30.38,"lng":69.35},"Indonésia":{"iso":"ID","ddi":"+62","icon":"https://img.icons8.com/color/48/indonesia-circular.png","lat":-0.79,"lng":113.92},"Malásia":{"iso":"MY","ddi":"+60","icon":"https://img.icons8.com/color/48/malaysia-circular.png","lat":4.21,"lng":101.98},"Filipinas":{"iso":"PH","ddi":"+63","icon":"https://img.icons8.com/color/48/philippines-circular.png","lat":12.88,"lng":121.77},"China":{"iso":"CN","ddi":"+86","icon":"https://img.icons8.com/color/48/china-circular.png","lat":35.86,"lng":104.2},"Quênia":{"iso":"KE","ddi":"+254","icon":"https://img.icons8.com/color/48/kenya-circular.png","lat":-0.02,"lng":37.91},"Nigéria":{"iso":"NG","ddi":"+234","icon":"https://img.icons8.com/color/48/nigeria-circular.png","lat":9.08,"lng":8.68},"Tunísia":{"iso":"TN","ddi":"+216","icon":"https://img.icons8.com/color/48/tunisia-circular.png","lat":33.89,"lng":9.54},"África do Sul":{"iso":"ZA","ddi":"+27","icon":"https://img.icons8.com/color/48/south-africa-circular.png","lat":-30.56,"lng":22.94},"Austrália":{"iso":"AU","ddi":"+61","icon":"https://img.icons8.com/color/48/australia-circular.png","lat":-25.27,"lng":133.78},"Nova Zelândia":{"iso":"NZ","ddi":"+64","icon":"https://img.icons8.com/color/48/new-zealand-circular.png","lat":-40.9,"lng":174.89},"Paraguai":{"iso":"PY","ddi":"+595","icon":"https://img.icons8.com/color/48/paraguay-circular.png","lat":-23.44,"lng":-58.44}};
const CONTINENT_ORDER=["América do Sul","América Central e Caribe","América do Norte","Europa","Ásia","África","Oceania"];
const COLOR_PRESETS=[
{name:"Azul Oceano",hex:"#2563eb",dark:"#3b82f6",accent:"#8b5cf6"},
{name:"Índigo Violeta",hex:"#6366f1",dark:"#818cf8",accent:"#ec4899"},
{name:"Esmeralda",hex:"#059669",dark:"#10b981",accent:"#06b6d4"},
{name:"Turquesa",hex:"#0891b2",dark:"#06b6d4",accent:"#3b82f6"},
{name:"Âmbar",hex:"#d97706",dark:"#f59e0b",accent:"#ef4444"},
{name:"Rosa Coral",hex:"#e11d48",dark:"#fb7185",accent:"#f59e0b"},
{name:"Grafite",hex:"#334155",dark:"#94a3b8",accent:"#64748b"}
];
const _K=["id","order","continente","regiao","pais","empresa","classificacao","produto","cidade","endereco","telefone","email","site","evidencia","observacoes","lat","lng"];
const _SUP_A=[["sup-1",1,"América do Sul","América do Sul","Brasil","ISOCIL / Monolev","Fabricante","Monolev","Vila Velha, Espírito Santo","Estrada Ayrton Senna da Silva, s/n, Barramares, Vila Velha, ES, Brasil","+55 27 99917-1924; +55 27 3339-8186","contato@monolev.com.br","https://monolev.com.br/; https://isocil.com.br/","Painel monolítico EPS com malha de aço e argamassa projetada","Confirmar endereço industrial e contatos antes de negociação.",-20.36,-40.32],["sup-2",2,"América do Sul","América do Sul","Brasil","Concrete Wall Indústria Ltda","Fabricante","Sistema monolítico industrializado (núcleo EPS + reforço em aço CA-70)","Itu, São Paulo","Avenida Tiradentes, 2700, Parque Industrial, Itu, SP, CEP 13309-640 (CNPJ 52.024.687/0001-07)","+55 11 4003-4979; +55 11 5043-6253","comercial@concretewall.com.br","https://concretewall.com.br/","Site oficial declara painéis fabricados sob controle industrial em Itu/SP; cadastro empresarial indica atividade industrial.","PRIORIDADE 1 — Fabricante industrial; confirmar em contato se a soldagem das telas e a montagem tridimensional ocorrem na unidade de Itu.",-23.26,-47.3],["sup-3",3,"América do Sul","América do Sul","Colômbia","ALMASA","Fabricante","Almapanel / EMMEDUE","Mosquera, Cundinamarca","Zona Franca de Occidente, Mosquera, Cundinamarca, Colômbia","+57 601 2700 777","","https://almasa.com.co/; https://almasa.com.co/almapanel/","Sistema estrutural EPS com tecnologia EMMEDUE","Contato publicado; confirmar endereço de acesso e responsável comercial.",4.71,-74.23],["sup-4",4,"América do Sul","América do Sul","Colômbia","INNOVAPOR S.A.S.","Fabricante","Almapanel / EMMEDUE","Mosquera, Cundinamarca","Av. Troncal de Occidente #20-85, Zona Franca de Occidente, Bodega 4, Mosquera, Colômbia","","","https://www.innovapor.co/; https://co.linkedin.com/company/innovapor-sas","Painel EPS com malhas eletrossoldadas e tecnologia EMMEDUE","Telefone e e-mail comercial não confirmados.",4.72,-74.21],["sup-5",5,"América do Sul","América do Sul","Colômbia","Industrial Conconcreto","Fabricante","Durapanel / M2 EMMEDUE","Galapa, região metropolitana de Barranquilla","Km 114, Av. Cordialidad, Manzana 11, Lote 45, Zona Franca Zofía, via Galapa, Colômbia","+57 311 300 7524; +57 313 716 3104","contactenos@industrialcc.co","https://industrialconconcreto.com/; https://industrialconconcreto.com/contacto_durapanel/","Painel EPS estrutural com tecnologia M2 EMMEDUE","Contato e localização reportados na pesquisa; reconfirmar antes de visita.",10.9,-74.89],["sup-6",6,"América do Sul","América do Sul","Colômbia","MACROPOR","Fabricante","Macropanel","Cali, Valle del Cauca","Cali, Valle del Cauca, Colômbia","+57 312 373 2253; +57 320 674 0586; +57 315 253 2734","","https://www.macropor.com/; https://www.macropor.com/productos/macropanel","Painel tridimensional EPS com malhas de aço e conectores","Endereço completo e e-mail não confirmados.",3.45,-76.53],["sup-7",7,"América do Sul","América do Sul","Colômbia","ICOPOR PANEL PLUS S.A.S.","Fabricante","MuroPanel","Bogotá","Calle 49D Sur #90-79, Bogotá, Colômbia","+57 315 793 0332; +57 320 881 7392; +57 601 702 6226","","https://icoporpanelplus.com/","EPS e malha de aço; confirmar configuração exata da armadura 3D","Confirmar dupla malha e conectores diagonais da versão comercial.",4.61,-74.16],["sup-8",8,"América do Sul","América do Sul","Colômbia","M.R. Icopor para Obras S.A.S.","Fabricante / distribuidor a validar","MuroPanel / EPS","Fontibón, Bogotá","Cra. 112 #20B-46, Fontibón, Bogotá, Colômbia","+57 601 718 6823; +57 310 332 1568","mricopor@gmail.com","https://www.icoporparaobrasmr.com/","Comercializa/fabrica produtos EPS e MuroPanel","Confirmar se fabrica painel 3D completo ou revende.",4.68,-74.14],["sup-9",9,"América do Sul","América do Sul","Equador","AISLAPOL S.A.","Fabricante","3D Panel","Guayaquil / Daule","Km 9,5 Vía a Daule, Calle Pública 44 e Av. Casuarinas, INMACONSA, Guayaquil, Equador; escritório: Edifício Platinum II, piso 6, sala 601, La Aurora, Daule","+593 4 505 0600; +593 98 154 0265","","https://aislapol.com/; https://aislapol.com/paredes-productos/; https://aislapol.com/contactanos/","Painel EPS com malhas eletrossoldadas nas duas faces e conectores","E-mail não identificado; usar formulário oficial.",-2.11,-79.93],["sup-10",10,"América do Sul","América do Sul","Bolívia","HORMIPRET","Fabricante","Panel 3D","Santa Cruz de la Sierra","6º Anillo, Parque Industrial, Santa Cruz de la Sierra, Bolívia; matriz: Calle Padre Porres 300","+591 3 352 3835; +591 2 228 0028","ventas@hormipret.com","https://hormipret.com/; https://hormipret.com/index.php?dir=producto&id=36; https://hormipret.com/index.php?dir=contacto","EPS autoextinguível, dupla malha galvanizada e diagonais eletrossoldadas","Confirmar qual telefone atende a fábrica e exportação.",-17.78,-63.14],["sup-11",11,"América do Sul","América do Sul","Argentina","MAXPANEL","Fabricante","MaxPanel / painéis EPS 3D","Guaymallén, Mendoza","Mansilla 751, San José, Guaymallén, Mendoza, Argentina","+54 9 261 551 5032","info@maxpanelesar.com","https://maxpanel.com.ar/","Painéis EPS com dupla malha e conectores","Confirmar disponibilidade de exportação e ficha técnica atual.",-32.89,-68.82],["sup-12",12,"América do Sul","América do Sul","Uruguai","IGABEN S.A.","Fabricante","Panel 3D","Mendoza Chico, Florida","Ruta 5, km 75.300, Mendoza Chico, Florida, Uruguai","+598 98 100 505","arqigabensa@gmail.com","https://igabensa.com/; https://igabensa.com/panel3d/","Painel tridimensional EPS com duas malhas eletrossoldadas e argamassa projetada","Confirmar telefone e capacidade de produção.",-34.23,-56.22],["sup-13",13,"América do Sul","América do Sul","Venezuela","INDUSTRIAS ISOTEX","Fabricante","MPanel / M2","Caracas; La Victoria; Valencia; Barquisimeto","Caracas: Av. Gonzales Rincones, Edif. Isotex, Zona Industrial La Trinidad; La Victoria: Av. Principal Urb. Soco, Sector La Chapa; Valencia: Zona Industrial Carabobo, Transversal 9; Barquisimeto: Zona Industrial 2, Carrera 1, Av. Ruiz Díaz de Lemos, Parcela 212","+58 212 945 3094; +58 244 321 5407 ramal 205; +58 414 344 2359; +58 412 559 4760","isotexventas@gmail.com; isotexlv@gmail.com; isotexval@gmail.com; isolaraventas@gmail.com","https://grupoisotex.com/; https://grupoisotex.com/sistemas-de-paredes/panel-de-malla-mpanel/","Painel EPS estrutural com dupla malha galvanizada e conectores","Confirmar operação atual e disponibilidade dos números.",10.43,-66.87],["sup-14",14,"América do Sul","América do Sul","Peru","PANECONS S.A. – Sucursal Perú","Fabricante histórico / situação atual a validar","EMMEDUE","Callao, Lima","Av. Elmer Faucett 2864, Callao, Peru","+51 1 631 5300","contacto@mdue.pe","https://www.mdue.pe/","Histórico de produção de painéis EMMEDUE","Operação comercial atual e contatos não confirmados; tratar como lead de validação.",-12.03,-77.1],["sup-15",15,"América Central e Caribe","América Central","Panamá","INDUSTRIAS ECOTEC DE PANAMÁ","Fabricante","MPANEL M2 / PCH","Pacora, Panamá","Parque Industrial de Las Américas, Pacora, Panamá","+507 305 1551; +507 305 1550","info@ecotecpanama.com","https://ecotecpanama.com/; https://ecotecpanama.com/paredes/panel-de-malla-m2/; https://ecotecpanama.com/contacto/","Painel estrutural EPS com dupla malha e conectores M2","Confirmar endereço completo e contato comercial.",9.08,-79.29],["sup-16",16,"América Central e Caribe","América Central","Nicarágua","PANELCONSA S.A.","Fabricante","EMMEDUE M2","Masaya / Managua","Km 30, Carretera Masaya–Granada, Complejo Industrial INCA, Masaya, Nicarágua; showroom em Bolonia, Managua","+505 2522 2620; +505 2522 2264; +505 5871 6098; +505 5783 0111","gerencia@panelconsa.com; gerenciacomercial@panelconsa.com","https://www.panelconsa.com/; https://www.panelconsa.com/contacto/","Painéis M2 de EPS e malhas galvanizadas","Confirmar contatos e endereço do showroom.",11.97,-86.09],["sup-17",17,"América Central e Caribe","América Central","Nicarágua","ECOTEC NICARAGUA","Fabricante / fornecedor","Covintec / PCH","Managua / Estelí","Km 12,5 Carretera Norte, Parque Industrial Las Mercedes, Lote 47, Nicarágua; escritório Los Robles, 16 Av. Sureste, Managua","+505 2278 4506; +505 2278 5026","ventas@ecotec.com.ni","https://ecotecnicaragua.com/","Painéis EPS com malha tridimensional; linhas PCH e Covintec","Confirmar endereço e configuração de cada linha.",12.15,-86.17],["sup-18",18,"América Central e Caribe","América Central","Costa Rica","PANELCO","Distribuidor / instalador","Covintec","San Antonio de Belén, Heredia","Logic Park, Ofibodegas 19 e 21, San Antonio de Belén, Heredia, Costa Rica","+506 2293 7478; +506 7039 3413","","https://www.panelcocr.com/es/contactenos","Distribuição do sistema Covintec, transporte e instalação","Não classificado como fabricante local; e-mail via formulário.",9.98,-84.18],["sup-19",19,"América Central e Caribe","Caribe","República Dominicana","ISOTEX DOMINICANA S.A.S.","Fabricante","MPanel / M2","Pedro Brand, Santo Domingo","Parque Industrial Duarte, Autopista Duarte Km 22 ½, Pedro Brand, Santo Domingo, República Dominicana","+1 809 561 5599","info@grupoisotex.net","https://isotexdominicana.com/; https://isotexdominicana.com/paredes/mpanel/","Painel EPS com dupla malha galvanizada e conectores transversais","Confirmar endereço e contato antes de visita.",18.57,-70.09],["sup-20",20,"América Central e Caribe","Caribe","Trinidad e Tobago","TIAHCO – Therml Impac Affordable Homes","Fabricante / sistema relacionado","Therml-Impac","Chaguanas","Lot 23-24, IDC Industrial Estate, Biljah Road, Chaguanas, Trinidad e Tobago","+1 868 665 4883","info@tiahco.com","https://www.tiahco.com/; https://www.tiahco.com/therml-impac-building-system/","EPS com gaiola estrutural de aço e concreto/argamassa nas faces; geometria pode diferir do M2","Sistema relacionado da família SCIP; confirmar equivalência técnica.",10.52,-61.41],["sup-21",21,"América do Norte","América do Norte – México","México","COVINTEC","Fabricante","Panel Covintec","Lerma de Villada, Estado do México","Bicentenario, Manzana 075, Isidro Fabela, 52004 Lerma de Villada, Estado do México, México","+52 55 1327 8097; +52 55 1327 8186","ventas@covintec.com","https://covintec.com/; https://covintec.com/contacto/; https://covintec.com/expertos/","Painel estrutural tridimensional com EPS e estrutura de aço","Confirmar contato e endereço fabril atual.",19.29,-99.51],["sup-22",22,"América do Norte","América do Norte – México","México","RSG 3-D DE MEXICO","Fabricante","RSG 3-D / SCIP","Mexicali, Baja California","Carretera San Felipe #733, Cerro Prieto 1, Mexicali, Baja California, México","+1 760 693 1340","JGM@RSG3D.COM","https://www.rsg3d.com/; https://www.rsg3d.com/company","Fabricante de SCIP com núcleo EPS e armadura metálica; sistema associado a equipamentos EVG","Contato comercial dos EUA; reconfirmar telefone e endereço fabril.",32.58,-115.45],["sup-23",23,"América do Norte","América do Norte – Estados Unidos","Estados Unidos","TIPS – Total Integrated Panel Systems","Fabricante","TIPS Panel / SCIP","Morgan, Utah","375 East 400 North, Morgan, UT 84050, Estados Unidos","+1 801 510 7770","","https://www.tipspanel.com/","Painel EPS entre duas malhas de aço com conectores diagonais e concreto projetado","E-mail não identificado; confirmar endereço e telefone.",41.04,-111.68],["sup-24",24,"América do Norte","América do Norte – Estados Unidos","Estados Unidos","STRUCTURAL PANELS GCT / Gulf Concrete Technology","Fabricante","GCT / M2 / SCIP","Long Beach, Mississippi","4739 W. Oreck Road, Long Beach, MS 39560, Estados Unidos","+1 866 936 6416","sales@gctm2.com","https://structuralpanelsgct.com/; https://structuralpanelsgct.com/technical-data/","Fabricação de SCIP para paredes, pisos e coberturas","Confirmar contato e operação atual.",30.35,-89.15],["sup-25",25,"América do Norte","América do Norte – Estados Unidos","Estados Unidos","VERO BUILDING SYSTEMS","Fabricante","SCIP / M2 EMMEDUE","Kissimmee, Florida","1401 Flora Blvd, Kissimmee, FL 34741, Estados Unidos","+1 850 446 5429","info@verobuilt.com","https://verobuildingsystems.com/","Fabricação de painéis SCIP para paredes, pisos e coberturas","Confirmar endereço fabril e contato.",28.29,-81.41],["sup-26",26,"América do Norte","América do Norte – Estados Unidos","Estados Unidos","FORTIFIED STRUCTURAL SOLUTIONS","Fabricante","SCIP / antigo Concrewall USA","Panama City, Florida","423 E 15th Street, Panama City, FL 32405, Estados Unidos","+1 850 920 9255","contact@fortifiedstructuralsolutions.com","https://fortifiedstructuralsolutions.com/","Painéis estruturais SCIP; tecnologia industrial SCHNELL","Confirmar operação, produto e contato atuais.",30.18,-85.65],["sup-27",27,"América do Norte","América do Norte – Estados Unidos","Estados Unidos","TRIDIPANEL","Fornecedor / integrador","SCIP / Tridipanel","Califórnia (endereço completo não confirmado)","Não confirmado","+1 760 822 9875; +1 530 392 2600","panel@tridipanel.com","https://tridipanel.com/","Fornecimento e execução especializada em SCIP","Não confirmado como fabricante independente.",36.78,-119.42],["sup-28",28,"América do Norte","América do Norte – Estados Unidos","Estados Unidos","USS-PANEL Technologies","Fornecedor / sistema","USS-PANEL / SCIP","West Palm Beach, Florida (localização comercial informada)","Endereço fabril não localizado","+1 888 280 9008","info@usspaneltech.com","https://usspaneltech.com/","Sistema SCIP proprietário, fornecimento e suporte técnico","Fábrica própria não confirmada; classificar como fornecedor até validação.",26.72,-80.05],["sup-29",29,"América do Sul","América do Sul","Chile","COVINTEC CHILE LTDA.","Fabricante","Panel Covintec","Quilicura, Santiago","Carretera General San Martín 9360, Quilicura, Santiago, Chile","+56 2 2623 9212","covintec@covintec.cl","https://www.covintec.cl/","Painel estrutural tridimensional EPS com armadura eletrossoldada (>1.680 pontos/m²), certificado IDIEM","Confirmar condições comerciais e exportação a partir de Santiago.",-33.36,-70.73],["sup-30",30,"América do Norte","América do Norte – México","México","PanelEco","Fabricante / construtora","SCIP / EPS 3D","Cabo San Lucas, Baja California Sur","Cabo San Lucas, Baja California Sur, México","","","https://www.paneleco.com/","Fabricação e construção com painéis estruturais SCIP no México (+20 anos de operação)","Telefone, e-mail e endereço fabril completo a confirmar via site oficial.",22.89,-109.91],["sup-31",31,"América do Norte","América do Norte – Estados Unidos","Estados Unidos","HOUSEI (SCIP)","Fornecedor / sistema","HOUSEI SCIP","Estados Unidos (sede comercial a confirmar)","Não confirmado","+1 320 322 7943; +1 980 382 0915","contact@housei.io","https://housei.io/scip/","Sistema SCIP com núcleo EPS, dupla malha eletrossoldada e concreto projetado","Confirmar localização fabril e área de atendimento.",35.23,-80.84],["sup-32",32,"América do Norte","América do Norte – Estados Unidos","Estados Unidos","Strata Worldwide (Global HQ)","Fornecedor / sistema","Strata EVG-3D / SCIP Spray Panels","Sandy Springs, Georgia","8800 Roswell Road, Suite 145, Sandy Springs, GA 30350, Estados Unidos","+1 770 321 2500; +1 800 691 6601","info@strataworldwide.com","https://www.strataworldwide.com/mining/strata-geotech-mining/spray-panels-mining; https://www.strataworldwide.com/contact","Painéis estruturais EVG-3D SCIP com núcleo EPS, dupla malha eletrossoldada e diagonais treliçadas para shotcrete","Confirmar disponibilidade de linha civil/residencial além de infraestrutura e mineração.",33.93,-84.38],["sup-33",33,"América do Norte","América do Norte – Canadá","Canadá","Strata Canada","Fornecedor / escritório regional","Strata EVG-3D / SCIP Spray Panels","North Bay, Ontario","North Bay, Ontario, Canadá","","info@strataworldwide.com","https://www.strataworldwide.com/contact","Representação canadense da Strata Worldwide para painéis EVG-3D / SCIP e suporte técnico","Telefone local não publicado; confirmar estoque/fornecimento de painéis 3D no Canadá.",46.31,-79.46],["sup-34",34,"Europa","Europa Meridional","Itália","Emmedue S.p.A.","Fabricante / detentor de tecnologia","EMMEDUE M2","Fano, Pesaro e Urbino","Via Giuseppe Toniolo, 39/b, Zona Industriale Bellocchi, 61032 Fano (PU), Itália","+39 0721 631365; +39 0721 855650","info@mdue.it","https://www.mdue.it/en/; https://www.mdue.it/en/emmedue-panels","Sistema original EMMEDUE: painel modular EPS entre dupla malha galvanizada com conectores; certificações ETA, ICC-ES e DRJ","Matriz italiana (fornece painéis e plantas industriais licenciadas no mundo todo).",43.82,13.02],["sup-35",35,"Europa","Europa Meridional","Itália","Schnell S.p.A. / Schnell Home","Detentor de tecnologia / fabricante de linhas","Concrewall® / Polistop","Colli al Metauro, Pesaro e Urbino","Via Sandro Rupoli, 2, Zona Ind. San Liberio, 61036 Colli al Metauro (PU), Itália","+39 0721 878711","marketing@schnell.it","https://www.schnellgroup.com/en/Company/Schnell_Home/; https://www.schnellgroup.com/en/Products/precast-panels-concrewall/","Tecnologia patenteada Concrewall de painéis EPS corrugados com dupla malha eletrossoldada galvanizada e conectores (+50 plantas globais)","Foco principal em plantas industriais e rede mundial de produtores Concrewall; confirmar venda direta de painéis.",43.76,12.9],["sup-36",36,"Europa","Europa Meridional","Itália","Greenwalls S.p.A.","Fabricante","Painel EPS EMMEDUE","Corato, Bari","Viale dei Ginepri, Corato (BA), Itália","+39 080 246 3523","","https://www.mdue.it/en/the-emmedue-building-system-will-attend-the-saie-2022-in-bologna-italy-with-greenwalls-spa.php","Parceiro fabricante italiano do sistema construtivo estrutural EPS EMMEDUE","E-mail e site próprio não confirmados; validar contatos comerciais.",41.15,16.41],["sup-37",37,"Europa","Europa Meridional","Itália","Poliespanso S.r.l.","Fabricante / sistema relacionado","Plastbau® (EPS / ICF)","Valdaro, Mântua","Via Amerigo Vespucci, 10, Valdaro (MN), Itália","+39 0376 343011","","https://www.poliespanso.com/; https://www.poliespanso.pt/","Painéis estruturais EPS e fôrmas isolantes Plastbau® (ICF) certificados CE para paredes e lajes; arquitetura difere do SCIP projetado","Sistema relacionado da família EPS estrutural (concreto moldado in loco em vez de shotcrete); e-mail via formulário.",45.14,10.85],["sup-38",38,"Europa","Europa Meridional","San Marino","Nidyon","Fabricante","Sistema Costruttivo Nidyon® / Nitri","San Marino","República de San Marino (atuação Itália / Emília-Romanha)","","","https://www.nidyon.com/; https://www.nidyon.com/contatti","Painel EPS-RF autoextinguível com dupla malha eletrossoldada galvanizada (ø2,5 mm, 50×50 mm) e conectores ø3 mm, ensaiado em mesa vibratória","Telefone, e-mail e endereço exato da fábrica em San Marino a confirmar via formulário oficial.",43.94,12.46],["sup-39",39,"Europa","Europa Meridional","San Marino","Emmedue Division","Fornecedor / divisão técnica","EMMEDUE","Dogana, San Marino","Via Fondo Ausa, 23, 47891 Dogana, San Marino","+378 0549 908 926","info@emmeduedivision.com","https://www.emmeduedivision.com/en/contact-us/","Divisão técnica e comercial associada ao sistema construtivo EMMEDUE","Confirmar escopo de fornecimento direto vs. matriz italiana em Fano.",43.98,12.49],["sup-40",40,"Europa","Europa Central","Áustria","EVG Entwicklungs- und Verwertungs-Gesellschaft m.b.H.","Detentor de tecnologia / fabricante de linhas","EVG 3D®","Raaba-Grambach, Graz","Gustinus-Ambrosi-Straße 1-3, 8074 Raaba-Grambach, Graz, Áustria","+43 316 4005-0","sales@evg.com; evg@evg.com","https://evg.com/en/evg-3d/; https://evg.com/en/contact/","Sistema estrutural EVG 3D® de núcleo EPS com dupla malha 50×50 mm e diagonais treliçadas (D60/D100/D200), aprovado internacionalmente","Fabricante austríaco de linhas EVG 3D® e suporte técnico global; pode indicar produtores locais de painéis por país.",47.03,15.49],["sup-41",41,"Europa","Europa Ocidental","Espanha","EBA S.L. (Estructuras Bioclimáticas Avanzadas)","Integrador / construtora","Painel EPS com malha + concreto projetado (DIT Torroja)","Sevilha (delegações Madrid, Málaga e País Basco)","Sevilha, Espanha (atendimento nacional sob agendamento)","","","https://ebaslu.es/construir-una-casa-prefabricada-con-hormigon/; https://ebaslu.es/contactar-con-eba-sl/","Execução de edificações com painéis EPS ondulados com dupla malha galvanizada e microconcreto projetado (homologação DIT Torroja / tipo EMMEDUE)","Não confirmado como fabricante avulso de painéis; telefone e e-mail via formulário oficial.",37.39,-5.98],["sup-42",42,"Europa","Europa Central","Alemanha","Strata Europe","Fornecedor / escritório regional","Strata EVG-3D / SCIP Spray Panels","Saarbrücken","Ursulinenstr. 35, Saarbrücken, Alemanha","","info@strataworldwide.com","https://www.strataworldwide.com/contact","Escritório europeu da Strata Worldwide; linha inclui painéis estruturais EVG-3D / SCIP","Telefone local não publicado; confirmar disponibilidade comercial de painéis 3D na Europa.",49.24,7.0],["sup-43",43,"Ásia","Oriente Médio","Arábia Saudita","Alian Industry Company (Al Kathiri Holding)","Fabricante","EMMEDUE M2","Riade","Riade, Arábia Saudita","+966 920004192","info@alianind.com","https://alianind.com/; https://alkathiriholding.com/our-subsidiaries/alian-industry-co/","Fabricante licenciado na Arábia Saudita de painéis estruturais EPS com dupla malha de aço (tecnologia italiana EMMEDUE M2)","Confirmar endereço industrial exato e atendimento para exportação no Golfo.",24.71,46.68],["sup-44",44,"Ásia","Oriente Médio","Omã","WATAD / Al Oula Industrial (Khazaen)","Fabricante","WATAD / EMMEDUE","Barka, Khazaen Economic City","Khazaen Economic City, Barka, Omã","","","https://www.aloulaidc.om/en/","Fábrica em Omã operando com tecnologia italiana EMMEDUE (núcleo EPS, dupla malha de aço e conectores passantes)","Telefone e e-mail comercial direto da unidade WATAD a confirmar via site da Al Oula.",23.68,57.89],["sup-45",45,"Ásia","Oriente Médio","Emirados Árabes Unidos","CEMEX UAE (EPS + Shotcrete)","Fornecedor / sistema","EPS 3D Wire Mesh + Cemex Shotcrete","Dubai","Al-Quoz Industrial Area 3, PO Box 37900, Dubai, Emirados Árabes Unidos","","","https://www.cemex.ae/products-and-solutions/concrete/expanded-polystyrene-panels-eps-cemex-shotcrete; https://www.cemex.ae/contact-us","Solução integrada de painéis tridimensionais EPS com malha de aço eletrossoldada e shotcrete aplicado em obra","Confirmar telefone internacional (local toll-free 800CEMEX) e fornecimento avulso de painéis.",25.14,55.23],["sup-46",46,"Ásia","Oriente Médio","Emirados Árabes Unidos","TSSC Group (EASYWALL™)","Fabricante / sistema relacionado","EASYWALL™ EPS","Dubai","Sheikh Mohammed Bin Zayed Road (E311), Dubai, Emirados Árabes Unidos","+971 4 885 0343","","https://tsscgroup.com/products-and-services/easywall-light-weight-wall-panels/","Painel leve com núcleo EPS revestido por placas cimentícias (geometria difere do SCIP de dupla malha projetada)","Sistema relacionado de painel EPS; confirmar equivalência estrutural e e-mail comercial.",25.0,55.17]];

const _SUP_B=[["sup-47",47,"Ásia","Ásia Meridional","Índia","Beardsell Limited (QuikBuild-3D)","Fabricante","QuikBuild-3D Panels","Chennai, Tamil Nadu (unidades Secunderabad / Kolkata)","Chennai, Tamil Nadu, Índia","+91 44 2829 3296; +91 44 2829 0900; +91 44 2829 0901","sales@beardsell.co.in","https://beardsell.co.in/construction/quikbuild-3d-panels/; https://beardsell.co.in/contact/","Painéis estruturais 3D com núcleo EPS e malha metálica eletrossoldada (linha QuikBuild-3D)","Confirmar endereço da fábrica responsável pela linha QuikBuild-3D e capacidade de exportação.",13.08,80.27],["sup-48",48,"Ásia","Ásia Meridional","Índia","Hikae Equs (Hikae Buildings Suppliers Pvt Ltd)","Fabricante","Hikae Equs 3D EPS Panel","Madukkarai, Coimbatore, Tamil Nadu","Door 27/3, AVM Campus, Velanthavalam Road, Nethaji Puram, KG Chavidi, Madukkarai, Pichanur, Tamil Nadu, Índia","+91 977 804 9059; +91 807 292 7629","","https://www.hikaeequs.com/panels-2/","Painel estrutural EPS com malha galvanizada TMT e conectores treliçados (parede simples, dupla, laje, escada e curvo)","E-mail comercial não publicado; validar contatos e especificações de carga.",10.89,76.95],["sup-49",49,"Ásia","Ásia Meridional","Índia","Pacific Polytech","Fabricante / fornecedor","3D EPS Panels","Índia (cidade fabril a confirmar)","Não confirmado","","","http://www.pacificpolytech.co.in/3d-eps-panels.html","Painéis 3D EPS para construção civil; página técnica dedicada à linha 3D EPS","Telefone, e-mail, endereço e configuração exata da malha/diagonais a validar.",22.72,75.86],["sup-50",50,"Ásia","Ásia Meridional","Paquistão","Indus Metal Systems","Fabricante / fornecedor de sistema","SCIP 3D Panels","Islamabad","Office #1, 1st Floor, Mujahid Business Center, I-9/2, Islamabad, Paquistão","+92 301 854 0034; +92 300 055 0522","info@indusmetalsystems.com","https://indusmetalsystems.com/categories/scip-lightweight-structures","Sistemas construtivos leves em painéis estruturais SCIP (EPS + malha metálica)","Confirmar capacidade fabril própria e fornecimento fora do Paquistão.",33.66,73.06],["sup-51",51,"Ásia","Sudeste Asiático","Indonésia","PT Beton Elemenindo Putra (b-panel®)","Fabricante","b-panel® / b-deck® (EPS 3D)","Bandung, Java Ocidental","Bandung, Java Ocidental, Indonésia","+62 22 686 7077","info@b-panel.com","https://www.b-panel.com/; http://www.b-panel.com/contact-information/","Painéis estruturais EPS 3D (núcleo b-foam® + malha de aço U-50 de alta resistência) antissísmicos para paredes, pisos e coberturas","Confirmar endereço completo da planta em Bandung e logística de exportação.",-6.91,107.61],["sup-52",52,"Ásia","Sudeste Asiático","Malásia","Buildscape Sdn Bhd (b-panel® Malaysia)","Distribuidor / instalador","b-panel® EPS 3D","Kuala Lumpur","52-2, Jalan Awan Hijau, Taman Overseas Union Garden (OUG), 58200 Kuala Lumpur, Malásia","+60 3 7971 6117","info.malaysia@b-panel.com","https://www.b-panel.com/kl/","Fornecimento e execução do sistema estrutural b-panel® EPS 3D na Malásia","Operação de distribuição/execução vinculada ao sistema b-panel®; confirmar estoque local.",3.08,101.67],["sup-53",53,"Ásia","Sudeste Asiático","Filipinas","SRC Int'l Panel System, Inc. (SIPSI)","Fabricante","SRC Panel (SCIP)","North Caloocan City, Metro Manila","LBRDC (ex-Victoria Wave) Special Economic Zone, Brgy. 186, North Caloocan City, Metro Manila 1427, Filipinas","+63 2 939 5893; +63 2 983 8106","","https://srcpanel.com.ph/about-us/","Painéis estruturais de EPS (17–18 kg/m³) reforçados com malha metálica tridimensional para paredes e lajes","E-mail não confirmado; validar telefones atuais (prefixo 8 dígitos em Metro Manila).",14.76,121.04],["sup-54",54,"Ásia","Sudeste Asiático","Filipinas","M2 Panels (ENA Construction and Supplies Corp.)","Fornecedor / fabricante a validar","M2 Panel System (EPS + malha)","Manila, Metro Manila","676 T Paez Street, Gagalangin, Manila, Metro Manila, Filipinas","+63 917 846 5618","","https://www.m2panels.com/","Painel de parede M2 com núcleo EPS e malha de aço eletrossoldada para obras verticais e comerciais","Confirmar se possui linha fabril própria ou importação/distribuição; e-mail via site.",14.62,120.97],["sup-55",55,"Ásia","Ásia Oriental","China","Anping HY Steel Mesh (ReinforcedSteelMesh)","Fabricante / exportador","3D EPS Wire Mesh Panel (JGJ/T 269)","Anping County, Hengshui, Hebei","North of Beihoutuan Village, Anping County, Hengshui City, Hebei 053600, China","+86 153 7301 7666; +86 156 3211 7877","sales@hysteelmesh.com","https://www.reinforcedsteelmesh.com/reinforcing-welded-wire-mesh/concrete-elements-reinforced-with-light.html","Painéis 3D EPS com malha galvanizada 50×50 mm (ø≥2,2 mm) e conectores diagonais (≥117/m² portante), norma JGJ/T 269-2012","Confirmar MOQ, embalagem em contêiner e certificações para o mercado de destino.",38.23,115.52],["sup-56",56,"Ásia","Ásia Oriental","China","Hebei Hongsheng (HBHS)","Fabricante / exportador","EPS 3D Wall Panel / linhas 3D","Hebei","Província de Hebei, China","","","https://www.hbhscn.com/eps-3d-wall-panel_c10","Fornecimento de painéis 3D EPS com malha metálica e linhas completas de produção tipo EVG","Telefone, e-mail e endereço industrial exato a confirmar via site oficial.",38.04,114.51],["sup-57",57,"Ásia","Ásia Oriental","China","Xiamen Zhongjingtai Building Materials (ZJT)","Fabricante / exportador","3D EPS Galvanized Wire Mesh Panel","Xiamen, Fujian","Xiamen, Fujian, China","","","https://zjteps.en.made-in-china.com/product/fOctLulUgGMC/China-Construction-EPS-Wire-Mesh-3D-Panels.html","Painéis 3D EPS com malha de aço galvanizado 50×50 mm (arame ø2,0–3,0 mm) para paredes e coberturas","Confirmar contato direto fora de marketplace, ensaios estruturais e MOQ de exportação.",24.48,118.09],["sup-58",58,"África","África Oriental","Quênia","EPS 3D Panels® Kenya","Fabricante","EPS 3D Panels®","Kitengela / Nairóbi","Namanga Road, Kitengela, Quênia","+254 796 212 600; +254 745 414 812","sales@eps3dpanels.co.ke","https://www.eps3dpanels.co.ke/; https://www.eps3dpanels.co.ke/tech.html","Painéis EPS 3D certificados KEBS (EPS ≥15 kg/m³) com dupla malha eletrossoldada de alta resistência e conectores duplos (BS 8110)","Confirmar capacidade fabril e entregas regionais na África Oriental.",-1.47,36.96],["sup-59",59,"África","África Oriental","Quênia","Thermoteq Ltd","Fabricante","EPS 3D Wall & Floor Panels","Nairóbi / Athi-River","Bellevue, Mombasa Road, Nairóbi; filial Athi-River, Nairobi-Namanga Road, Quênia","+254 722 704 994; +254 114 024 714","","https://thermoteq.co.ke/service/eps-panels-eps-sandwich-panels-eps-3d-floor-panels-for-sale-in-kenya/","Fabricante de painéis EPS de parede, piso/laje 3D e malha metálica conforme normas NCA","E-mail não confirmado; validar especificações de conectores e disponibilidade.",-1.33,36.85],["sup-60",60,"África","África Oriental","Quênia","KOTO Housing Kenya Ltd","Fabricante / construtora EPS","Painéis EPS estruturais","Mlolongo / Nairóbi","Mlolongo / Nairóbi, Quênia","+254 78 980 8991","info@kotohousingkenya.co.ke","https://www.kotohousingkenya.co.ke/","Produção e construção habitacional em painéis EPS no Quênia","Confirmar venda avulsa de painéis 3D (além de obras turnkey) e contatos atuais.",-1.39,36.94],["sup-61",61,"África","África Ocidental","Nigéria","3D Panel Nigeria","Fabricante / fornecedor","3D Panel EPS","Ikeja, Lagos","42 Olowu Street, off Mobolaji Bank Anthony Way, Ikeja, Lagos, Nigéria","+234 814 000 0552","","https://3dpanelnigeria.com/contact/","Fornecimento/produção de painéis estruturais 3D EPS com malha metálica na Nigéria","Confirmar se possui fábrica própria ou importação, além de e-mail comercial.",6.6,3.35],["sup-62",62,"África","Norte da África","Tunísia","ACIA Housing (ACIA Group / ACIA-SUD)","Fabricante","ACIA Panel (3D EPS)","Sfax","Sfax, Tunísia","+216 74 831 720","export@acia-sud.com","https://www.aciahousing.com/en/; https://www.aciahousing.com/en/profile/","Painéis 3D em EPS entre duas malhas eletrossoldadas ligadas por 33 conectores/m² para revestimento com concreto projetado","Confirmar endereço industrial completo em Sfax e condições de exportação.",34.74,10.76],["sup-63",63,"África","África Austral","África do Sul","Strata South Africa","Fornecedor / escritório regional","Strata EVG-3D / SCIP Spray Panels","Boksburg, Gauteng","Saligna Business Park, Unit 15, 3 Saligna Street, Boksburg, Gauteng, África do Sul","","info@strataworldwide.com","https://www.strataworldwide.com/contact; https://www.strataworldwide.com/mining/strata-geotech-mining/spray-panels-mining","Sede sul-africana da Strata Worldwide; fornece painéis estruturais EVG-3D / SCIP para construção e mineração","Telefone direto da unidade de Boksburg não listado no snippet; confirmar estoque local.",-26.21,28.26],["sup-64",64,"África","África Austral","África do Sul","EVG 3D Africa (Pty) Ltd","Fabricante histórico / situação atual a validar","EVG 3D Panel Construction System","África do Sul (sede a confirmar)","Não confirmado","+27 51 446 4720","","https://agrement.co.za/inactive-certificates/; https://www.gov.za/sites/default/files/gcis_document/201902/42240gon186.pdf","Detentora do Certificado Agrément South Africa 2017/554 para sistema construtivo EVG 3D (EPS 100 mm + dupla malha e diagonais)","Certificado Agrément 2017/554 listado como inativo; tratar como lead histórico a validar.",-29.12,26.21],["sup-65",65,"Oceania","Oceania","Austrália","EcoTech Innovations (TKM 3D SCIP™)","Fabricante / detentor de tecnologia","TKM 3D SCIP™","Austrália (sede fabril a confirmar)","Austrália (endereço industrial a confirmar)","","info@ecotechinnovations.com.au","https://ecotechinnovations.com.au/technology/; https://ecotechinnovations.com.au/contact/","Painéis estruturais TKM 3D SCIP™ com núcleo EPS 50–100 mm, malha galvanizada eletrossoldada, treliças internas e shotcrete (ciclone-rated)","Em fase de escalonamento de manufatura automatizada na Austrália; confirmar prazo comercial e telefone.",-27.47,153.03],["sup-66",66,"Oceania","Oceania","Austrália","Strata Australia","Fornecedor / escritório regional","Strata EVG-3D / SCIP Spray Panels","Newcastle, NSW (filiais Perth e Mackay)","Unit 3, 52 Riverside Drive, Newcastle, NSW; Level 7, 191 St Georges Terrace, Perth, WA; 65 Crichtons Road, Mackay, QLD, Austrália","","info@strataworldwide.com","https://www.strataworldwide.com/contact; https://www.strataworldwide.com/mining/strata-geotech-mining/spray-panels-mining","Operação australiana da Strata Worldwide com portfólio de painéis estruturais EVG-3D / SCIP Spray Panels","Confirmar telefone local da unidade de Newcastle e disponibilidade dos painéis EVG-3D na Austrália.",-32.93,151.78],["sup-67",67,"América do Sul","América do Sul","Brasil","Kingspan Isoeste (Monolit®)","Fabricante","Painel Monolit® Estrutural e Fechamento (EPS ondulado + telas eletrossoldadas)","Anápolis, GO (unidades PE, MG, SP, MT e UY)","Qd. 08, Módulo 14/16, Bairro DAIA, Anápolis, GO, CEP 75132-105 (fábricas também em Vitória de Santo Antão/PE, Cambuí/MG, Leme/SP e Cuiabá/MT)","+55 62 4015-1122; +55 81 3114-1122; +55 0800 747-1111","","https://www.lojakingspan.com/br/nossas-fabricas; https://www.aecweb.com.br/produto/painel-monolit-de-fechamento/138415","Site oficial Loja Kingspan Isoeste e ficha técnica AECweb confirmam fabricação do Painel Monolit® Estrutural e de Fechamento em EPS com telas de aço galvanizado eletrossoldado.","Maior rede fabril de painéis construtivos isotérmicos e Monolit® no Brasil (5 fábricas nacionais + 1 no Uruguai). Contato comercial também via loja/formulário oficial.",-16.39,-48.95],["sup-68",68,"América do Sul","América do Sul","Brasil","Grupo Isorecort — Monopainel®","Fabricante","Monopainel® (painéis estruturais, de fechamento e componentes especiais em EPS)","Extrema, MG","Rodovia Fernão Dias, km 947,4, Bairro dos Pires, Extrema, MG, CEP 37640-903","+55 11 4780-3232","contato@isorecort.com.br","https://monopainel.com.br/; https://www.isorecort.com.br/; https://www.isorecort.com.br/fale-conosco/","Site oficial apresenta linha própria Monopainel® e operação industrial do Grupo Isorecort em Extrema/MG (ensaiado NBR 15575).","PRIORIDADE 1 — Fabricante do painel confirmado; produção interna da tela eletrossoldada a confirmar em visita/auditoria.",-22.85,-46.32],["sup-69",69,"América do Sul","América do Sul","Brasil","Grupo Isofort — MonoTech®","Fabricante","MonoTech® (Sistema Construtivo em EPS com malha de aço)","Ibirité, MG (unidades em MG, ES e BA)","Unidade principal: Rodovia Renato Brandão Azeredo, 1000, Piratininga (Parque Durval de Barros), Ibirité, MG, CEP 32423-535 (outras unidades: Governador Valadares/MG, Santana do Paraíso/MG, Janaúba/MG, Montes Claros/MG, Varginha/MG, Linhares/ES e Vitória da Conquista/BA)","+55 31 3343-9000; +55 31 3830-9200; +55 38 3229-1650; +55 27 3372-0718","","https://isofort.com.br/; https://www.isofort.com.br/produto/monotech/; https://www.isofort.com.br/fale-conosco/","Empresa industrial de EPS com sistema monolítico MonoTech® e 8 unidades distribuídas em MG, ES e BA.","PRIORIDADE 2 — Confirmar quais unidades fabricam o painel completo, se fabricam a tela eletrossoldada e quais apenas distribuem.",-19.99,-44.06],["sup-70",70,"América do Sul","América do Sul","Brasil","Paredes Betel (Paredes Betel Brasília Ltda.)","Fabricante","Painel Monolítico de EPS com tela de aço galvanizado soldada (MonoFácil / SIC)","Brasília, DF","Quadra SDMC, Quadra 2, Lote 57, Brasília, DF, Brasil (CNPJ 43.858.259/0001-80)","+55 11 91140-4664; +55 61 3373-7305","contato@paredesbetel.com.br","https://paredesbetel.com.br/; https://paredesbetel.com.br/contatos/; https://paredesbetel.com.br/por-dentro-da-fabrica-como-e-feito-o-painel-monolitico-mais-tecnologico-do-brasil/","Forte evidência pública de fabricação do painel e da tela soldada: publicação institucional e vídeo de visita à linha mostram EPS modelado e tela de aço galvanizado soldada formando malha tridimensional.","PRIORIDADE 1 — Confirmar endereço operacional exato da planta, nível de automação e canal de WhatsApp vigente para Brasília.",-15.82,-48.11],["sup-71",71,"América do Sul","América do Sul","Brasil","Isoportal","Fabricante","Painel Monolítico em EPS","São Paulo, SP","Rua Manoel Barreiro, 345, Jardim São Luís, São Paulo, SP, Brasil","+55 11 2228-5744; +55 11 2626-3359","adm@isoportal.com.br","https://isoportal.com.br/","Site oficial Isoportal confirma produção e fornecimento de painéis monolíticos em EPS em São Paulo.","Fornece painéis monolíticos, lajotas e placas técnicas em EPS; confirmar fabricação interna da tela.",-23.67,-46.74],["sup-72",72,"América do Sul","América do Sul","Brasil","EME Indústria de EPS (EMEPAINEL)","Fabricante","EMEPAINEL (Painel Monolítico de EPS para construção civil)","Itapecerica da Serra / São Paulo, SP","Planta industrial declarada (~25.000 m²): Itapecerica da Serra, SP; Endereço cadastral/escritório: Rua Luís Correia de Melo, 92, Santo Amaro, São Paulo, SP","+55 11 3463-7445","","https://emeindustria.ind.br/; https://emeindustria.ind.br/produtos/painel-monolitico/; https://www.aecweb.com.br/produto/painel-monolitico-de-eps-emepainel/59331","Fabricante tradicional de EPS (+25 anos) com oferta institucional de Painel Monolítico de EPS (EMEPAINEL).","PRIORIDADE 2 — Fabricação interna de tela eletrossoldada 3D não confirmada; exigir vídeo de fábrica e ficha técnica do painel.",-23.72,-46.85],["sup-73",73,"América do Sul","América do Sul","Brasil","Isomix Fábrica de EPS","Fabricante","Painel Monolítico em EPS","São João de Meriti / Duque de Caxias, RJ","Rua Sebastião Carvalho Bastos, Quadra 8, Vila Tiradentes, São João de Meriti, RJ, CEP 25545-281","+55 21 2756-1830","","https://isomix.com.br/painel-monolitico/","Site oficial Isomix confirma fabricação de Painel Monolítico em EPS no Rio de Janeiro com atendimento no Sudeste.","Fábrica no RJ com atendimento comercial por telefone e WhatsApp no site; confirmar produção da tela.",-22.8,-43.37],["sup-74",74,"América do Sul","América do Sul","Brasil","Mundi EPS — Indústria e Comércio de Plásticos","Fabricante / a validar","Mundi Painel (EPS para construção civil / parede monolítica)","Brodowski / Ribeirão Preto, SP","Cidade industrial: Brodowski, SP (Av. Papa João XXIII, 2600, Vila Luiza); Escritório comercial: Av. Presidente Vargas, 2121, sala 104, Ed. Time Square, Ribeirão Preto, SP, CEP 14020-525","+55 16 99172-1146; +55 16 3664-7701","","https://www.mundieps.com.br/; https://www.mundieps.com.br/parede-de-isopor-painel-monolitico; https://www.mundieps.com.br/fale-conosco-mundi-fabrica-de-isopor","Fabricante de EPS com página comercial apresentando parede/painel monolítico em EPS.","PRIORIDADE 2 — Fabricação própria do painel completo e da tela eletrossoldada NÃO comprovada; manter como candidato até validação industrial.",-20.99,-47.66],["sup-75",75,"América do Sul","América do Sul","Brasil","Styroville Soluções em EPS","Fabricante","Painel Monolítico em EPS (autoextinguível)","Joinville / Barra Velha / São José, SC","Unidade Joinville: Rua Bento Torquato da Rocha, 594, Vila Nova, Joinville, SC, CEP 89237-100; Matriz: Rua Nila Maria da Silva, 253, Medeiros, Barra Velha, SC","+55 47 3426-0623; +55 47 3456-1244; +55 48 3346-8711","atendimento@styroville.com.br","https://styroville.com.br/produto/painel-monolitico-em-epspainel-monolitico-em-eps/","Site oficial Styroville confirma fabricação de Painel Monolítico em EPS autoextinguível em Santa Catarina (3 unidades).","Forte presença na Região Sul do Brasil.",-26.3,-48.88],["sup-76",76,"América do Sul","América do Sul","Brasil","Unitelhas — Telhas e Paredes Isotérmicas","Fabricante","Painel Monolítico em EPS","Goiânia, GO","Rua das Magnólias, Qd. 97, Lt. 20/21, Parque Oeste Industrial, Goiânia, GO, Brasil","+55 62 3926-6999","","https://www.unitelhas.com/nossos-produtos/painel-monol%C3%ADtico-em-eps","Site oficial Unitelhas lista Painel Monolítico em EPS em sua linha de fabricação própria em Goiânia/GO.","Atendimento nacional a partir de Goiânia/GO; orçamento via telefone e WhatsApp no site.",-16.71,-49.33],["sup-77",77,"América do Sul","América do Sul","Brasil","Monolite Brasil","Fornecedor / integrador","Sistema Emmedue / Painel Monolítico em EPS","Jundiaí, SP","Jundiaí, SP, Brasil","","","https://monolitebrasil.com.br/","Site oficial Monolite Brasil confirma operação ativa em Jundiaí/SP como construtora e centro de formação credenciado pela Emmedue Advanced Building System.","Atuação focada em obras chave na mão e capacitação técnica em painel monolítico EPS; contato via WhatsApp/formulário no site.",-23.19,-46.89],["sup-78",78,"Ásia","Oriente Médio","Emirados Árabes Unidos","Xpanel Building Technologies (HQ / Factory)","Fabricante","Xpanel SCIP / X8 Robotic Production Line","Dubai (Dubai Industrial City)","XPANEL BUILDING SOLUTIONS INSULATION METAL PANELS MANUFACTURING L.L.C., Dubai Industrial City (V36C+JVR), Dubai, Emirados Árabes Unidos","","weare@xpaneltechnologies.com; uae@xpaneltechnologies.com; ksa@xpaneltechnologies.com; usa@xpaneltechnologies.com","https://xpaneltechnologies.com/; https://xpaneltechnologies.com/the-factory/","Site oficial Xpanel confirma fábrica robotizada linha X8 em Dubai Industrial City produzindo painéis SCIP (aço + núcleo EPS), com operações nos EAU, Arábia Saudita, EUA e Espanha.","Fabricante global de painéis SCIP e linhas robotizadas X8. Contatos regionais via e-mails oficiais.",24.85,55.07],["sup-79",79,"Europa","Europa Ocidental","Espanha","Xpanel Building Technologies Europe S.L.","Fabricante","Xpanel SCIP (Painel Estrutural EPS + Malha de Aço)","Camarles, Tarragona","Passeig Venta Nova, 9, Camarles, Tarragona, Espanha","+34 683 40 44 74","spain@xpaneltechnologies.com","https://xpaneltechnologies.com/connect-with-x/","Unidade europeia oficial da Xpanel Building Technologies confirmada na Espanha com endereço fabril/comercial em Camarles.","Base europeia do sistema Xpanel SCIP.",40.77,0.67],["sup-80",80,"Europa","Europa Ocidental","Espanha","Eco Global Homes (Sistema XPANEL)","Fornecedor / integrador","Sistema de painel estrutural XPANEL EPS","Lebrija, Sevilha","P.I. El Castillo, nave 10, Cuesta Lebrija-Trebujena, 41740 Lebrija, Sevilha, Espanha","+34 856 04 49 54; +34 658 38 30 38","global@ecoglobalhomes.com","https://ecoglobalhomes.com/portfolio-item/ampliacion-de-vivienda-con-el-sistema-de-panel-estructural-xpanel/","Site oficial Eco Global Homes documenta obras e fornecimento com o sistema de painel estrutural XPANEL na Andaluzia.","Integrador/construtora especializada em habitações com painel estrutural XPANEL.",36.92,-6.08],["sup-81",81,"Europa","Europa Ocidental","Espanha","Baupanel® System","Fabricante","Baupanel® System (Painel estrutural EPS com malha de aço eletrossoldada)","Alcalá de Guadaíra (Sevilha) / Torremolinos (Málaga)","Fábrica: Polígono Industrial Fridex, Calle Seis, nº 2, 41500 Alcalá de Guadaíra, Sevilha; Escritório: Calle Decano Antonio Zedano 5b, 29620 Torremolinos, Málaga, Espanha","+34 951 701 414","info@baupanel.com","https://baupanel.com/en/; https://baupanel.com/en/contact/","Site oficial Baupanel® System confirma fábrica e centro de engenharia na Espanha para painéis estruturais SCIP/EPS sismorresistentes e termoacústicos.","Um dos principais fabricantes espanhóis de painéis monolíticos estruturais de EPS, com delegação também em Portugal.",37.34,-5.84],["sup-82",82,"Europa","Europa Ocidental","Portugal","Baupanel® Portugal","Fornecedor / escritório regional","Baupanel® System (Painel estrutural EPS)","Torres Vedras","Rua Luís Vaz de Camões 2, 2560-685 Torres Vedras, Portugal","+351 919 137 871","portugal@baupanel.com","https://baupanel.com/en/contact/","Página oficial de contato da Baupanel® confirma delegação comercial e técnica em Torres Vedras, Portugal.","Atende mercado português com o sistema estrutural Baupanel®.",39.09,-9.26],["sup-83",83,"América do Sul","América do Sul","Argentina","Cassaforma S.A.","Fabricante","Sistema Cassaforma (painel estrutural EPS com dupla malha de aço e conectores eletrossoldados)","Pilar / Buenos Aires","Planta: Av. Dardo Rocha 4865, Pilar, Buenos Aires; Escritório: Viamonte 1328, 8° piso, CABA, Buenos Aires, Argentina","+54 11 4372-3730; +54 9 11 5422-8299","info@cassaforma.com","https://cassaforma.com/","Site oficial Cassaforma S.A. confirma fabricação na Argentina desde 1997 com duas plantas próprias de painéis estruturais EPS + malha eletrossoldada.","Um dos maiores fabricantes de painéis monolíticos estruturais da América do Sul.",-34.46,-58.91],["sup-84",84,"América do Sul","América do Sul","Paraguai","ISOPANEL S.A.","Fabricante","Painéis térmicos e construtivos EPS / Aislapanel (ISO 9001:2015)","Capiatá","Sta. Cruz Adorno N° 332 c/ Ruta 2 Km. 18,5, Capiatá, Paraguai","+595 983 108696; +595 985 167941","comercial@isopanel.com.py","https://www.isopanel.com.py/","Site oficial Isopanel S.A. confirma fábrica certificada ISO 9001:2015 em Capiatá (Paraguai) com expansão industrial de EPS.","Principal referência em painéis construtivos EPS no Paraguai; validar disponibilidade de linha monolítica estrutural vs. painel sanduíche conforme projeto.",-25.35,-57.45],["sup-85",85,"América do Norte","América do Norte – México","México","FANOSA® (Grupo Lamosa — Construpanel®)","Fabricante","Construpanel® (placas de EPS autoextinguível com malha de aço em ambas faces e conectores soldados)","Mexicali, B.C. / Ciudad Juárez, Chih.","Lote 7 y 8 Fracción Sur entre Carreteras a Tijuana y Ahumadita, Colonia Zaragoza, Mexicali, B.C.; Calle Ramón Rayón 800, Zaragoza, Ciudad Juárez, Chih., México","+52 686 904 5160; +52 656 682 0400","","https://www.fanosa.com/productos/","Catálogo oficial FANOSA® (Grupo Lamosa) confirma fabricação de Construpanel® (painel EPS estrutural com malha de aço soldada em ambas as faces).","Grande fabricante mexicano de sistemas em EPS (pertencente ao Grupo Lamosa) com rede nacional de plantas e distribuidores.",32.62,-115.49],["sup-86",86,"Ásia","Oriente Médio","Arábia Saudita","PLASTBAU Arabia","Fabricante","Sistema Plastbau® EPS (paredes e lajes estruturais de EPS)","Dammam","Area 2, Street 39, Dammam, Arábia Saudita","+966 55 597 1366","","https://plastbauarabia.com/","Site oficial PLASTBAU Arabia confirma fabricação em Dammam desde 2005 de sistemas construtivos e painéis estruturais em EPS.","Fabricante tradicional na Arábia Saudita; contato comercial via telefone e formulário no site.",26.42,50.09],["sup-87",87,"Ásia","Ásia Meridional","Índia","MAAD Constructions Pvt. Ltd. (Concrewall India)","Fabricante","Concrewall EPS 3D Panels (painéis simples e duplos)","Pune / Mumbai, Maharashtra","Fábrica: GAT No. 2, Prakash Complex, Sanaswadi, Nagar Road, Pune 412208; Escritório: 603 Western Edge 1, Borivali (E), Mumbai 400066, Índia","+91 22 2854 4241; +91 97696 93388; +91 91676 20737","info@concrewall.in","https://www.concrewall.in/","Catálogo oficial Concrewall India (MAAD Constructions Pvt. Ltd.) confirma fábrica em Sanaswadi, Pune produzindo painéis 3D EPS simples e duplos.","Operação industrial desde 2011 em Maharashtra com ensaios térmicos, acústicos e de carga.",18.65,74.12],["sup-88",88,"Ásia","Ásia Meridional","Índia","Nirmaan Bharat Panels","Fabricante","3D EPS Structural Panels","Indore, Madhya Pradesh","Planta Unit 1: 186/1/3, Nemawar Road, Hansakhedi, Indore (M.P.) 452016; Escritório: 209-210 BM Tower, Sapna Sangeeta Road, Indore 452001, Índia","+91 99935 70175; +91 99935 90572","info@nbpanels.com","https://nirmaanbharatpanels.com/building-solutions.html","Site oficial Nirmaan Bharat Panels confirma planta industrial própria em Indore (M.P.) para fabricação de painéis estruturais em EPS.","Fábrica ativa no centro da Índia.",22.7,75.93],["sup-89",89,"Ásia","Ásia Meridional","Índia","RAPIDCON Construction Systems","Fabricante","RAPIDCON 3D EPS Panels (sistema monolítico de concreto armado)","Vasai East, Mumbai, Maharashtra","A6, Sagar Estate, Behind Salva Dhaba, NH-8 Pelhar, Vasai East, Mumbai, Maharashtra, Índia","+91 77097 70080","","https://www.rapidcon.in/","Site oficial RAPIDCON confirma fabricação de painéis 3D EPS estruturais para construção monolítica em concreto armado na Índia.","Fábrica na região metropolitana de Mumbai.",19.43,72.88],["sup-90",90,"Ásia","Sudeste Asiático","Filipinas","Eastern Wire Manufacturing, Inc.","Fabricante","EVG-3D Panels (fabricante exclusivo EVG-3D nas Filipinas)","Valenzuela / San Juan, Metro Manila","Fábrica: ITC Comp. Road, Bo. Bagbaguin, Valenzuela City, Metro Manila; Escritório: 116 Hoover Street, San Juan City, Metro Manila, Filipinas","+63 2 8705-1540; +63 939 904 7049; +63 917 633 2904","sales@easternwire.ph","https://www.easternwire.ph/products/evg-3d-panel","Site oficial Eastern Wire Manufacturing confirma fabricação local licenciada de painéis EVG-3D nas Filipinas.","Licenciada oficial da tecnologia austríaca EVG-3D em Metro Manila.",14.7,120.99],["sup-91",91,"América do Sul","América do Sul","Brasil","ISOALFA","Fabricante","Painéis monolíticos fabricados com telas de aço e placas de EPS (estruturais ou vedação)","Rio de Janeiro, RJ","Avenida Brasil, 32.467, Bangu, Rio de Janeiro, RJ, Brasil (confirmar se endereço fabril atual)","+55 21 3332-1535; +55 21 3159-7800; +55 21 3159-7793; +55 21 2401-7423; +55 21 2401-8395; +55 21 96491-3928","vendas@isoalfa.com.br","https://isoalfa.com.br/; https://isoalfa.com.br/contato/","Site oficial afirma expressamente que os painéis monolíticos de EPS com telas de aço são fabricados pela própria empresa.","PRIORIDADE 1 — Fabricante de painéis confirmado; processo de eletrossoldagem e automação interna a confirmar em contato/visita.",-22.87,-43.47],["sup-92",92,"América do Sul","América do Sul","Brasil","EPS Brasil Painéis","Fornecedor / rede de franquias","Sistema construtivo com painéis em EPS (rede de unidades e franquias)","Jaboatão dos Guararapes, PE (rede nacional)","Indicação cadastral de filial em Jaboatão dos Guararapes, PE (CNPJ 29.583.878/0002-60); endereço fabril central a confirmar","+55 11 4003-5332","contato@epsbrasil.ind.br","https://epsbrasil.ind.br/; https://epsbrasil.ind.br/sobre-franquias/","Site oficial apresenta sistema construtivo em EPS com unidades/franquias em várias regiões, laudos e manual construtivo.","PRIORIDADE 2 — Não assumir que cada franquia fabrica; identificar a fábrica central e confirmar processo de soldagem da tela.",-8.11,-35.01],["sup-93",93,"América do Sul","América do Sul","Brasil","Schnell Brasil / Schnell Group","Detentor de tecnologia / fabricante de linhas","Máquinas automáticas para tela eletrossoldada (ML-1250-BC) e montagem de painéis EPS (AP-120-CA-E)","Brasil (atuação nacional)","Operação comercial/técnica no Brasil (grupo italiano Schnell S.p.A.)","","","https://www.schnellbrasil.com.br/; https://www.schnellbrasil.com.br/pt/Productos/AP-120-CA-E-Maquina-automatica-para-assemblagem-de-paineis-sanduiche-em-poliestireno-e-tela/; https://www.schnellbrasil.com.br/pt/Productos/ML-1250-BC-Maquina-para-a-producao-de-tela-eletrosoldada/","Fornecedor de máquinas industriais para produção de telas eletrossoldadas e montagem automatizada de painéis sanduíche/SCIP em EPS.","FORNECEDOR DE MÁQUINAS — NÃO é fabricante de painéis para venda como produto final.",-23.55,-46.63]];
const INITIAL_SUPPLIERS=_SUP_A.concat(_SUP_B).map(r=>{const o={status:"pendente",favorito:false,arquivado:false,notas:""};_K.forEach((k,i)=>o[k]=r[i]);return o});


const STORAGE_KEY="scip_suppliers_v4",OLD_STORAGE_KEYS=["scip_suppliers_v3","scip_suppliers_v2","scip_suppliers_v1"],VIEW_KEY="scip_view_mode_v2",PREFS_KEY="scip_prefs_v1";
const DEFAULT_PREFS={mode:"auto",color:"#2563eb",fontSize:16,density:"comfortable"};
const STATUS_LABELS={pendente:"Pendente",contato:"Em contato",validado:"Validado",descartado:"Descartado"};
const STATUS_CYCLE=["pendente","contato","validado","descartado"];
const SORT_LABELS={default:"Ordem original",empresa:"Empresa",pais:"País",continente:"Continente",produto:"Produto / Sistema",classificacao:"Classificação",status:"Status",favorito:"Favoritos"};
const collator=new Intl.Collator("pt-BR",{numeric:true,sensitivity:"base"});
const $=id=>document.getElementById(id);

const INITIAL_BY_ID=new Map(INITIAL_SUPPLIERS.map(x=>[x.id,x]));
function inferContinent(s){
if(s.continente)return s.continente;
const r=String(s.regiao||"");
if(r.includes("América do Sul"))return"América do Sul";
if(r.includes("América Central")||r.includes("Caribe"))return"América Central e Caribe";
if(r.includes("América do Norte"))return"América do Norte";
if(r.includes("Europa"))return"Europa";
if(r.includes("Ásia")||r.includes("Oriente Médio"))return"Ásia";
if(r.includes("África"))return"África";
if(r.includes("Oceania"))return"Oceania";
return"América do Sul";
}
function enrichCoords(x){
if(typeof x.lat==="number"&&typeof x.lng==="number")return x;
const base=INITIAL_BY_ID.get(x.id);
if(base)return{...x,lat:base.lat,lng:base.lng};
const cm=COUNTRY_META[x.pais];
return cm?{...x,lat:cm.lat,lng:cm.lng}:x;
}
function loadSuppliers(){
try{
const r=localStorage.getItem(STORAGE_KEY);
if(r){
const p=JSON.parse(r);
if(Array.isArray(p)&&p.length)return p.map((x,i)=>enrichCoords({order:x.order??i+1,arquivado:false,continente:inferContinent(x),...x}));
}
let old=null;
for(const k of OLD_STORAGE_KEYS){const v=localStorage.getItem(k);if(v){old=v;break;}}
const merged=structuredClone(INITIAL_SUPPLIERS);
if(old){
const prev=JSON.parse(old);
if(Array.isArray(prev)){
const byId=new Map(prev.map(x=>[x.id,x]));
for(const item of merged){
const saved=byId.get(item.id);
if(saved){item.status=saved.status||item.status;item.favorito=!!saved.favorito;item.arquivado=!!saved.arquivado;item.notas=saved.notas||""}
}
const knownIds=new Set(merged.map(x=>x.id));
const custom=prev.filter(x=>!knownIds.has(x.id)).map(x=>enrichCoords({arquivado:false,continente:inferContinent(x),...x}));
if(custom.length)merged.unshift(...custom);
}
}
localStorage.setItem(STORAGE_KEY,JSON.stringify(merged));
return merged;
}catch(_){}
return structuredClone(INITIAL_SUPPLIERS);
}
const saveSuppliers=()=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state.suppliers))}catch(_){}};
function loadView(){
if(location.hash==="#mapa")return"map";
try{const m=localStorage.getItem(VIEW_KEY);if(m==="list"||m==="card"||m==="map")return m}catch(_){}
return"list";
}
const MAP_STYLE_KEY="scip_map_style_v2";
function loadMapStyle(){
try{const m=localStorage.getItem(MAP_STYLE_KEY);if(m==="vector"||m==="globe3d"||m==="streets"||m==="satellite")return m}catch(_){}
return"vector";
}
const loadPrefs=()=>{try{const r=localStorage.getItem(PREFS_KEY);if(r)return{...DEFAULT_PREFS,...JSON.parse(r)}}catch(_){}return{...DEFAULT_PREFS}};
const savePrefs=()=>{try{localStorage.setItem(PREFS_KEY,JSON.stringify(prefs))}catch(_){}};
const prefs=loadPrefs();
const state={suppliers:loadSuppliers(),view:loadView(),mapStyle:loadMapStyle(),scope:"active",search:"",continente:"",pais:"",classGroup:"",status:"",favoritesOnly:false,sortBy:"default",sortDir:"ascending",activeDetailId:null,pendingDeleteId:null,selectedMapId:null};

const els={
drawer:$("sidebar-drawer"),drawerScroller:document.querySelector("#sidebar-drawer .Drawer-scroller"),drawerSheet:document.querySelector("#sidebar-drawer .Drawer-sheet"),drawerOpen:$("drawer-open"),drawerClose:$("drawer-close"),main:$("main-workspace"),
btnScopeActive:$("btn-scope-active"),btnScopeArchived:$("btn-scope-archived"),countActive:$("count-active"),countArchived:$("count-archived"),
sidebarContinents:$("sidebar-continents"),sidebarStatuses:$("sidebar-statuses"),filterCountry:$("filter-country"),filterClass:$("filter-class"),filterFavorites:$("filter-favorites"),
btnClearFilters:$("btn-clear-filters"),btnEmptyReset:$("btn-empty-reset"),btnExport:$("btn-export"),btnResetData:$("btn-reset-data"),mobileFilterBadge:$("mobile-filter-badge"),
searchInput:$("search-input"),sortSelect:$("sort-select"),btnSortDir:$("btn-sort-dir"),sortDirIcon:$("sort-dir-icon"),sortSummaryText:$("sort-summary-text"),sortLiveStatus:$("sort-live-status"),
btnViewCard:$("btn-view-card"),btnViewList:$("btn-view-list"),btnViewMap:$("btn-view-map"),btnSettings:$("btn-settings"),btnAdd:$("btn-add"),
activeHeading:$("active-heading"),activeChips:$("active-chips"),headerCount:$("header-count"),
statShowing:$("stat-showing"),statCountries:$("stat-countries"),statMakers:$("stat-makers"),statValidated:$("stat-validated"),
emptyState:$("empty-state"),emptyTitle:$("empty-title"),emptyDesc:$("empty-desc"),viewCards:$("view-cards"),viewList:$("view-list"),viewMap:$("view-map"),table:$("suppliers-table"),tbody:$("table-tbody"),
mapStage:$("map-stage"),mapGlobeMount:$("globe3d-mount"),mapGlCanvas:$("maplibre-canvas"),mapStyleBar:$("map-style-bar"),mapSvg:$("world-map-svg"),mapViewport:$("map-viewport"),mapSphere:$("map-sphere"),mapGraticule:$("map-graticule"),mapCountries:$("map-countries"),mapMarkers:$("map-markers"),mapLoading:$("map-loading"),mapTooltip:$("map-tooltip"),mapPreviewCard:$("map-preview-card"),mapContinentBar:$("map-continent-bar"),mapZoomIn:$("map-zoom-in"),mapZoomOut:$("map-zoom-out"),mapZoomReset:$("map-zoom-reset"),mapZoomLabel:$("map-zoom-label"),
settingsDialog:$("settings-dialog"),colorSwatches:$("color-swatches"),settingsColorHex:$("settings-color-hex"),settingsCustomColor:$("settings-custom-color"),settingsFontRange:$("settings-font-range"),settingsFontValue:$("settings-font-value"),btnResetPrefs:$("btn-reset-prefs"),
detailDialog:$("detail-dialog"),detailEyebrow:$("detail-eyebrow"),detailTitle:$("detail-title"),detailBody:$("detail-body"),detailFavBtn:$("detail-fav-btn"),detailArchiveBtn:$("detail-archive-btn"),detailDeleteBtn:$("detail-delete-btn"),detailEditBtn:$("detail-edit-btn"),
formDialog:$("form-dialog"),formTitle:$("form-title"),supplierForm:$("supplier-form"),fContinente:$("f-continente"),fPais:$("f-pais"),fDdiHint:$("f-ddi-hint"),fDeleteBtn:$("f-delete-btn"),fCancelBtn:$("f-cancel-btn"),
confirmDeleteDialog:$("confirm-delete-dialog"),deleteDialogDesc:$("delete-dialog-desc"),toast:$("toast"),toastMsg:$("toast-msg"),toastUndo:$("toast-undo")
};

const esc=s=>String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const splitSemi=s=>String(s||"").split(";").map(x=>x.trim()).filter(Boolean);
const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const getMeta=p=>COUNTRY_META[p]||{iso:String(p||"??").slice(0,2).toUpperCase(),ddi:"",icon:""};
const renderFlag=p=>{const m=getMeta(p);if(!m.icon)return`<span class="flag-wrap" aria-hidden="true"><span class="flag-fallback">${esc(m.iso)}</span></span>`;return`<span class="flag-wrap" aria-hidden="true"><img src="${esc(m.icon)}" alt="" width="20" height="20" loading="lazy" class="${m.zoom?"flag-zoom":""}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'flag-fallback',textContent:'${esc(m.iso)}'}))"/></span>`};
const cleanTel=p=>{const n=String(p||"").replace(/ramal.*$/i,"").trim();return(n.startsWith("+")?"+":"")+n.replace(/\D/g,"")};
const waUrl=p=>{const n=String(p||"").replace(/ramal.*$/i,"").trim();if(!n.startsWith("+"))return null;const d=n.replace(/\D/g,"");return d.length>=10?`https://wa.me/${d}`:null};
const ddiOf=p=>{const m=String(p||"").trim().match(/^(\+\d{1,3})/);return m?m[1]:""};
const matchClass=(c,g)=>{if(!g)return true;const n=norm(c);if(g==="fabricante")return n.includes("fabricante")&&!n.includes("validar")&&!n.includes("historico");if(g==="fornecedor")return n.includes("fornecedor")||n.includes("integrador")||n.includes("sistema")||n.includes("detentor")||n.includes("escritorio");if(g==="distribuidor")return n.includes("distribuidor")||n.includes("instalador");if(g==="validar")return n.includes("validar")||n.includes("historico");return true};
const pinColor=c=>{if(matchClass(c,"validar"))return"var(--muted-foreground)";if(matchClass(c,"distribuidor"))return"var(--warning)";if(matchClass(c,"fabricante"))return"var(--primary)";return"var(--chart-2)"};
const starSvg=f=>f?`<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
const archiveSvg=a=>a?`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>`:`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`;
const trashSvg=()=>`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`;
const extSvg=()=>`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

const sysLightMq=window.matchMedia("(prefers-color-scheme: light)");
function applyPrefs(){
const root=document.documentElement;
const effectiveTheme=prefs.mode==="auto"?(sysLightMq.matches?"light":"dark"):prefs.mode;
root.dataset.theme=effectiveTheme;
root.dataset.density=prefs.density||"comfortable";
const sz=Math.max(13,Math.min(22,Number(prefs.fontSize)||16));
root.style.fontSize=`${sz}px`;
const preset=COLOR_PRESETS.find(c=>c.hex.toLowerCase()===String(prefs.color).toLowerCase());
const activeHex=effectiveTheme==="dark"&&preset?preset.dark:prefs.color;
const accentHex=preset?preset.accent:prefs.color;
root.style.setProperty("--primary",activeHex);
root.style.setProperty("--accent",accentHex);
root.style.setProperty("--link",effectiveTheme==="dark"?`color-mix(in srgb, ${activeHex} 78%, white)`:activeHex);
for(const b of document.querySelectorAll("[data-theme-mode]"))b.setAttribute("aria-pressed",String(b.dataset.themeMode===prefs.mode));
for(const b of document.querySelectorAll("[data-density-opt]"))b.setAttribute("aria-pressed",String(b.dataset.densityOpt===prefs.density));
els.settingsFontRange.value=String(sz);
els.settingsFontValue.textContent=`${sz}px`;
els.settingsColorHex.textContent=prefs.color;
els.settingsCustomColor.value=prefs.color;
for(const b of els.colorSwatches.querySelectorAll(".swatch-btn"))b.setAttribute("aria-pressed",String(b.dataset.color.toLowerCase()===prefs.color.toLowerCase()));
if(typeof syncGlTheme==="function")syncGlTheme();
}
function initSettingsUi(){
els.colorSwatches.innerHTML=COLOR_PRESETS.map(c=>`<button type="button" class="swatch-btn" data-color="${c.hex}" title="${c.name}" aria-label="${c.name}" style="background:${c.hex}"></button>`).join("");
els.colorSwatches.addEventListener("click",e=>{const b=e.target.closest("[data-color]");if(!b)return;prefs.color=b.dataset.color;savePrefs();applyPrefs()});
els.settingsCustomColor.addEventListener("input",e=>{prefs.color=e.target.value;savePrefs();applyPrefs()});
for(const b of document.querySelectorAll("[data-theme-mode]"))b.addEventListener("click",()=>{prefs.mode=b.dataset.themeMode;savePrefs();applyPrefs()});
for(const b of document.querySelectorAll("[data-density-opt]"))b.addEventListener("click",()=>{prefs.density=b.dataset.densityOpt;savePrefs();applyPrefs()});
els.settingsFontRange.addEventListener("input",e=>{prefs.fontSize=Number(e.target.value);savePrefs();applyPrefs()});
for(const b of document.querySelectorAll("[data-font-preset]"))b.addEventListener("click",()=>{prefs.fontSize=Number(b.dataset.fontPreset);savePrefs();applyPrefs()});
els.btnResetPrefs.addEventListener("click",()=>{Object.assign(prefs,DEFAULT_PREFS);savePrefs();applyPrefs();showToast("Aparência restaurada")});
els.btnSettings.addEventListener("click",()=>els.settingsDialog.showModal());
sysLightMq.addEventListener("change",()=>{if(prefs.mode==="auto")applyPrefs()});
applyPrefs();
}

let toastTimer=null,undoFn=null;
function showToast(msg,onUndo=null){els.toastMsg.textContent=msg;undoFn=onUndo;els.toastUndo.classList.toggle("hidden",!onUndo);els.toast.classList.toggle("pointer-events-none",!onUndo);els.toast.classList.remove("opacity-0","translate-y-2");els.toast.classList.add("opacity-100","translate-y-0");clearTimeout(toastTimer);toastTimer=setTimeout(()=>{els.toast.classList.add("opacity-0","translate-y-2","pointer-events-none");els.toast.classList.remove("opacity-100","translate-y-0");undoFn=null},onUndo?4500:2200)}
els.toastUndo.addEventListener("click",()=>{if(undoFn){const f=undoFn;undoFn=null;f()}});
async function copyText(t,l){try{await navigator.clipboard.writeText(t)}catch(_){const a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();document.execCommand("copy");a.remove()}showToast(`${l} copiado`)}

const scopePool=()=>state.suppliers.filter(s=>state.scope==="archived"?!!s.arquivado:!s.arquivado);
function cmpSup(a,b){const f=state.sortDir==="ascending"?1:-1,k=state.sortBy;if(k==="default")return f*((a.order??0)-(b.order??0));if(k==="favorito"){const d=(b.favorito?1:0)-(a.favorito?1:0);return d?f*d:collator.compare(a.empresa,b.empresa)}if(k==="status"){const d=STATUS_CYCLE.indexOf(a.status||"pendente")-STATUS_CYCLE.indexOf(b.status||"pendente");return d?f*d:collator.compare(a.empresa,b.empresa)}const c=collator.compare(String(a[k]||""),String(b[k]||""));return c?f*c:collator.compare(a.empresa,b.empresa)}
function getList(){const q=norm(state.search.trim());return scopePool().filter(s=>{if(state.continente&&s.continente!==state.continente)return false;if(state.pais&&s.pais!==state.pais)return false;if(state.classGroup&&!matchClass(s.classificacao,state.classGroup))return false;if(state.status&&(s.status||"pendente")!==state.status)return false;if(state.favoritesOnly&&!s.favorito)return false;if(q){const m=getMeta(s.pais);if(!norm([s.empresa,s.produto,s.pais,s.continente,s.regiao,s.cidade,s.endereco,s.classificacao,s.email,s.telefone,m.ddi,m.iso,s.evidencia,s.observacoes,s.notas].join(" ")).includes(q))return false}return true}).sort(cmpSup)}

/* ==================== INTERACTIVE MAP (MAPLIBRE MAPS/SATELLITE + D3 VECTOR) ==================== */
const MAP_W=1000,MAP_H=520;
const CONTINENT_VIEWS={
"":[0,15,1.05],
"América do Sul":[-62,-16,2.45],
"América Central e Caribe":[-78,14,4.2],
"América do Norte":[-98,37,2.35],
"Europa":[11,47,4.0],
"Ásia":[82,25,2.25],
"África":[18,2,2.25],
"Oceania":[138,-25,3.2]
};
const CONTINENT_GL_VIEWS={
"":[12,18,1.55],
"América do Sul":[-58,-16,3.1],
"América Central e Caribe":[-79,14,4.6],
"América do Norte":[-98,38,3.1],
"Europa":[10,47,4.1],
"Ásia":[84,24,2.9],
"África":[18,2,2.9],
"Oceania":[138,-26,3.7]
};
const mapState={loaded:false,loading:false,projection:null,path:null,tx:0,ty:0,k:1,animId:0,dragging:false,dragMoved:false,startX:0,startY:0,startTx:0,startTy:0};
const glState={map:null,ready:false,styleKey:"",lastList:[]};

function gmapsUrl(s){
const lat=typeof s.lat==="number"?s.lat:getMeta(s.pais).lat;
const lng=typeof s.lng==="number"?s.lng:getMeta(s.pais).lng;
const q=s.endereco&&s.endereco!=="Não confirmado"?`${s.empresa}, ${s.endereco}`:(typeof lat==="number"&&typeof lng==="number"?`${lat},${lng}`:`${s.empresa}, ${s.cidade||""} ${s.pais}`);
return`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
function getCssVar(name,fallback){
const v=getComputedStyle(document.documentElement).getPropertyValue(name).trim();
return v||fallback;
}
function pinHexColor(c){
if(matchClass(c,"validar"))return getCssVar("--muted-foreground","#94a3b8");
if(matchClass(c,"distribuidor"))return getCssVar("--warning","#f59e0b");
if(matchClass(c,"fabricante"))return getCssVar("--primary","#2563eb");
return getCssVar("--chart-2","#06b6d4");
}
function buildGlStyle(mode){
if(mode==="satellite"){
return{
version:8,
sources:{
gsat:{type:"raster",tiles:["https://mt0.google.com/vt/lyrs=y&hl=pt-BR&x={x}&y={y}&z={z}","https://mt1.google.com/vt/lyrs=y&hl=pt-BR&x={x}&y={y}&z={z}","https://mt2.google.com/vt/lyrs=y&hl=pt-BR&x={x}&y={y}&z={z}","https://mt3.google.com/vt/lyrs=y&hl=pt-BR&x={x}&y={y}&z={z}"],tileSize:256,maxzoom:20,attribution:"© Google Maps Satélite"}
},
layers:[{id:"gsat-layer",type:"raster",source:"gsat"}]
};
}
return{
version:8,
sources:{
gmaps:{type:"raster",tiles:["https://mt0.google.com/vt/lyrs=m&hl=pt-BR&x={x}&y={y}&z={z}","https://mt1.google.com/vt/lyrs=m&hl=pt-BR&x={x}&y={y}&z={z}","https://mt2.google.com/vt/lyrs=m&hl=pt-BR&x={x}&y={y}&z={z}","https://mt3.google.com/vt/lyrs=m&hl=pt-BR&x={x}&y={y}&z={z}"],tileSize:256,maxzoom:20,attribution:"© Google Maps"}
},
layers:[{id:"gmaps-layer",type:"raster",source:"gmaps"}]
};
}
function buildGeoJson(list){
const placed=[];
const features=[];
const warnHex=getCssVar("--warning","#f59e0b");
for(const s of list){
let lat=typeof s.lat==="number"?s.lat:getMeta(s.pais).lat;
let lng=typeof s.lng==="number"?s.lng:getMeta(s.pais).lng;
if(typeof lat!=="number"||typeof lng!=="number")continue;
let overlap=0;
for(const o of placed){if(Math.hypot(lat-o.lat,lng-o.lng)<0.04)overlap++}
if(overlap>0){const ang=overlap*2.39996,rad=0.035+overlap*0.02;lat+=Math.sin(ang)*rad;lng+=Math.cos(ang)*rad}
placed.push({lat,lng});
const col=pinHexColor(s.classificacao);
const sel=state.selectedMapId===s.id;
features.push({
type:"Feature",
geometry:{type:"Point",coordinates:[lng,lat]},
properties:{id:s.id,empresa:s.empresa,pais:s.pais,cidade:s.cidade||s.pais,produto:s.produto||"",color:col,haloColor:s.favorito?warnHex:col,radius:sel?9:(s.favorito?7.5:6.5),haloRadius:sel?18:(s.favorito?14:12),selected:sel?1:0}
});
}
return{type:"FeatureCollection",features};
}
function ensureGlLayers(){
const m=glState.map;
if(!m||!m.isStyleLoaded())return;
const data=buildGeoJson(glState.lastList);
if(!m.getSource("factories")){
m.addSource("factories",{type:"geojson",data});
m.addLayer({
id:"factories-halo",type:"circle",source:"factories",
paint:{
"circle-radius":["get","haloRadius"],
"circle-color":["get","haloColor"],
"circle-opacity":["case",["==",["get","selected"],1],0.45,0.24],
"circle-blur":0.35
}
});
m.addLayer({
id:"factories-core",type:"circle",source:"factories",
paint:{
"circle-radius":["get","radius"],
"circle-color":["get","color"],
"circle-stroke-color":["case",["==",["get","selected"],1],"#ffffff","rgba(255,255,255,0.92)"],
"circle-stroke-width":["case",["==",["get","selected"],1],2.8,1.8]
}
});
}else{
m.getSource("factories").setData(data);
}
}
function ensureGlMapLoaded(){
if(glState.map){
requestAnimationFrame(()=>{glState.map.resize();if(glState.ready){els.mapLoading.classList.add("hidden");ensureGlLayers();els.mapZoomLabel.textContent=`z${glState.map.getZoom().toFixed(1)}`}});
return;
}
if(typeof maplibregl==="undefined"){
els.mapLoading.innerHTML=`<div class="glass-surface px-4 py-3 rounded-xl text-sm text-[var(--error)]">MapLibre GL indisponível. Use o modo Vetor.</div>`;
return;
}
const dark=document.documentElement.dataset.theme==="dark";
glState.styleKey=`${state.mapStyle}-${dark?"d":"l"}`;
const v=CONTINENT_GL_VIEWS[state.continente]||CONTINENT_GL_VIEWS[""];
const m=new maplibregl.Map({
container:els.mapGlCanvas,
style:buildGlStyle(state.mapStyle),
center:[v[0],v[1]],
zoom:v[2],
minZoom:1,
maxZoom:18,
attributionControl:{compact:true}
});
glState.map=m;
m.on("load",()=>{
glState.ready=true;
els.mapLoading.classList.add("hidden");
ensureGlLayers();
els.mapZoomLabel.textContent=`z${m.getZoom().toFixed(1)}`;
});
m.on("style.load",()=>{
if(glState.ready)ensureGlLayers();
});
m.on("zoom",()=>{
if(state.mapStyle!=="vector")els.mapZoomLabel.textContent=`z${m.getZoom().toFixed(1)}`;
});
m.on("mouseenter","factories-core",e=>{
m.getCanvas().style.cursor="pointer";
const f=e.features&&e.features[0];
if(!f)return;
const p=f.properties;
els.mapTooltip.innerHTML=`<div class="flex items-center gap-1.5 font-semibold">${renderFlag(p.pais)}<span class="truncate">${esc(p.empresa)}</span></div><p class="text-[var(--muted-foreground)] mt-0.5 truncate">${esc(p.cidade)} · ${esc(p.produto)}</p>`;
els.mapTooltip.style.left=`${e.point.x}px`;
els.mapTooltip.style.top=`${e.point.y}px`;
els.mapTooltip.classList.remove("hidden");
});
m.on("mousemove","factories-core",e=>{
els.mapTooltip.style.left=`${e.point.x}px`;
els.mapTooltip.style.top=`${e.point.y}px`;
});
m.on("mouseleave","factories-core",()=>{
m.getCanvas().style.cursor="";
els.mapTooltip.classList.add("hidden");
});
m.on("click","factories-core",e=>{
const f=e.features&&e.features[0];
if(!f)return;
els.mapTooltip.classList.add("hidden");
showMapPreview(f.properties.id);
const coords=f.geometry.coordinates;
if(m.getZoom()<6)m.easeTo({center:coords,zoom:Math.max(m.getZoom(),5.2),duration:550});
else m.easeTo({center:coords,duration:400});
});
}
function syncGlTheme(){
if(!glState.map||!glState.ready)return;
const dark=document.documentElement.dataset.theme==="dark";
const desired=`${state.mapStyle}-${dark?"d":"l"}`;
if(state.mapStyle==="streets"&&glState.styleKey!==desired){
glState.styleKey=desired;
glState.map.setStyle(buildGlStyle("streets"));
}else if(state.mapStyle!=="vector"){
ensureGlLayers();
}
}
function syncReactGlobe(list){
if(callbacks&&callbacks.onGlobeState){
const active=state.view==="map"&&state.mapStyle==="globe3d";
callbacks.onGlobeState({active,suppliers:list||getList(),countryMeta:COUNTRY_META});
}
}
function setMapStyle(mode){
state.mapStyle=mode;
try{localStorage.setItem(MAP_STYLE_KEY,mode)}catch(_){}
for(const b of els.mapStyleBar.querySelectorAll("[data-map-style]"))b.setAttribute("aria-pressed",String(b.dataset.mapStyle===mode));
const isVec=mode==="vector";
const is3d=mode==="globe3d";
els.mapSvg.classList.toggle("hidden",!isVec);
els.mapGlobeMount.classList.toggle("hidden",!is3d);
els.mapGlCanvas.classList.toggle("hidden",isVec||is3d);
els.mapTooltip.classList.add("hidden");
if(is3d){
els.mapLoading.classList.add("hidden");
els.mapZoomLabel.textContent="3D";
syncReactGlobe(getList());
}else if(isVec){
syncReactGlobe([]);
els.mapLoading.classList.toggle("hidden",mapState.loaded);
ensureMapLoaded();
if(mapState.loaded){renderMapMarkers(getList());els.mapZoomLabel.textContent=`${mapState.k.toFixed(1)}×`}
}else{
syncReactGlobe([]);
els.mapLoading.classList.toggle("hidden",glState.ready);
const dark=document.documentElement.dataset.theme==="dark";
const desired=`${mode}-${dark?"d":"l"}`;
if(glState.map){
if(glState.styleKey!==desired){
glState.styleKey=desired;
glState.map.setStyle(buildGlStyle(mode));
}
requestAnimationFrame(()=>{glState.map.resize();ensureGlLayers();els.mapZoomLabel.textContent=`z${glState.map.getZoom().toFixed(1)}`});
}else{
ensureGlMapLoaded();
}
}
}

function applyMapTransform(){
els.mapViewport.setAttribute("transform",`translate(${mapState.tx.toFixed(2)},${mapState.ty.toFixed(2)}) scale(${mapState.k.toFixed(4)})`);
if(state.mapStyle==="vector")els.mapZoomLabel.textContent=`${mapState.k.toFixed(1)}×`;
const inv=1/Math.pow(mapState.k,0.68);
for(const g of els.mapMarkers.children){
const x=g.dataset.x,y=g.dataset.y;
g.setAttribute("transform",`translate(${x},${y}) scale(${inv.toFixed(4)})`);
}
}
function clampMap(tx,ty,k){
const maxX=MAP_W*(k-1)*0.65+140*k,maxY=MAP_H*(k-1)*0.65+90*k;
const cx=MAP_W/2,cy=MAP_H/2;
const dx=tx-cx*(1-k),dy=ty-cy*(1-k);
const cdx=Math.max(-maxX,Math.min(maxX,dx)),cdy=Math.max(-maxY,Math.min(maxY,dy));
return{tx:cx*(1-k)+cdx,ty:cy*(1-k)+cdy,k};
}
function animateMapTo(targetTx,targetTy,targetK,dur=420){
if(state.mapStyle!=="vector"&&glState.map&&targetK===1){
const v=CONTINENT_GL_VIEWS[""];
glState.map.flyTo({center:[v[0],v[1]],zoom:v[2],duration:650});
return;
}
cancelAnimationFrame(mapState.animId);
const sTx=mapState.tx,sTy=mapState.ty,sK=mapState.k,t0=performance.now();
const cl=clampMap(targetTx,targetTy,targetK);
const step=now=>{
const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3);
mapState.tx=sTx+(cl.tx-sTx)*e;
mapState.ty=sTy+(cl.ty-sTy)*e;
mapState.k=sK+(cl.k-sK)*e;
applyMapTransform();
if(p<1)mapState.animId=requestAnimationFrame(step);
};
mapState.animId=requestAnimationFrame(step);
}
function flyToLonLat(lon,lat,k){
if(state.mapStyle!=="vector"&&glState.map){
const z=k>=5?5.0:Math.max(1.6,Math.min(10,k));
glState.map.flyTo({center:[lon,lat],zoom:z,duration:750});
return;
}
if(!mapState.projection)return;
const pt=mapState.projection([lon,lat]);
if(!pt)return;
animateMapTo(MAP_W/2-pt[0]*k,MAP_H/2-pt[1]*k,k);
}
function flyToContinent(cont){
if(state.mapStyle!=="vector"){
if(!glState.map)return;
const v=CONTINENT_GL_VIEWS[cont||""]||CONTINENT_GL_VIEWS[""];
glState.map.flyTo({center:[v[0],v[1]],zoom:v[2],duration:750});
return;
}
if(!mapState.loaded)return;
if(!cont){animateMapTo(0,0,1);return}
const v=CONTINENT_VIEWS[cont];
if(v)flyToLonLat(v[0],v[1],v[2]);
}
function zoomAt(factor,clientX,clientY){
const rect=els.mapSvg.getBoundingClientRect();
const sx=((clientX-rect.left)/rect.width)*MAP_W;
const sy=((clientY-rect.top)/rect.height)*MAP_H;
const nk=Math.max(1,Math.min(12,mapState.k*factor));
const wx=(sx-mapState.tx)/mapState.k,wy=(sy-mapState.ty)/mapState.k;
const cl=clampMap(sx-wx*nk,sy-wy*nk,nk);
mapState.tx=cl.tx;mapState.ty=cl.ty;mapState.k=cl.k;
applyMapTransform();
}
async function ensureMapLoaded(){
for(const b of els.mapStyleBar.querySelectorAll("[data-map-style]"))b.setAttribute("aria-pressed",String(b.dataset.mapStyle===state.mapStyle));
const isVec=state.mapStyle==="vector";
const is3d=state.mapStyle==="globe3d";
els.mapSvg.classList.toggle("hidden",!isVec);
els.mapGlobeMount.classList.toggle("hidden",!is3d);
els.mapGlCanvas.classList.toggle("hidden",isVec||is3d);
if(is3d){els.mapLoading.classList.add("hidden");els.mapZoomLabel.textContent="3D";syncReactGlobe(getList());return}
if(!isVec){ensureGlMapLoaded();return}
if(mapState.loaded||mapState.loading)return;
mapState.loading=true;
try{
if(typeof d3==="undefined"||typeof topojson==="undefined")throw new Error("D3/TopoJSON indisponível");
mapState.projection=d3.geoNaturalEarth1().fitExtent([[18,22],[MAP_W-18,MAP_H-18]],{type:"Sphere"});
mapState.path=d3.geoPath(mapState.projection);
els.mapSphere.setAttribute("d",mapState.path({type:"Sphere"}));
els.mapGraticule.setAttribute("d",mapState.path(d3.geoGraticule10()));
const resp=await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json");
const topo=await resp.json();
const countries=topojson.feature(topo,topo.objects.countries).features.filter(f=>f.id!=="010");
const frag=document.createDocumentFragment();
for(const f of countries){
const p=document.createElementNS("http://www.w3.org/2000/svg","path");
p.setAttribute("d",mapState.path(f)||"");
p.setAttribute("class","map-country");
frag.appendChild(p);
}
els.mapCountries.replaceChildren(frag);
mapState.loaded=true;
if(state.mapStyle==="vector")els.mapLoading.classList.add("hidden");
renderMapMarkers(getList());
if(state.continente)flyToContinent(state.continente);
}catch(err){
els.mapLoading.innerHTML=`<div class="glass-surface px-4 py-3 rounded-xl text-sm text-[var(--error)]">Não foi possível carregar o mapa vetorial (${esc(err.message)}).</div>`;
}finally{mapState.loading=false}
}
function renderMapContinentBar(){
const pool=scopePool(),cc=new Map();
for(const s of pool){const c=s.continente||inferContinent(s);cc.set(c,(cc.get(c)||0)+1)}
const conts=[...CONTINENT_ORDER,...[...cc.keys()].filter(c=>!CONTINENT_ORDER.includes(c))].filter(c=>cc.has(c));
els.mapContinentBar.innerHTML=`<button type="button" class="map-cont-pill" data-map-cont="" aria-pressed="${state.continente===""?"true":"false"}">Todos <span class="font-mono text-[11px] opacity-80">${pool.length}</span></button>`+conts.map(c=>`<button type="button" class="map-cont-pill" data-map-cont="${esc(c)}" aria-pressed="${state.continente===c?"true":"false"}">${esc(c)} <span class="font-mono text-[11px] opacity-80">${cc.get(c)}</span></button>`).join("");
}
function renderMapMarkers(list){
renderMapContinentBar();
syncReactGlobe(list);
glState.lastList=list;
if(state.selectedMapId&&!list.some(x=>x.id===state.selectedMapId)){state.selectedMapId=null;els.mapPreviewCard.classList.add("hidden")}
if(glState.map&&glState.ready)ensureGlLayers();
if(!mapState.loaded||!mapState.projection)return;
const placed=[];
const frag=document.createDocumentFragment();
const inv=1/Math.pow(mapState.k,0.68);
for(const s of list){
const lat=typeof s.lat==="number"?s.lat:getMeta(s.pais).lat;
const lng=typeof s.lng==="number"?s.lng:getMeta(s.pais).lng;
if(typeof lat!=="number"||typeof lng!=="number")continue;
const pt=mapState.projection([lng,lat]);
if(!pt)continue;
let [x,y]=pt;
let overlap=0;
for(const o of placed){if(Math.hypot(x-o.x,y-o.y)<5.5)overlap++}
if(overlap>0){const ang=overlap*2.39996,rad=3.8+overlap*1.9;x+=Math.cos(ang)*rad;y+=Math.sin(ang)*rad}
placed.push({x,y});
const g=document.createElementNS("http://www.w3.org/2000/svg","g");
g.setAttribute("class",`map-marker${state.selectedMapId===s.id?" selected":""}`);
g.setAttribute("tabindex","0");
g.setAttribute("role","button");
g.setAttribute("aria-label",`${s.empresa} — ${s.pais}`);
g.dataset.id=s.id;
g.dataset.x=x.toFixed(2);
g.dataset.y=y.toFixed(2);
g.setAttribute("transform",`translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${inv.toFixed(4)})`);
const col=pinColor(s.classificacao);
const halo=document.createElementNS("http://www.w3.org/2000/svg","circle");
halo.setAttribute("class","pin-halo");
halo.setAttribute("r",s.favorito?"11":"9");
halo.setAttribute("fill",s.favorito?"var(--warning)":col);
const core=document.createElementNS("http://www.w3.org/2000/svg","circle");
core.setAttribute("class","pin-core");
core.setAttribute("r",s.favorito?"5.5":"4.8");
core.setAttribute("stroke-width","1.4");
core.setAttribute("fill",col);
g.appendChild(halo);
g.appendChild(core);
frag.appendChild(g);
}
els.mapMarkers.replaceChildren(frag);
}
function showMapPreview(id){
const s=state.suppliers.find(x=>x.id===id);
if(!s)return;
state.selectedMapId=id;
for(const g of els.mapMarkers.children)g.classList.toggle("selected",g.dataset.id===id);
if(glState.map&&glState.ready)ensureGlLayers();
const phones=splitSemi(s.telefone),sites=splitSemi(s.site),st=s.status||"pendente";
els.mapPreviewCard.innerHTML=`<div class="flex items-start justify-between gap-2">
<div class="min-w-0">
<p class="text-xs text-[var(--muted-foreground)] flex items-center gap-1.5">${renderFlag(s.pais)}<span class="font-medium text-[var(--foreground)]">${esc(s.pais)}</span><span>·</span><span class="truncate">${esc(s.continente)}</span></p>
<h2 class="text-base font-semibold leading-snug mt-1">${esc(s.empresa)}</h2>
<p class="text-xs text-[var(--muted-foreground)] truncate mt-0.5">${esc(s.cidade||s.pais)}</p>
</div>
<button type="button" data-map-close-preview aria-label="Fechar cartão" class="p-1 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">×</button>
</div>
<div class="flex flex-wrap items-center gap-1.5 mt-2.5">
<span class="glass-subtle px-2 py-0.5 rounded-lg text-xs font-semibold">${esc(s.produto||"—")}</span>
<span class="status-${st} px-2 py-0.5 rounded-full border text-xs font-medium">${STATUS_LABELS[st]}</span>
</div>
<p class="text-xs text-[var(--muted-foreground)] clamp-2 mt-2 leading-relaxed">${esc(s.evidencia||"")}</p>
<div class="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-[color-mix(in_srgb,var(--foreground)_10%,var(--border))] text-xs">
<div class="flex items-center gap-1.5 min-w-0">
${phones.length?`<button type="button" data-action="copy" data-copy="${esc(phones[0])}" data-label="Telefone" class="glass-subtle px-2 py-1 rounded-lg truncate max-w-[9.5rem] hover:border-[var(--primary)] cursor-pointer">${esc(phones[0])}</button>`:`<span class="text-[var(--muted-foreground)]">Sem tel.</span>`}
</div>
<div class="flex items-center gap-1.5 shrink-0">
<a href="${esc(gmapsUrl(s))}" target="_blank" rel="noopener noreferrer" title="Abrir no Google Maps" class="glass-subtle px-2 py-1.5 rounded-lg text-[var(--link)] font-medium hover:border-[var(--primary)]">Maps</a>
${sites.length?`<a href="${esc(sites[0])}" target="_blank" rel="noopener noreferrer" title="Site oficial" class="glass-subtle p-1.5 rounded-lg text-[var(--link)]">${extSvg()}</a>`:""}
<button type="button" data-action="open" data-id="${esc(s.id)}" class="px-3 py-1.5 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-medium hover:opacity-90 cursor-pointer">Ver ficha</button>
</div>
</div>`;
els.mapPreviewCard.classList.remove("hidden");
}

// Vector map pointer interactions
els.mapSvg.addEventListener("wheel",e=>{e.preventDefault();zoomAt(e.deltaY<0?1.25:0.8,e.clientX,e.clientY)},{passive:false});
els.mapSvg.addEventListener("pointerdown",e=>{
if(e.target.closest(".map-marker"))return;
cancelAnimationFrame(mapState.animId);
mapState.dragging=true;mapState.dragMoved=false;
mapState.startX=e.clientX;mapState.startY=e.clientY;
mapState.startTx=mapState.tx;mapState.startTy=mapState.ty;
els.mapSvg.classList.add("dragging");
els.mapSvg.setPointerCapture(e.pointerId);
});
els.mapSvg.addEventListener("pointermove",e=>{
if(!mapState.dragging)return;
const rect=els.mapSvg.getBoundingClientRect();
const dx=((e.clientX-mapState.startX)/rect.width)*MAP_W;
const dy=((e.clientY-mapState.startY)/rect.height)*MAP_H;
if(Math.hypot(dx,dy)>3)mapState.dragMoved=true;
const cl=clampMap(mapState.startTx+dx,mapState.startTy+dy,mapState.k);
mapState.tx=cl.tx;mapState.ty=cl.ty;
applyMapTransform();
});
const endDrag=e=>{if(!mapState.dragging)return;mapState.dragging=false;els.mapSvg.classList.remove("dragging");try{els.mapSvg.releasePointerCapture(e.pointerId)}catch(_){}};
els.mapSvg.addEventListener("pointerup",endDrag);
els.mapSvg.addEventListener("pointercancel",endDrag);
els.mapSvg.addEventListener("dblclick",e=>zoomAt(1.6,e.clientX,e.clientY));

els.mapMarkers.addEventListener("pointerover",e=>{
const g=e.target.closest(".map-marker");if(!g)return;
const s=state.suppliers.find(x=>x.id===g.dataset.id);if(!s)return;
const sr=els.mapStage.getBoundingClientRect(),gr=g.getBoundingClientRect();
els.mapTooltip.innerHTML=`<div class="flex items-center gap-1.5 font-semibold">${renderFlag(s.pais)}<span class="truncate">${esc(s.empresa)}</span></div><p class="text-[var(--muted-foreground)] mt-0.5 truncate">${esc(s.cidade||s.pais)} · ${esc(s.produto)}</p>`;
els.mapTooltip.style.left=`${gr.left-sr.left+gr.width/2}px`;
els.mapTooltip.style.top=`${gr.top-sr.top}px`;
els.mapTooltip.classList.remove("hidden");
});
els.mapMarkers.addEventListener("pointerout",e=>{if(e.target.closest(".map-marker"))els.mapTooltip.classList.add("hidden")});
els.mapMarkers.addEventListener("click",e=>{
const g=e.target.closest(".map-marker");if(!g)return;
els.mapTooltip.classList.add("hidden");
showMapPreview(g.dataset.id);
});
els.mapMarkers.addEventListener("keydown",e=>{
if(e.key==="Enter"||e.key===" "){const g=e.target.closest(".map-marker");if(g){e.preventDefault();showMapPreview(g.dataset.id)}}
});
els.mapPreviewCard.addEventListener("click",e=>{
if(e.target.closest("[data-map-close-preview]")){state.selectedMapId=null;els.mapPreviewCard.classList.add("hidden");for(const g of els.mapMarkers.children)g.classList.remove("selected");if(glState.map&&glState.ready)ensureGlLayers();return}
onAction(e);
});
els.mapContinentBar.addEventListener("click",e=>{
const b=e.target.closest("[data-map-cont]");if(!b)return;
state.continente=b.dataset.mapCont;
state.pais="";
render();
flyToContinent(state.continente);
});
els.mapStyleBar.addEventListener("click",e=>{
const b=e.target.closest("[data-map-style]");if(!b)return;
setMapStyle(b.dataset.mapStyle);
});
els.mapZoomIn.addEventListener("click",()=>{
if(state.mapStyle!=="vector"&&glState.map){glState.map.zoomIn({duration:300});return}
const r=els.mapSvg.getBoundingClientRect();zoomAt(1.4,r.left+r.width/2,r.top+r.height/2);
});
els.mapZoomOut.addEventListener("click",()=>{
if(state.mapStyle!=="vector"&&glState.map){glState.map.zoomOut({duration:300});return}
const r=els.mapSvg.getBoundingClientRect();zoomAt(0.72,r.left+r.width/2,r.top+r.height/2);
});
els.mapZoomReset.addEventListener("click",()=>{state.continente="";state.pais="";render();animateMapTo(0,0,1)});

/* ==================== SIDEBAR, LIST & CARDS ==================== */
function renderSidebar(){
els.countActive.textContent=state.suppliers.filter(s=>!s.arquivado).length;
els.countArchived.textContent=state.suppliers.filter(s=>!!s.arquivado).length;
els.btnScopeActive.setAttribute("aria-pressed",String(state.scope==="active"));
els.btnScopeArchived.setAttribute("aria-pressed",String(state.scope==="archived"));
const pool=scopePool(),cc=new Map();
for(const s of pool){const c=s.continente||inferContinent(s);cc.set(c,(cc.get(c)||0)+1)}
const conts=[...CONTINENT_ORDER,...[...cc.keys()].filter(c=>!CONTINENT_ORDER.includes(c))].filter(c=>cc.has(c));
els.sidebarContinents.innerHTML=`<button type="button" class="nav-item" data-continent="" aria-current="${state.continente===""?"true":"false"}"><span class="truncate">Todos os continentes</span><span class="font-mono text-xs tabular-nums text-[var(--muted-foreground)]">${pool.length}</span></button>`+conts.map(c=>`<button type="button" class="nav-item" data-continent="${esc(c)}" aria-current="${state.continente===c?"true":"false"}"><span class="truncate">${esc(c)}</span><span class="font-mono text-xs tabular-nums text-[var(--muted-foreground)]">${cc.get(c)}</span></button>`).join("");
const cp=state.continente?pool.filter(s=>s.continente===state.continente):pool;
const countries=[...new Set(cp.map(s=>s.pais).filter(Boolean))].sort(collator.compare);
els.filterCountry.innerHTML=`<option value="">Todos os países (${countries.length})</option>`+countries.map(c=>{const m=getMeta(c);return`<option value="${esc(c)}">${esc(m.ddi?`[${m.iso}] ${c} (${m.ddi})`:c)}</option>`}).join("");
if(countries.includes(state.pais))els.filterCountry.value=state.pais;else{state.pais="";els.filterCountry.value=""}
const sc={pendente:0,contato:0,validado:0,descartado:0};
for(const s of pool){const st=s.status||"pendente";if(st in sc)sc[st]++}
els.sidebarStatuses.innerHTML=`<button type="button" class="nav-item" data-status="" aria-current="${state.status===""?"true":"false"}"><span>Todos os status</span><span class="font-mono text-xs tabular-nums text-[var(--muted-foreground)]">${pool.length}</span></button>`+STATUS_CYCLE.map(st=>`<button type="button" class="nav-item" data-status="${st}" aria-current="${state.status===st?"true":"false"}"><span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full status-${st} border"></span>${STATUS_LABELS[st]}</span><span class="font-mono text-xs tabular-nums text-[var(--muted-foreground)]">${sc[st]}</span></button>`).join("");
}

function updateChrome(list){
const pool=scopePool(),ac=[state.continente,state.pais,state.classGroup,state.status,state.favoritesOnly?"1":""].filter(Boolean).length;
els.btnClearFilters.classList.toggle("hidden",!(ac>0||state.search.trim().length>0));
els.mobileFilterBadge.classList.toggle("hidden",ac===0);els.mobileFilterBadge.textContent=ac;
els.headerCount.textContent=`${list.length}/${pool.length}`;
els.statShowing.textContent=list.length;
els.statCountries.textContent=new Set(list.map(s=>s.pais)).size;
els.statMakers.textContent=list.filter(s=>matchClass(s.classificacao,"fabricante")).length;
els.statValidated.textContent=pool.filter(s=>s.status==="validado").length;
els.activeHeading.innerHTML=state.scope==="archived"?(state.pais?`${renderFlag(state.pais)} <span>Arquivados · ${esc(state.pais)}</span>`:`<span>Fornecedores arquivados</span>`):(state.pais?`${renderFlag(state.pais)} <span>${esc(state.pais)}</span>`:esc(state.continente||"Todos os continentes"));
const chips=[];
if(state.continente)chips.push({k:"continente",h:esc(state.continente)});
if(state.pais)chips.push({k:"pais",h:`${renderFlag(state.pais)} <span>${esc(state.pais)}</span>`});
if(state.classGroup)chips.push({k:"classGroup",h:esc(els.filterClass.options[els.filterClass.selectedIndex]?.text||state.classGroup)});
if(state.status)chips.push({k:"status",h:esc(STATUS_LABELS[state.status])});
if(state.favoritesOnly)chips.push({k:"favoritesOnly",h:"★ Favoritos"});
els.activeChips.innerHTML=chips.map(c=>`<button type="button" data-clear-chip="${c.k}" class="glass-pill inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer">${c.h} <span aria-hidden="true" class="text-[var(--muted-foreground)]">×</span></button>`).join("");
els.sortSelect.value=state.sortBy;
const desc=state.sortDir==="descending";
els.btnSortDir.setAttribute("aria-pressed",String(desc));
els.btnSortDir.setAttribute("aria-label",desc?"Ordem decrescente":"Ordem crescente");
els.sortDirIcon.style.transform=desc?"scaleY(-1)":"scaleY(1)";
els.sortSummaryText.textContent=state.view==="map"?"Arraste para mover · Roda do mouse para zoom":(state.sortBy==="default"?(desc?"Ordem original (invertida)":""):`Ordenado por ${SORT_LABELS[state.sortBy]} (${desc?"decrescente":"crescente"})`);
for(const th of els.table.tHead.rows[0].cells){if(th.dataset.key&&th.dataset.key===state.sortBy)th.setAttribute("aria-sort",state.sortDir);else th.removeAttribute("aria-sort")}
els.btnViewCard.setAttribute("aria-pressed",String(state.view==="card"));
els.btnViewList.setAttribute("aria-pressed",String(state.view==="list"));
els.btnViewMap.setAttribute("aria-pressed",String(state.view==="map"));
document.body.classList.toggle("mode-list",state.view==="list");
document.body.classList.toggle("mode-map",state.view==="map");
}


function createCard(s){
const phones=splitSemi(s.telefone),emails=splitSemi(s.email),sites=splitSemi(s.site),st=s.status||"pendente",ddi=phones.length?ddiOf(phones[0]):"";
const el=document.createElement("article");el.className="supplier-card";el.dataset.id=s.id;
el.innerHTML=`<header class="flex items-start justify-between gap-2"><div class="min-w-0"><p class="text-xs text-[var(--muted-foreground)] truncate flex items-center gap-1.5">${renderFlag(s.pais)}<span class="font-medium text-[var(--foreground)]">${esc(s.pais)}</span><span aria-hidden="true">·</span><span class="truncate">${esc(s.continente)}</span></p><h2 class="text-base font-semibold leading-snug mt-1"><button type="button" class="card-link" data-action="open" data-id="${esc(s.id)}">${esc(s.empresa)}</button></h2></div><div class="flex items-center gap-1 shrink-0"><button type="button" data-action="cycle-status" data-id="${esc(s.id)}" title="Alternar status" class="status-${st} px-2.5 py-0.5 rounded-full border text-xs font-medium cursor-pointer hover:opacity-80">${STATUS_LABELS[st]}</button><button type="button" data-action="toggle-fav" data-id="${esc(s.id)}" aria-label="Favoritar" class="p-1 rounded-lg cursor-pointer ${s.favorito?"text-[var(--warning)]":"text-[var(--muted-foreground)] hover:text-[var(--foreground)]"}">${starSvg(s.favorito)}</button></div></header>
<div class="space-y-2.5 text-sm flex-1"><div class="flex flex-wrap items-center gap-1.5"><span class="glass-subtle px-2.5 py-0.5 rounded-lg text-xs font-semibold">${esc(s.produto||"—")}</span><span class="px-2 py-0.5 rounded-lg text-xs text-[var(--muted-foreground)] bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)]">${esc(s.classificacao||"Não classificado")}</span></div><p class="text-xs text-[var(--muted-foreground)] flex items-start gap-1.5"><svg class="shrink-0 mt-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span class="truncate">${esc(s.cidade||s.pais)}</span></p><p class="clamp-2 leading-relaxed">${esc(s.evidencia||"Sem evidência técnica.")}</p>${s.observacoes?`<p class="text-xs text-[var(--muted-foreground)] clamp-2 border-l-2 border-[color-mix(in_srgb,var(--primary)_45%,transparent)] pl-2.5 italic">${esc(s.observacoes)}</p>`:""}</div>
<footer class="card-footer-actions flex items-center justify-between gap-2 pt-2.5 border-t border-[color-mix(in_srgb,var(--foreground)_9%,var(--card-border))] text-xs"><div class="flex items-center gap-1.5 min-w-0 flex-wrap">${phones.length?`<button type="button" data-action="copy" data-copy="${esc(phones[0])}" data-label="Telefone" title="${esc(s.telefone)}" class="glass-subtle inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg hover:border-[var(--primary)] cursor-pointer max-w-[11.5rem] truncate">${ddi?`<span class="font-mono text-[var(--link)] shrink-0">${esc(ddi)}</span>`:""}<span class="truncate">${esc(ddi?phones[0].slice(ddi.length).trim():phones[0])}</span></button>`:`<span class="text-[var(--muted-foreground)]">Sem tel.</span>`}${emails.length?`<button type="button" data-action="copy" data-copy="${esc(emails[0])}" data-label="E-mail" title="${esc(s.email)}" class="glass-subtle inline-flex items-center gap-1 px-2.5 py-1 rounded-lg hover:border-[var(--primary)] cursor-pointer">E-mail</button>`:""}</div><div class="flex items-center gap-1 shrink-0">${sites.length?`<a href="${esc(sites[0])}" target="_blank" rel="noopener noreferrer" aria-label="Site de ${esc(s.empresa)}" title="Abrir site" class="p-1.5 rounded-lg text-[var(--link)] hover:bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)]">${extSvg()}</a>`:""}<button type="button" data-action="toggle-archive" data-id="${esc(s.id)}" title="${s.arquivado?"Desarquivar":"Arquivar"}" aria-label="${s.arquivado?"Desarquivar":"Arquivar"} ${esc(s.empresa)}" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] cursor-pointer">${archiveSvg(!!s.arquivado)}</button><button type="button" data-action="delete" data-id="${esc(s.id)}" title="Excluir" aria-label="Excluir ${esc(s.empresa)}" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--error)] hover:bg-[color-mix(in_srgb,var(--error)_12%,transparent)] cursor-pointer">${trashSvg()}</button></div></footer>`;
return el;
}
function createRow(s){
const phones=splitSemi(s.telefone),emails=splitSemi(s.email),sites=splitSemi(s.site),st=s.status||"pendente";
const subLoc=s.regiao&&s.regiao!==s.continente?`${s.continente} · ${s.regiao}`:s.continente;
const tr=document.createElement("tr");tr.dataset.id=s.id;
tr.innerHTML=`<th scope="row" data-value="${esc(s.empresa)}"><div class="flex items-start gap-2"><button type="button" data-action="toggle-fav" data-id="${esc(s.id)}" aria-label="Favoritar" class="mt-0.5 shrink-0 cursor-pointer ${s.favorito?"text-[var(--warning)]":"text-[var(--muted-foreground)] hover:text-[var(--foreground)]"}">${starSvg(s.favorito)}</button><div class="min-w-0"><button type="button" data-action="open" data-id="${esc(s.id)}" class="text-left font-semibold hover:text-[var(--link)] hover:underline cursor-pointer">${esc(s.empresa)}</button><p class="text-xs font-normal text-[var(--muted-foreground)] truncate max-w-[16rem] mt-0.5">${esc(s.cidade||"")}</p></div></div></th>
<td data-value="${esc(s.pais)}"><div class="text-right sm:text-left"><span class="font-medium inline-flex items-center gap-1.5">${renderFlag(s.pais)} <span>${esc(s.pais)}</span></span><p class="text-xs text-[var(--muted-foreground)] mt-0.5">${esc(subLoc)}</p></div></td>
<td data-value="${esc(s.produto)}"><div class="text-right sm:text-left"><span class="font-medium">${esc(s.produto||"—")}</span><p class="text-xs text-[var(--muted-foreground)] clamp-2 max-w-[19rem] mt-0.5">${esc(s.evidencia||"")}</p></div></td>
<td data-value="${esc(s.classificacao)}"><span class="text-sm text-[var(--muted-foreground)]">${esc(s.classificacao||"—")}</span></td>
<td><div class="flex flex-col items-end sm:items-start gap-1 text-sm">${phones.length?`<button type="button" data-action="copy" data-copy="${esc(phones[0])}" data-label="Telefone" class="hover:text-[var(--link)] cursor-pointer text-left truncate max-w-[14rem]" title="${esc(s.telefone)}">${esc(phones[0])}${phones.length>1?` <span class="text-xs text-[var(--muted-foreground)]">(+${phones.length-1})</span>`:""}</button>`:`<span class="text-xs text-[var(--muted-foreground)]">Sem telefone</span>`}${emails.length?`<button type="button" data-action="copy" data-copy="${esc(emails[0])}" data-label="E-mail" class="text-xs text-[var(--muted-foreground)] hover:text-[var(--link)] cursor-pointer text-left truncate max-w-[14rem]" title="${esc(s.email)}">${esc(emails[0])}</button>`:`<span class="text-xs text-[var(--muted-foreground)]">Sem e-mail</span>`}</div></td>
<td data-value="${esc(STATUS_LABELS[st])}"><button type="button" data-action="cycle-status" data-id="${esc(s.id)}" class="status-${st} px-2.5 py-0.5 rounded-full border text-xs font-medium whitespace-nowrap cursor-pointer hover:opacity-80">${STATUS_LABELS[st]}</button></td>
<td><div class="flex items-center justify-end sm:justify-start gap-1 text-xs whitespace-nowrap"><button type="button" data-action="open" data-id="${esc(s.id)}" class="glass-subtle px-2.5 py-1.5 rounded-lg hover:border-[var(--primary)] font-medium cursor-pointer">Abrir</button><button type="button" data-action="toggle-archive" data-id="${esc(s.id)}" title="${s.arquivado?"Desarquivar":"Arquivar"}" aria-label="${s.arquivado?"Desarquivar":"Arquivar"} ${esc(s.empresa)}" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">${archiveSvg(!!s.arquivado)}</button><button type="button" data-action="delete" data-id="${esc(s.id)}" title="Excluir" aria-label="Excluir ${esc(s.empresa)}" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--error)] cursor-pointer">${trashSvg()}</button>${sites.length?`<a href="${esc(sites[0])}" target="_blank" rel="noopener noreferrer" aria-label="Site de ${esc(s.empresa)}" class="p-1.5 rounded-lg text-[var(--link)]">${extSvg()}</a>`:""}</div></td>`;
return tr;
}
function reorderNodes(c,nodes){const m=typeof c.moveBefore==="function"?n=>c.moveBefore(n,null):n=>c.append(n);for(const n of nodes)m(n)}
function applySort(list){
if(state.view==="map"){renderMapMarkers(list);return}
const isC=state.view==="card",c=isC?els.viewCards:els.tbody,sc=isC?els.viewCards:els.table;
const map=new Map([...c.children].map(el=>[el.dataset.id,el]));
if(list.length!==map.size||!list.every(s=>map.has(s.id))){render();return}
const nodes=list.map(s=>map.get(s.id)),run=()=>reorderNodes(c,nodes);
if(typeof sc.startViewTransition==="function")sc.startViewTransition(run);else if(typeof document.startViewTransition==="function")document.startViewTransition(run);else run();
els.sortLiveStatus.textContent=`Ordenado por ${SORT_LABELS[state.sortBy]}, ordem ${state.sortDir==="ascending"?"crescente":"decrescente"}, ${list.length} fornecedores`;
}
function render(){
renderSidebar();
const list=getList();
updateChrome(list);
const empty=list.length===0;
if(state.view==="map"){
els.emptyState.classList.add("hidden");
els.viewCards.classList.add("hidden");
els.viewList.classList.add("hidden");
els.viewMap.classList.remove("hidden");
ensureMapLoaded();
renderMapMarkers(list);
return;
}
els.viewMap.classList.add("hidden");
syncReactGlobe([]);
els.emptyState.classList.toggle("hidden",!empty);
if(empty){
const noArch=state.scope==="archived"&&state.suppliers.filter(s=>!!s.arquivado).length===0;
els.emptyTitle.textContent=noArch?"Nenhum fornecedor arquivado":"Nenhum fornecedor encontrado";
els.emptyDesc.textContent=noArch?"Fornecedores arquivados aparecerão aqui e podem ser restaurados a qualquer momento.":"Ajuste os filtros na barra lateral ou limpe a busca.";
els.btnEmptyReset.classList.toggle("hidden",noArch);
}
if(state.view==="card"){els.viewCards.classList.toggle("hidden",empty);els.viewList.classList.add("hidden");els.viewCards.replaceChildren(...list.map(createCard))}
else{els.viewCards.classList.add("hidden");els.viewList.classList.toggle("hidden",empty);els.tbody.replaceChildren(...list.map(createRow))}
}

function setSort(by,dir){state.sortBy=by;state.sortDir=dir;const l=getList();updateChrome(l);applySort(l)}
function sortHeaderBtn(b){const th=b.closest("th");if(!th||!th.dataset.key)return;const k=th.dataset.key;setSort(k,state.sortBy===k&&state.sortDir==="ascending"?"descending":"ascending")}
els.table.addEventListener("command",e=>{if(e.command==="--sort")sortHeaderBtn(e.source)});
if(!("commandForElement"in HTMLButtonElement.prototype)){for(const b of els.table.tHead.querySelectorAll('button[command="--sort"]'))b.addEventListener("click",()=>sortHeaderBtn(b))}
els.sortSelect.addEventListener("change",e=>setSort(e.target.value,"ascending"));
els.btnSortDir.addEventListener("click",()=>setSort(state.sortBy,state.sortDir==="ascending"?"descending":"ascending"));

function toggleArchive(id){
const s=state.suppliers.find(x=>x.id===id);if(!s)return;
const next=!s.arquivado;s.arquivado=next;saveSuppliers();
if(els.detailDialog.open&&state.activeDetailId===id)els.detailDialog.close();
render();
showToast(next?`${s.empresa} arquivado`:`${s.empresa} restaurado`,()=>{s.arquivado=!next;saveSuppliers();render();showToast("Ação desfeita")});
}
function askDelete(id){const s=state.suppliers.find(x=>x.id===id);if(!s)return;state.pendingDeleteId=id;els.deleteDialogDesc.textContent=`Tem certeza que deseja excluir "${s.empresa}" (${s.pais}) permanentemente? Esta ação remove o registro da lista atual.`;els.confirmDeleteDialog.showModal()}
els.confirmDeleteDialog.addEventListener("close",()=>{const c=els.confirmDeleteDialog.returnValue;els.confirmDeleteDialog.returnValue="";if(c==="delete"&&state.pendingDeleteId){const t=state.suppliers.find(x=>x.id===state.pendingDeleteId);state.suppliers=state.suppliers.filter(x=>x.id!==state.pendingDeleteId);saveSuppliers();if(els.detailDialog.open&&state.activeDetailId===state.pendingDeleteId)els.detailDialog.close();if(els.formDialog.open)els.formDialog.close();render();showToast(`${t?t.empresa:"Fornecedor"} excluído`)}state.pendingDeleteId=null});

function openDetail(id){
const s=state.suppliers.find(x=>x.id===id);if(!s)return;state.activeDetailId=id;
const m=getMeta(s.pais),phones=splitSemi(s.telefone),emails=splitSemi(s.email),sites=splitSemi(s.site),st=s.status||"pendente";
const regionTag=s.regiao&&s.regiao!==s.continente?`${s.continente} (${s.regiao})`:s.continente;
els.detailEyebrow.innerHTML=`${renderFlag(s.pais)} <span>${esc(s.pais)} ${m.ddi?`(${esc(m.ddi)})`:""} · ${esc(regionTag)} · ${esc(s.classificacao||"Não classificado")}</span>`;
els.detailTitle.textContent=s.empresa;
els.detailFavBtn.innerHTML=starSvg(s.favorito);els.detailFavBtn.classList.toggle("text-[var(--warning)]",!!s.favorito);
els.detailArchiveBtn.innerHTML=`${archiveSvg(!!s.arquivado)} <span>${s.arquivado?"Desarquivar":"Arquivar"}</span>`;
els.detailBody.innerHTML=`<div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[color-mix(in_srgb,var(--foreground)_9%,var(--card-border))]"><div class="flex flex-wrap items-center gap-1.5"><span class="text-[var(--muted-foreground)]">Sistema:</span><span class="glass-subtle px-2.5 py-0.5 rounded-lg font-medium">${esc(s.produto||"—")}</span>${s.arquivado?`<span class="px-2 py-0.5 rounded-full text-xs border border-[var(--border)] text-[var(--muted-foreground)]">Arquivado</span>`:""}</div><label class="flex items-center gap-2"><span class="text-[var(--muted-foreground)]">Status:</span><select id="detail-status-select" class="glass-input px-2.5 py-1.5 rounded-xl text-sm">${STATUS_CYCLE.map(x=>`<option value="${x}" ${x===st?"selected":""}>${STATUS_LABELS[x]}</option>`).join("")}</select></label></div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div class="space-y-2"><h2 class="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">Localização</h2><p><span class="text-[var(--muted-foreground)]">Cidade / região:</span> ${esc(s.cidade||"—")}</p><div class="glass-subtle flex items-start justify-between gap-2 p-3 rounded-xl"><p class="leading-relaxed">${esc(s.endereco||"Endereço não informado")}</p>${s.endereco&&s.endereco!=="Não confirmado"?`<button type="button" data-action="copy" data-copy="${esc(s.endereco)}" data-label="Endereço" class="glass-pill shrink-0 px-2.5 py-1 rounded-lg text-xs hover:border-[var(--primary)] cursor-pointer">Copiar</button>`:""}</div></div>
<div class="space-y-2"><h2 class="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">Contatos internacionais</h2><div class="space-y-1.5">${phones.length?phones.map(p=>{const w=waUrl(p);return`<div class="glass-subtle flex items-center justify-between gap-2 px-3 py-2 rounded-xl"><a href="tel:${esc(cleanTel(p))}" class="hover:text-[var(--link)] font-medium truncate">${esc(p)}</a><div class="flex items-center gap-2.5 shrink-0 text-xs">${w?`<a href="${esc(w)}" target="_blank" rel="noopener noreferrer" class="text-[var(--success)] font-medium hover:underline">WA</a>`:""}<button type="button" data-action="copy" data-copy="${esc(p)}" data-label="Telefone" class="text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">Copiar</button></div></div>`}).join(""):`<p class="text-[var(--muted-foreground)]">Telefone não confirmado</p>`}${emails.length?emails.map(e=>`<div class="glass-subtle flex items-center justify-between gap-2 px-3 py-2 rounded-xl"><a href="mailto:${esc(e)}" class="text-[var(--link)] hover:underline truncate">${esc(e)}</a><button type="button" data-action="copy" data-copy="${esc(e)}" data-label="E-mail" class="shrink-0 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer">Copiar</button></div>`).join(""):`<p class="text-[var(--muted-foreground)]">E-mail não confirmado</p>`}</div></div></div>
<div class="space-y-1.5"><h2 class="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">Sites e links</h2>${sites.length?`<div class="flex flex-wrap gap-2">${sites.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="glass-subtle inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-[var(--link)] hover:underline break-all">${esc(u.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,""))} ${extSvg()}</a>`).join("")}</div>`:`<p class="text-[var(--muted-foreground)]">Nenhum link cadastrado</p>`}</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-3"><div class="glass-subtle p-3.5 rounded-xl space-y-1"><h2 class="text-xs font-semibold text-[var(--muted-foreground)]">Evidência técnica / produto</h2><p class="leading-relaxed">${esc(s.evidencia||"—")}</p></div><div class="glass-subtle p-3.5 rounded-xl space-y-1"><h2 class="text-xs font-semibold text-[var(--muted-foreground)]">Observações de validação</h2><p class="leading-relaxed">${esc(s.observacoes||"—")}</p></div></div>
<div class="space-y-1.5 pt-1"><label for="detail-notes" class="block text-xs font-semibold text-[var(--muted-foreground)]">Minhas anotações de follow-up</label><textarea id="detail-notes" rows="2" placeholder="Registre contato comercial, preço por m², prazo, resposta de e-mail..." class="glass-input w-full px-3 py-2 rounded-xl text-sm placeholder:text-[var(--placeholder)]">${esc(s.notas||"")}</textarea></div>`;
$("detail-status-select").addEventListener("change",e=>{s.status=e.target.value;saveSuppliers();render();showToast(`Status: ${STATUS_LABELS[s.status]}`)});
$("detail-notes").addEventListener("input",e=>{s.notas=e.target.value;saveSuppliers()});
if(!els.detailDialog.open)els.detailDialog.showModal();
}

const updateDdiHint=()=>{const m=COUNTRY_META[els.fPais.value.trim()];els.fDdiHint.textContent=m?`DDI ${m.ddi}`:""};
els.fPais.addEventListener("input",updateDdiHint);
function openForm(id=null){
const ex=id?state.suppliers.find(s=>s.id===id):null;
els.formTitle.textContent=ex?"Editar fornecedor":"Novo fornecedor";
$("f-id").value=ex?ex.id:"";$("f-empresa").value=ex?.empresa||"";$("f-produto").value=ex?.produto||"";els.fContinente.value=ex?.continente||"América do Sul";$("f-regiao").value=ex?.regiao||"";els.fPais.value=ex?.pais||"";$("f-classificacao").value=ex?.classificacao||"Fabricante";$("f-cidade").value=ex?.cidade||"";$("f-endereco").value=ex?.endereco||"";$("f-telefone").value=ex?.telefone||"";$("f-email").value=ex?.email||"";$("f-site").value=ex?.site||"";$("f-evidencia").value=ex?.evidencia||"";$("f-observacoes").value=ex?.observacoes||"";
els.fDeleteBtn.classList.toggle("hidden",!ex);updateDdiHint();
if(els.detailDialog.open)els.detailDialog.close();els.formDialog.showModal();$("f-empresa").focus();
}
function exportCsv(){
const list=getList(),h=["Continente","Sub-região","País","Empresa","Classificação","Produto / sistema","Cidade / região","Endereço","Telefone / WhatsApp","E-mail","Site / links","Evidência técnica / produto","Observações de validação","Status","Favorito","Arquivado","Notas"];
const cell=v=>`"${String(v??"").replace(/"/g,'""')}"`;
const lines=[h.map(cell).join(","),...list.map(s=>[s.continente,s.regiao,s.pais,s.empresa,s.classificacao,s.produto,s.cidade,s.endereco,s.telefone,s.email,s.site,s.evidencia,s.observacoes,STATUS_LABELS[s.status||"pendente"],s.favorito?"Sim":"Não",s.arquivado?"Sim":"Não",s.notas].map(cell).join(","))];
const blob=new Blob(["\uFEFF"+lines.join("\n")],{type:"text/csv;charset=utf-8;"}),u=URL.createObjectURL(blob),a=document.createElement("a");
a.href=u;a.download="fornecedores-eps-scip-global.csv";a.click();URL.revokeObjectURL(u);showToast(`CSV exportado (${list.length})`);
}
function onAction(e){
const b=e.target.closest("[data-action]");if(!b)return;
const a=b.dataset.action,id=b.dataset.id;
if(a==="open")openDetail(id);
else if(a==="copy")copyText(b.dataset.copy,b.dataset.label||"Texto");
else if(a==="toggle-fav"){const s=state.suppliers.find(x=>x.id===id);if(!s)return;s.favorito=!s.favorito;saveSuppliers();render();showToast(s.favorito?"Favoritado":"Removido dos favoritos")}
else if(a==="cycle-status"){const s=state.suppliers.find(x=>x.id===id);if(!s)return;s.status=STATUS_CYCLE[(STATUS_CYCLE.indexOf(s.status||"pendente")+1)%STATUS_CYCLE.length];saveSuppliers();render();showToast(`${s.empresa}: ${STATUS_LABELS[s.status]}`)}
else if(a==="toggle-archive")toggleArchive(id);
else if(a==="delete")askDelete(id);
}

els.viewCards.addEventListener("click",onAction);els.tbody.addEventListener("click",onAction);els.detailBody.addEventListener("click",onAction);
els.btnScopeActive.addEventListener("click",()=>{state.scope="active";render();closeMobileDrawer()});
els.btnScopeArchived.addEventListener("click",()=>{state.scope="archived";render();closeMobileDrawer()});
els.sidebarContinents.addEventListener("click",e=>{const b=e.target.closest("[data-continent]");if(!b)return;state.continente=b.dataset.continent;render();if(state.view==="map")flyToContinent(state.continente);closeMobileDrawer()});
els.sidebarStatuses.addEventListener("click",e=>{const b=e.target.closest("[data-status]");if(!b)return;state.status=b.dataset.status;render();closeMobileDrawer()});
els.filterCountry.addEventListener("change",e=>{state.pais=e.target.value;render();if(state.view==="map"&&state.pais){const m=getMeta(state.pais);if(typeof m.lat==="number")flyToLonLat(m.lng,m.lat,5)}});
els.filterClass.addEventListener("change",e=>{state.classGroup=e.target.value;render()});
els.filterFavorites.addEventListener("change",e=>{state.favoritesOnly=e.target.checked;render()});
els.searchInput.addEventListener("input",e=>{state.search=e.target.value;render()});
els.activeChips.addEventListener("click",e=>{const b=e.target.closest("[data-clear-chip]");if(!b)return;const k=b.dataset.clearChip;if(k==="favoritesOnly"){state.favoritesOnly=false;els.filterFavorites.checked=false}else{state[k]="";if(k==="classGroup")els.filterClass.value=""}render();if(state.view==="map"&&k==="continente")flyToContinent("")});
function clearFilters(){state.search="";state.continente="";state.pais="";state.classGroup="";state.status="";state.favoritesOnly=false;els.searchInput.value="";els.filterClass.value="";els.filterFavorites.checked=false;render();if(state.view==="map")animateMapTo(0,0,1)}
els.btnClearFilters.addEventListener("click",clearFilters);els.btnEmptyReset.addEventListener("click",clearFilters);
const setView=m=>{state.view=m;try{localStorage.setItem(VIEW_KEY,m)}catch(_){}if(m==="map"&&location.hash!=="#mapa")history.replaceState(null,"","#mapa");else if(m!=="map"&&location.hash==="#mapa")history.replaceState(null,"",location.pathname+location.search);render()};
els.btnViewCard.addEventListener("click",()=>setView("card"));els.btnViewList.addEventListener("click",()=>setView("list"));els.btnViewMap.addEventListener("click",()=>setView("map"));
els.btnAdd.addEventListener("click",()=>openForm(null));els.btnExport.addEventListener("click",exportCsv);
els.detailFavBtn.addEventListener("click",()=>{const s=state.suppliers.find(x=>x.id===state.activeDetailId);if(!s)return;s.favorito=!s.favorito;saveSuppliers();els.detailFavBtn.innerHTML=starSvg(s.favorito);els.detailFavBtn.classList.toggle("text-[var(--warning)]",!!s.favorito);render()});
els.detailArchiveBtn.addEventListener("click",()=>{if(state.activeDetailId)toggleArchive(state.activeDetailId)});
els.detailDeleteBtn.addEventListener("click",()=>{if(state.activeDetailId)askDelete(state.activeDetailId)});
els.detailEditBtn.addEventListener("click",()=>{if(state.activeDetailId)openForm(state.activeDetailId)});
els.fCancelBtn.addEventListener("click",()=>els.formDialog.close("cancel"));
els.supplierForm.addEventListener("submit",e=>{e.preventDefault();const id=$("f-id").value,cont=els.fContinente.value.trim(),reg=$("f-regiao").value.trim()||cont,pais=els.fPais.value.trim(),cm=COUNTRY_META[pais],p={continente:cont,regiao:reg,pais,empresa:$("f-empresa").value.trim(),classificacao:$("f-classificacao").value.trim(),produto:$("f-produto").value.trim(),cidade:$("f-cidade").value.trim(),endereco:$("f-endereco").value.trim(),telefone:$("f-telefone").value.trim(),email:$("f-email").value.trim(),site:$("f-site").value.trim(),evidencia:$("f-evidencia").value.trim(),observacoes:$("f-observacoes").value.trim()};if(id){const i=state.suppliers.findIndex(s=>s.id===id);if(i!==-1){state.suppliers[i]=enrichCoords({...state.suppliers[i],...p});showToast("Fornecedor atualizado")}}else{state.suppliers.unshift(enrichCoords({id:"sup-"+Date.now(),order:0,...p,lat:cm?.lat,lng:cm?.lng,status:"pendente",favorito:false,arquivado:false,notas:""}));state.scope="active";showToast("Fornecedor adicionado")}saveSuppliers();render();els.formDialog.close("saved")});
els.fDeleteBtn.addEventListener("click",()=>{const id=$("f-id").value;if(id)askDelete(id)});
els.btnResetData.addEventListener("click",()=>{state.suppliers=structuredClone(INITIAL_SUPPLIERS);state.scope="active";saveSuppliers();clearFilters();showToast("Base global restaurada (93)")});

for(const d of[els.detailDialog,els.formDialog,els.settingsDialog])d.addEventListener("close",()=>{d.returnValue=""});
if(!("closedBy"in HTMLDialogElement.prototype)){const out=(e,d)=>{const r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};for(const d of document.querySelectorAll('dialog[closedby="any"]')){let p=false;d.addEventListener("pointerdown",e=>{p=out(e,d)});d.addEventListener("pointerup",e=>{if(p&&out(e,d))d.close()})}}

const desktopMq=window.matchMedia("(min-width: 1024px)");
function syncSidebarRole(){if(desktopMq.matches){if(els.drawer.hasAttribute("aria-modal")){try{els.drawer.hidePopover?.()}catch(_){}els.main.inert=false;els.drawer.removeAttribute("aria-modal");els.drawerOpen.setAttribute("aria-expanded","false")}els.drawer.removeAttribute("role");els.drawer.removeAttribute("popover")}else{els.drawer.setAttribute("popover","manual");els.drawer.setAttribute("role","dialog")}}
desktopMq.addEventListener("change",syncSidebarRole);syncSidebarRole();
async function openDrawer(){if(desktopMq.matches)return;els.drawer.showPopover?.();els.main.inert=true;els.drawer.setAttribute("aria-modal","true");els.drawerOpen.setAttribute("aria-expanded","true");if(!CSS.supports("scroll-initial-target","nearest")){els.drawerScroller.scrollTo({left:els.drawerScroller.offsetWidth,behavior:"instant"});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}els.drawerScroller.scrollTo({left:0,behavior:"auto"})}
const closeDrawer=()=>{if(!desktopMq.matches&&els.drawer.hasAttribute("aria-modal"))els.drawerScroller.scrollTo({left:els.drawerScroller.offsetWidth,behavior:"auto"})};
const closeMobileDrawer=()=>{if(!desktopMq.matches&&els.drawer.hasAttribute("aria-modal"))closeDrawer()};
function onDrawerClosed(){if(!els.drawer.hasAttribute("aria-modal"))return;try{els.drawer.hidePopover?.()}catch(_){}els.main.inert=false;els.drawer.removeAttribute("aria-modal");els.drawerOpen.setAttribute("aria-expanded","false");els.drawerOpen.focus()}
const vt=1/Math.max(window.innerWidth,320);
new IntersectionObserver(es=>{if(desktopMq.matches)return;const e=es.at(-1);if(e.intersectionRatio<vt)onDrawerClosed();if(e.intersectionRatio===1)els.drawerOpen.setAttribute("aria-expanded","true")},{root:els.drawer,threshold:[vt,1]}).observe(els.drawerSheet);
if(!CSS.supports("animation-timeline: scroll()")){els.drawerScroller.addEventListener("scroll",()=>{if(desktopMq.matches||!els.drawerSheet.offsetWidth)return;els.drawer.style.setProperty("--drawer-backdrop",Math.max(0,Math.min(1,1-els.drawerScroller.scrollLeft/els.drawerSheet.offsetWidth)))})}
els.drawerOpen.addEventListener("click",openDrawer);els.drawerClose.addEventListener("click",closeDrawer);
els.drawer.addEventListener("click",e=>{if(!desktopMq.matches&&!els.drawerSheet.contains(e.target))closeDrawer()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&els.drawer.hasAttribute("aria-modal"))closeDrawer()});

initSettingsUi();
render();

return { selectSupplier: (id) => showMapPreview(id) };
}
