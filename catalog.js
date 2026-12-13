// ButterFix — catalogue partagé et moteur de compatibilité.
// Utilisé par index.html, configurateur.html et catalogue.html.
// En navigateur : window.BF. En Node (tests) : module.exports.
// Les prix sont des ordres de grandeur indicatifs (voir BF.META).
(function(root){
var window=root;

// Catalogue ButterFix. Prix indicatifs en euros (à ajuster), scores = estimations relatives.
// CPU : 100 = Ryzen 7 9800X3D en jeu. GPU : 100 = RTX 5090.
// Le dépôt ne contient pas de photos produits : l’interface n’en affiche pas.
function C(sock,rows){return rows.map(function(r,i){return{id:'c'+sock+i,n:r[0],p:r[1],w:r[2],s:r[3],sock:sock,sp:sock+' · '+r[4]+' cœurs'}})}
function G(brand,grp,rows){return rows.map(function(r,i){return{id:'g'+grp.replace(/\W/g,'')+i,n:brand+' '+r[0],p:r[1],w:r[2],s:r[3],len:r[4],g:grp,sp:r[5]}})}
function R(type,rows){return rows.map(function(r,i){return{id:'r'+type+i,n:r[0]+' '+type,p:r[1],w:r[2],type:type,g:type,sp:'Kit double canal'}})}
function M(rows){return rows.map(function(r,i){return{id:'mx'+i,n:r[0],p:r[1],w:r[2],sock:r[3],ram:r[4],form:r[5],sp:r[3]+' · '+r[4]+' · '+({ATX:'ATX',mATX:'Micro-ATX',ITX:'Mini-ITX',EATX:'E-ATX'})[r[5]]}})}

window.CAT={
cpu:[].concat(
C('AM4',[['Ryzen 5 3600',90,65,36,6],['Ryzen 5 3600X',100,95,38,6],['Ryzen 7 3700X',120,65,40,8],['Ryzen 7 3800X',130,105,41,8],['Ryzen 9 3900X',180,105,44,12],['Ryzen 9 3950X',250,105,46,16],
['Ryzen 5 5500',100,65,44,6],['Ryzen 5 5600',125,65,50,6],['Ryzen 5 5600X',150,65,52,6],['Ryzen 5 5600GT',140,65,50,6],['Ryzen 7 5700X',190,65,55,8],['Ryzen 7 5700X3D',275,105,70,8],['Ryzen 7 5800X',200,105,58,8],['Ryzen 7 5800X3D',375,105,76,8],['Ryzen 9 5900X',290,105,60,12],['Ryzen 9 5950X',415,105,62,16]]),
C('AM5',[['Ryzen 5 7500F',180,65,60,6],['Ryzen 5 7600',195,65,62,6],['Ryzen 5 7600X',190,105,66,6],['Ryzen 7 7700',210,65,70,8],['Ryzen 7 7700X',270,105,72,8],['Ryzen 7 7800X3D',420,120,88,8],['Ryzen 9 7900',350,65,70,12],['Ryzen 9 7900X',340,170,72,12],['Ryzen 9 7900X3D',420,120,84,12],['Ryzen 9 7950X',520,170,76,16],['Ryzen 9 7950X3D',550,120,90,16],
['Ryzen 5 8600G',180,65,56,6],['Ryzen 7 8700G',270,65,66,8],
['Ryzen 5 9600X',220,65,70,6],['Ryzen 7 9700X',250,65,76,8],['Ryzen 7 9800X3D',470,120,100,8],['Ryzen 7 9850X3D',520,120,104,8],['Ryzen 9 9900X',380,120,76,12],['Ryzen 9 9900X3D',560,120,92,12],['Ryzen 9 9950X',520,170,80,16],['Ryzen 9 9950X3D',700,170,96,16]]),
C('LGA1200',[['Core i3-10100F',75,65,30,4],['Core i5-10400F',95,65,38,6],['Core i5-10600K',160,125,42,6],['Core i7-10700K',200,125,45,8],['Core i9-10900K',260,125,48,10],['Core i5-11400F',110,65,42,6],['Core i5-11600K',170,125,48,6],['Core i7-11700K',210,125,50,8],['Core i9-11900K',280,125,52,8]]),
C('LGA1700',[['Core i3-12100F',110,60,45,4],['Core i5-12400F',150,65,52,6],['Core i5-12600K',220,125,62,10],['Core i7-12700K',290,125,66,12],['Core i9-12900K',380,125,70,16],
['Core i5-13400F',180,65,58,10],['Core i5-13600K',280,125,74,14],['Core i7-13700K',340,125,80,16],['Core i9-13900K',450,125,86,24],
['Core i3-14100F',110,60,47,4],['Core i5-14400F',190,65,58,10],['Core i5-14600K',290,125,77,14],['Core i7-14700K',370,125,82,20],['Core i9-14900K',500,125,88,24]]),
C('LGA1851',[['Core Ultra 5 225F',160,65,66,10],['Core Ultra 5 245K',210,125,76,14],['Core Ultra 5 250K Plus',205,125,80,18],['Core Ultra 7 265K',310,125,82,20],['Core Ultra 7 270K Plus',295,125,86,24],['Core Ultra 9 285K',550,125,86,24]])
),
gpu:[].concat(
G('Nvidia','RTX 50',[['RTX 5050 8 Go',470,130,13,230,'8 Go GDDR6'],['RTX 5060 8 Go',640,145,21,240,'8 Go GDDR7 · DLSS 4'],['RTX 5060 Ti 8 Go',700,180,26,245,'8 Go GDDR7'],['RTX 5060 Ti 16 Go',960,180,27,245,'16 Go GDDR7'],['RTX 5070 12 Go',1120,250,37,300,'12 Go GDDR7'],['RTX 5070 Ti 16 Go',1700,300,50,320,'16 Go GDDR7'],['RTX 5080 16 Go',2160,360,58,330,'16 Go GDDR7'],['RTX 5090 32 Go',9200,575,100,336,'32 Go GDDR7 · 4K extrême']]),
G('Nvidia','RTX 40',[['RTX 4060 8 Go',300,115,18,245,'8 Go · DLSS 3'],['RTX 4060 Ti 8 Go',380,160,23,250,'8 Go'],['RTX 4070 12 Go',520,200,30,260,'12 Go'],['RTX 4070 Super 12 Go',620,220,36,300,'12 Go · 1440p'],['RTX 4070 Ti 12 Go',750,285,41,310,'12 Go'],['RTX 4070 Ti Super 16 Go',850,285,47,310,'16 Go'],['RTX 4080 16 Go',1000,320,53,310,'16 Go'],['RTX 4080 Super 16 Go',1100,320,54,310,'16 Go'],['RTX 4090 24 Go',2000,450,74,336,'24 Go · 4K']]),
G('Nvidia','RTX 30',[['RTX 3050 8 Go',230,130,10,240,'8 Go'],['RTX 3060 12 Go',280,170,15,240,'12 Go · 1080p'],['RTX 3060 Ti 8 Go',330,200,21,240,'8 Go'],['RTX 3070 8 Go',380,220,24,250,'8 Go'],['RTX 3070 Ti 8 Go',420,290,26,270,'8 Go'],['RTX 3080 10 Go',500,320,34,285,'10 Go'],['RTX 3080 Ti 12 Go',600,350,39,285,'12 Go'],['RTX 3090 24 Go',800,350,40,313,'24 Go'],['RTX 3090 Ti 24 Go',900,450,45,330,'24 Go']]),
G('Nvidia','RTX 20',[['RTX 2060 6 Go',190,160,12,230,'6 Go'],['RTX 2060 Super 8 Go',230,175,14,230,'8 Go'],['RTX 2070 8 Go',260,175,15,230,'8 Go'],['RTX 2070 Super 8 Go',300,215,17,250,'8 Go'],['RTX 2080 8 Go',330,215,19,265,'8 Go'],['RTX 2080 Super 8 Go',360,250,20,265,'8 Go'],['RTX 2080 Ti 11 Go',500,250,24,270,'11 Go']]),
G('Nvidia','GTX 16',[['GTX 1650 4 Go',150,75,6,170,'4 Go · entrée de gamme'],['GTX 1650 Super 4 Go',160,100,8,200,'4 Go'],['GTX 1660 6 Go',170,120,8,230,'6 Go'],['GTX 1660 Super 6 Go',190,125,9,230,'6 Go'],['GTX 1660 Ti 6 Go',210,120,9,230,'6 Go']]),
G('AMD','RX 9000',[['Radeon RX 9060 XT 8 Go',600,150,25,250,'8 Go GDDR6'],['Radeon RX 9060 XT 16 Go',900,160,26,250,'16 Go GDDR6'],['Radeon RX 9070 GRE 12 Go',930,220,32,290,'12 Go GDDR6'],['Radeon RX 9070 16 Go',1000,220,40,300,'16 Go GDDR6'],['Radeon RX 9070 XT 16 Go',1100,304,47,320,'16 Go · 1440p/4K']]),
G('AMD','RX 7000',[['Radeon RX 7600 8 Go',560,165,17,240,'8 Go'],['Radeon RX 7600 XT 16 Go',690,190,20,270,'16 Go'],['Radeon RX 7700 XT 12 Go',830,245,29,280,'12 Go'],['Radeon RX 7800 XT 16 Go',960,263,34,267,'16 Go · qualité/prix'],['Radeon RX 7900 GRE 16 Go',1030,260,38,280,'16 Go'],['Radeon RX 7900 XT 20 Go',1230,315,44,320,'20 Go'],['Radeon RX 7900 XTX 24 Go',1480,355,52,287,'24 Go']]),
G('AMD','RX 6000',[['Radeon RX 6400 4 Go',150,53,3,170,'4 Go · sans alim. PCIe'],['Radeon RX 6500 XT 4 Go',150,107,5,190,'4 Go'],['Radeon RX 6600 8 Go',200,132,14,240,'8 Go'],['Radeon RX 6600 XT 8 Go',230,160,16,240,'8 Go'],['Radeon RX 6650 XT 8 Go',250,180,17,240,'8 Go'],['Radeon RX 6700 XT 12 Go',300,230,22,267,'12 Go'],['Radeon RX 6750 XT 12 Go',340,250,24,267,'12 Go'],['Radeon RX 6800 16 Go',380,250,28,267,'16 Go'],['Radeon RX 6800 XT 16 Go',450,300,33,267,'16 Go'],['Radeon RX 6900 XT 16 Go',520,300,35,267,'16 Go'],['Radeon RX 6950 XT 16 Go',600,335,38,267,'16 Go']]),
G('AMD','RX 5000',[['Radeon RX 5500 XT 8 Go',160,130,7,240,'8 Go'],['Radeon RX 5600 XT 6 Go',190,150,12,240,'6 Go'],['Radeon RX 5700 8 Go',220,180,13,240,'8 Go'],['Radeon RX 5700 XT 8 Go',250,225,15,265,'8 Go']]),
G('AMD','RX 500',[['Radeon RX 580 8 Go',120,185,6,240,'8 Go · entrée de gamme'],['Radeon RX 590 8 Go',140,225,7,245,'8 Go'] ])
),
ram:[].concat(
R('DDR4',[['16 Go (2×8) 2666 MHz',95,15],['16 Go (2×8) 3000 MHz',100,15],['16 Go (2×8) 3200 MHz',120,15],['16 Go (2×8) 3600 MHz',130,15],['32 Go (2×16) 2666 MHz',200,15],['32 Go (2×16) 3200 MHz',260,15],['32 Go (2×16) 3600 MHz',280,15],['64 Go (2×32) 3200 MHz',520,20]]),
R('DDR5',[['16 Go (2×8) 5200 MHz',280,15],['16 Go (2×8) 5600 MHz',300,15],['16 Go (2×8) 6000 MHz',340,15],['32 Go (2×16) 5200 MHz',520,15],['32 Go (2×16) 5600 MHz',620,15],['32 Go (2×16) 6000 MHz CL30',600,15],['32 Go (2×16) 6400 MHz',660,15],['64 Go (2×32) 5600 MHz',1200,20],['64 Go (2×32) 6000 MHz',1250,20],['64 Go (2×32) 6400 MHz',1300,20],['96 Go (2×48) 6000 MHz',1750,20],['128 Go (4×32) 5600 MHz',2400,25]])
),
// Cartes mères ajoutées (en plus de celles déjà dans le configurateur)
mb:M([['Carte mère B450 · ATX',95,25,'AM4','DDR4','ATX'],['Carte mère B550 · ATX',130,25,'AM4','DDR4','ATX'],['Carte mère X570 · ATX',180,30,'AM4','DDR4','ATX'],['Carte mère H510M · Micro-ATX',70,20,'LGA1200','DDR4','mATX'],['Carte mère B560M · Micro-ATX',100,20,'LGA1200','DDR4','mATX'],['Carte mère H610M DDR4 · Micro-ATX',85,20,'LGA1700','DDR4','mATX'],['Carte mère B760M DDR4 · Micro-ATX',115,20,'LGA1700','DDR4','mATX'],['Carte mère B760 DDR5 · ATX',165,25,'LGA1700','DDR5','ATX'],['Carte mère Z690 DDR5 · ATX',220,30,'LGA1700','DDR5','ATX'],
['Carte mère Z790 DDR5 · ATX',265,35,'LGA1700','DDR5','ATX'],['Carte mère B650 · ATX',220,30,'AM5','DDR5','ATX'],['Carte mère B840 · Micro-ATX',140,25,'AM5','DDR5','mATX'],['Carte mère B850 · ATX',260,30,'AM5','DDR5','ATX'],['Carte mère X870E · ATX',450,35,'AM5','DDR5','ATX'],
['Carte mère B860 · ATX',230,30,'LGA1851','DDR5','ATX'],
['Carte mère A320M · Micro-ATX',55,20,'AM4','DDR4','mATX'],['Carte mère A520M · Micro-ATX',70,20,'AM4','DDR4','mATX'],['Carte mère B450M · Micro-ATX',85,20,'AM4','DDR4','mATX'],['Carte mère B450I · Mini-ITX',110,20,'AM4','DDR4','ITX'],['Carte mère B550M · Micro-ATX',105,25,'AM4','DDR4','mATX'],['Carte mère B550I · Mini-ITX',150,25,'AM4','DDR4','ITX'],['Carte mère X470 · ATX',130,28,'AM4','DDR4','ATX'],['Carte mère X570I · Mini-ITX',240,30,'AM4','DDR4','ITX'],
['Carte mère A620M · Micro-ATX',130,25,'AM5','DDR5','mATX'],['Carte mère A620 · ATX',140,25,'AM5','DDR5','ATX'],['Carte mère B650M · Micro-ATX',155,28,'AM5','DDR5','mATX'],['Carte mère B650E · ATX',240,30,'AM5','DDR5','ATX'],['Carte mère B650I · Mini-ITX',250,30,'AM5','DDR5','ITX'],['Carte mère B850M · Micro-ATX',220,28,'AM5','DDR5','mATX'],['Carte mère B850I · Mini-ITX',290,30,'AM5','DDR5','ITX'],['Carte mère X670 · ATX',280,32,'AM5','DDR5','ATX'],['Carte mère X670E · ATX',360,35,'AM5','DDR5','ATX'],['Carte mère X870 · ATX',300,32,'AM5','DDR5','ATX'],['Carte mère X870I · Mini-ITX',420,32,'AM5','DDR5','ITX'],['Carte mère X870E · E-ATX',650,40,'AM5','DDR5','EATX'],
['Carte mère H410M · Micro-ATX',60,20,'LGA1200','DDR4','mATX'],['Carte mère B460M · Micro-ATX',85,20,'LGA1200','DDR4','mATX'],['Carte mère H470 · ATX',110,22,'LGA1200','DDR4','ATX'],['Carte mère B560 · ATX',110,25,'LGA1200','DDR4','ATX'],['Carte mère Z490 · ATX',150,30,'LGA1200','DDR4','ATX'],['Carte mère Z590 · ATX',180,32,'LGA1200','DDR4','ATX'],
['Carte mère B660M DDR4 · Micro-ATX',115,22,'LGA1700','DDR4','mATX'],['Carte mère B660 DDR4 · ATX',135,25,'LGA1700','DDR4','ATX'],['Carte mère B760 DDR4 · ATX',150,25,'LGA1700','DDR4','ATX'],['Carte mère Z690 DDR4 · ATX',210,30,'LGA1700','DDR4','ATX'],['Carte mère Z790 DDR4 · ATX',230,32,'LGA1700','DDR4','ATX'],['Carte mère H610M DDR5 · Micro-ATX',105,20,'LGA1700','DDR5','mATX'],['Carte mère B660M DDR5 · Micro-ATX',140,22,'LGA1700','DDR5','mATX'],['Carte mère B660 DDR5 · ATX',160,25,'LGA1700','DDR5','ATX'],['Carte mère B760M DDR5 · Micro-ATX',140,22,'LGA1700','DDR5','mATX'],['Carte mère B760I DDR5 · Mini-ITX',210,25,'LGA1700','DDR5','ITX'],['Carte mère Z790I DDR5 · Mini-ITX',350,32,'LGA1700','DDR5','ITX'],
['Carte mère H810M · Micro-ATX',140,22,'LGA1851','DDR5','mATX'],['Carte mère B860M · Micro-ATX',180,25,'LGA1851','DDR5','mATX'],['Carte mère B860I · Mini-ITX',270,25,'LGA1851','DDR5','ITX'],['Carte mère Z890M · Micro-ATX',320,32,'LGA1851','DDR5','mATX'],['Carte mère Z890I · Mini-ITX',400,32,'LGA1851','DDR5','ITX'],['Carte mère Z890 · E-ATX',650,40,'LGA1851','DDR5','EATX'],['Carte mère Z890 · ATX',380,35,'LGA1851','DDR5','ATX']])
};

var k=0;
function ST(g,lab,w,sp,rows){return rows.map(function(r){return{id:'st'+(k++),n:lab+' '+r[0],cap:r[0],p:r[1],w:w,g:g,sp:sp}})}
CAT.sto=[].concat(
ST('HDD','HDD 3,5"',8,'3,5" · 7200 tr/min',[['1 To',90],['2 To',150],['4 To',210],['8 To',330]]),
ST('SSD SATA','SSD SATA 2,5"',3,'2,5" · SATA 6 Gb/s',[['500 Go',90],['1 To',220],['2 To',420],['4 To',780]]),
ST('SSD NVMe M.2','SSD NVMe PCIe 4.0',6,'M.2 NVMe · PCIe 4.0',[['500 Go',130],['1 To',240],['2 To',420],['4 To',800]]),
ST('SSD NVMe M.2','SSD NVMe PCIe 5.0',8,'M.2 NVMe · PCIe 5.0',[['1 To',250],['2 To',470],['4 To',900]]));
function CO(g,rows){return rows.map(function(r){return{id:'cl'+(k++),n:r[0],p:r[1],w:r[2],max:r[3],h:r[4],g:g,sp:r[5]}})}
CAT.cool=[].concat(
CO('Ventirad simple tour',[['Ventirad d’origine (fourni avec le processeur)',0,4,65,70,'65 W · 70 mm'],['Deepcool AK400',27,5,220,155,'220 W · 155 mm'],['Arctic Freezer 36',38,5,200,159,'200 W · 159 mm'],['Noctua NH-U12S',75,5,200,158,'200 W · 158 mm'],['Thermalright Assassin X 120 R SE',25,5,180,148,'180 W · 148 mm']]),
CO('Ventirad double tour',[['Thermalright Peerless Assassin 120 SE',45,6,260,155,'260 W · 155 mm'],['Deepcool AK620',65,6,260,160,'260 W · 160 mm'],['Scythe Fuma 3',55,6,250,154,'250 W · 154 mm'],['be quiet! Dark Rock Pro 5',110,6,270,168,'270 W · 168 mm'],['Noctua NH-D15 G2',135,6,300,168,'300 W · 168 mm']]),
CO('Ventirad low-profile',[['Thermalright AXP90-X47',22,4,90,47,'90 W · 47 mm'],['Thermalright AXP120-X67',30,4,120,67,'120 W · 67 mm'],['Noctua NH-L9x65',55,4,95,65,'95 W · 65 mm'],['Noctua NH-L12S',70,5,130,70,'130 W · 70 mm']]));
[[120,70,150],[240,120,250],[280,150,280],[360,180,320],[420,220,350]].forEach(function(a){CAT.cool.push({id:'cl'+(k++),n:'Watercooling AIO '+a[0]+' mm',p:a[1],w:15,max:a[2],rad:a[0],g:'AIO '+a[0]+' mm',sp:'Radiateur '+a[0]+' mm · '+a[2]+' W'})});
[[280,350],[360,420],[420,500]].forEach(function(a){CAT.cool.push({id:'cl'+(k++),n:'Kit watercooling custom '+a[0]+' mm',p:a[1],w:25,max:400,rad:a[0],g:'Watercooling custom',sp:'Boucle personnalisée · radiateur '+a[0]+' mm'})});
function CO2(g,rows){return rows.map(function(r){return{id:'cl'+(k++),n:r[0],p:r[1],w:5,max:r[2],h:r[3],g:g,sp:r[2]+' W · '+r[3]+' mm'}})}
CAT.cool=CAT.cool.concat(
CO2('Ventirad simple tour',[['Deepcool AG400',25,180,150],['Deepcool AK500',50,240,164],['Thermalright Assassin King 120 SE',28,200,148],['Arctic Freezer 36 A-RGB',42,210,159],['Arctic Freezer 34 eSports DUO',35,210,157],['Cooler Master Hyper 212 Black Edition',33,180,159],['Cooler Master Hyper 212 Halo',38,180,159],['Noctua NH-U12A',115,220,158],['Noctua NH-U12S Redux',48,180,158],['Noctua NH-U9S',70,170,125],['be quiet! Pure Rock 2',38,150,155],['Scythe Mugen 6',48,200,154],['Endorfy Fera 5',27,150,154]]),
CO2('Ventirad double tour',[['Thermalright Phantom Spirit 120 SE',45,260,155],['Thermalright Silver Soul 135',40,230,135],['Deepcool AK620 Zero Dark',68,260,160],['Deepcool Assassin IV',100,280,164],['Noctua NH-D15 chromax.black',120,250,165],['Noctua NH-D15S',110,200,160],['be quiet! Dark Rock Elite',115,280,168],['be quiet! Dark Rock Pro 4',90,250,163],['Corsair A115',105,270,164],['Corsair A500',70,250,167],['Endorfy Fortis 5',45,230,155],['Scythe Fuma 2 Rev.B',50,220,153]]),
CO2('Ventirad low-profile',[['Noctua NH-L9i-17xx (Intel)',55,95,37],['Noctua NH-L9a-AM5 (AMD)',58,95,37],['Noctua NH-L12 Ghost S1',80,130,70],['Thermalright AXP90-X36',20,70,36],['Thermalright AXP90-X53',25,100,53],['be quiet! Shadow Rock LP',45,130,75],['Scythe Big Shuriken 3',45,100,69],['ID-Cooling IS-40X V3',18,130,40],['ID-Cooling IS-50X',22,130,50]]));
var GO=['Ventirad simple tour','Ventirad double tour','Ventirad low-profile'];
CAT.cool.forEach(function(x,i){x.o=GO.indexOf(x.g)<0?9:GO.indexOf(x.g);x.i=i});
CAT.cool.sort(function(a,b){return a.o-b.o||a.i-b.i});
function CS(g,forms,rows){return rows.map(function(r){return{id:'cs'+(k++),n:r[0],p:r[1],w:10,forms:forms,gpuMax:r[2],cpuH:r[3],rads:r[4]?r[4].split(',').map(Number):[],psu:r[5].split(','),g:g,sp:g+' · GPU '+r[2]+' mm max'}})}
CAT['case']=[].concat(
CS('Mini-ITX',['ITX'],[['Cooler Master NR200P',105,330,155,'240,280','SFX'],['Fractal Design Ridge',130,335,70,'','SFX']]),
CS('Micro-ATX',['ITX','mATX'],[['Cooler Master MasterBox Q300L',60,360,159,'240','ATX'],['Fractal Design Pop Mini Air',80,405,170,'240,280','ATX']]),
CS('ATX moyen tour',['ITX','mATX','ATX'],[['NZXT H5 Flow',85,365,165,'120,240,280','ATX'],['Corsair 4000D Airflow',90,360,170,'120,240,280,360','ATX'],['Lian Li Lancool 216',115,392,180,'240,280,360','ATX'],['Fractal Design North',140,355,170,'240,280,360','ATX'],['Lian Li O11 Dynamic EVO',165,420,167,'240,280,360','ATX'],['be quiet! Pure Base 500DX',100,369,190,'240,280,360','ATX']]),
CS('E-ATX grand tour',['ITX','mATX','ATX','EATX'],[['Corsair 7000D Airflow',250,450,190,'120,240,280,360,420','ATX'],['Fractal Design Meshify 2 XL',230,549,185,'240,280,360,420','ATX'],['Phanteks Enthoo Pro 2',160,503,195,'240,280,360,420','ATX']]));
CAT['case']=CAT['case'].concat(
CS('Mini-ITX',['ITX'],[['Lian Li A4-H2O',110,322,55,'240','SFX'],['Fractal Design Terra',200,322,77,'','SFX'],['Ssupd Meshlicious',150,336,70,'280','SFX'],['Lian Li Q58',90,320,67,'','SFX']]),
CS('Micro-ATX',['ITX','mATX'],[['Cooler Master NR400',55,346,166,'240','ATX'],['Thermaltake S100',60,330,170,'240','ATX'],['Lian Li Lancool 205M',60,365,163,'240,280','ATX'],['Deepcool CH360',90,320,180,'240,280','ATX']]),
CS('ATX moyen tour',['ITX','mATX','ATX'],[['Corsair 3000D Airflow',70,360,170,'240,280,360','ATX'],['Corsair 5000D Airflow',170,420,170,'120,240,280,360','ATX'],['Corsair iCUE 5000X RGB',200,420,170,'240,280,360','ATX'],['NZXT H6 Flow',130,365,163,'240,280,360','ATX'],['NZXT H7 Flow',140,400,185,'240,280,360','ATX'],['NZXT H9 Flow',190,435,167,'240,280,360','ATX'],['Lian Li Lancool 215',95,384,176,'240,280,360','ATX'],['Lian Li O11 Vision',150,422,167,'240,280,360','ATX'],['Fractal Design Meshify 2',160,467,185,'240,280,360,420','ATX'],['Fractal Design Torrent',200,461,188,'240,280,360,420','ATX'],['Fractal Design Pop Air',90,405,170,'240,280,360','ATX'],['Phanteks Eclipse G360A',80,400,162,'240,280,360','ATX'],['Phanteks NV5',110,440,185,'240,280,360','ATX'],['Montech Air 903 Max',70,400,170,'240,280,360','ATX'],['Deepcool CC560',45,370,163,'240,280,360','ATX'],['Deepcool CH510',80,380,175,'240,280,360','ATX'],['Cooler Master MasterBox TD500 Mesh',90,410,165,'240,280,360','ATX'],['Cooler Master HAF 500',110,410,167,'240,280,360','ATX'],['Hyte Y60',200,422,180,'240,280,360','ATX'],['Thermaltake View 270 Plus',90,360,160,'240,280','ATX']]),
CS('E-ATX grand tour',['ITX','mATX','ATX','EATX'],[['Lian Li O11 Dynamic XL',240,420,167,'240,280,360,420','ATX'],['Thermaltake Tower 900',230,400,190,'240,280,360,420','ATX'],['be quiet! Dark Base Pro 901',280,472,180,'240,280,360,420','ATX'],['Fractal Design Define 7 XL',250,491,185,'240,280,360,420','ATX'],['Cooler Master HAF 700',400,490,190,'240,280,360,420','ATX']]));
var GC=['Mini-ITX','Micro-ATX','ATX moyen tour','E-ATX grand tour'];
CAT['case'].forEach(function(x,i){x.o=GC.indexOf(x.g);x.i=i});
CAT['case'].sort(function(a,b){return a.o-b.o||a.i-b.i});
var PW={450:['Bronze'],550:['Bronze','Gold'],650:['Bronze','Gold'],750:['Bronze','Gold','Platinum'],850:['Gold','Platinum'],1000:['Gold','Platinum','Titanium'],1200:['Gold','Platinum','Titanium'],1600:['Platinum','Titanium']};
CAT.psu=[];Object.keys(PW).forEach(function(wt){PW[wt].forEach(function(c){CAT.psu.push({id:'ps'+wt+c,n:'Alimentation '+wt+' W 80+ '+c,p:Math.round((5+wt*.16)*({Bronze:.62,Gold:1,Platinum:1.15,Titanium:1.35})[c]),cap:+wt,g:wt+' W',g2:'80+ '+c,sp:'80+ '+c+' · '+wt+' W'})})});
// Vrais modèles de cartes mères par chipset (liste non exhaustive, noms à vérifier chez le revendeur)
var MBL={
'B450 · ATX':'MSI B450 TOMAHAWK MAX II|MSI B450 GAMING PLUS MAX|ASUS TUF GAMING B450-PLUS II|ASUS ROG STRIX B450-F GAMING II|Gigabyte B450 AORUS ELITE|Gigabyte B450 AORUS PRO|ASRock B450 Steel Legend|ASRock B450 Pro4',
'B450M · Micro-ATX':'MSI B450M PRO-VDH MAX|MSI B450M MORTAR MAX|ASUS PRIME B450M-A II|Gigabyte B450M DS3H|ASRock B450M Steel Legend|ASRock B450M Pro4',
'B550 · ATX':'MSI MAG B550 TOMAHAWK|MSI B550-A PRO|ASUS TUF GAMING B550-PLUS|ASUS ROG STRIX B550-F GAMING|Gigabyte B550 AORUS ELITE V2|Gigabyte B550 AORUS PRO|ASRock B550 Steel Legend|ASRock B550 Phantom Gaming 4',
'B550M · Micro-ATX':'MSI MAG B550M MORTAR|MSI B550M PRO-VDH WIFI|ASUS TUF GAMING B550M-PLUS|ASUS PRIME B550M-A|Gigabyte B550M DS3H|Gigabyte B550M AORUS ELITE|ASRock B550M Pro4|ASRock B550M Steel Legend',
'B550I · Mini-ITX':'ASUS ROG STRIX B550-I GAMING|Gigabyte B550I AORUS PRO AX|MSI MPG B550I GAMING EDGE WIFI|ASRock B550 Phantom Gaming-ITX/ax',
'X570 · ATX':'ASUS TUF GAMING X570-PLUS|ASUS ROG STRIX X570-E GAMING|Gigabyte X570 AORUS ELITE|Gigabyte X570 AORUS MASTER|MSI MPG X570 GAMING PLUS|MSI MEG X570 UNIFY|ASRock X570 Taichi|ASRock X570 Steel Legend',
'X470 · ATX':'MSI X470 GAMING PLUS MAX|ASUS TUF X470-PLUS GAMING|Gigabyte X470 AORUS GAMING 5 WIFI|ASRock X470 Master SLI',
'A520M · Micro-ATX':'ASUS PRIME A520M-K|MSI A520M-A PRO|Gigabyte A520M DS3H|ASRock A520M-HDV',
'A320M · Micro-ATX':'ASUS PRIME A320M-K|MSI A320M-A PRO|Gigabyte GA-A320M-S2H|ASRock A320M-HDV',
'A620M · Micro-ATX':'ASUS PRIME A620M-A|MSI PRO A620M-E|Gigabyte A620M GAMING X|Gigabyte A620M S2H|ASRock A620M-HDV/M.2|ASRock A620M Pro RS WiFi',
'A620 · ATX':'Gigabyte A620 AORUS ELITE AX',
'B650 · ATX':'MSI MAG B650 TOMAHAWK WIFI|MSI PRO B650-S WIFI|ASUS TUF GAMING B650-PLUS WIFI|ASUS ROG STRIX B650-A GAMING WIFI|Gigabyte B650 AORUS ELITE AX|Gigabyte B650 GAMING X AX|ASRock B650 Steel Legend WiFi|ASRock B650 PG Lightning',
'B650M · Micro-ATX':'MSI MAG B650M MORTAR WIFI|ASUS TUF GAMING B650M-PLUS WIFI|ASUS PRIME B650M-A WIFI II|Gigabyte B650M AORUS ELITE AX|Gigabyte B650M DS3H|ASRock B650M Pro RS WiFi|ASRock B650M PG Lightning',
'B650E · ATX':'ASUS ROG STRIX B650E-F GAMING WIFI|Gigabyte B650E AORUS ELITE X AX ICE|ASRock B650E Steel Legend WiFi|ASRock B650E PG Riptide WiFi',
'B650I · Mini-ITX':'ASUS ROG STRIX B650E-I GAMING WIFI|Gigabyte B650I AORUS ULTRA|MSI MPG B650I EDGE WIFI|ASRock B650E PG-ITX WiFi',
'B850 · ATX':'MSI MAG B850 TOMAHAWK WIFI|MSI PRO B850-P WIFI|ASUS TUF GAMING B850-PLUS WIFI|ASUS ROG STRIX B850-A GAMING WIFI|Gigabyte B850 AORUS ELITE WIFI7|ASRock B850 Steel Legend WiFi',
'B850M · Micro-ATX':'MSI MAG B850M MORTAR WIFI|ASUS TUF GAMING B850M-PLUS WIFI|ASUS PRIME B850M-A WIFI|Gigabyte B850M AORUS ELITE WIFI6E ICE|ASRock B850M Pro RS WiFi|ASRock B850M Steel Legend WiFi',
'X670 · ATX':'Gigabyte X670 AORUS ELITE AX|MSI PRO X670-P WIFI|ASUS PRIME X670-P WIFI',
'X670E · ATX':'ASUS ROG CROSSHAIR X670E HERO|ASUS ROG STRIX X670E-E GAMING WIFI|ASUS TUF GAMING X670E-PLUS WIFI|Gigabyte X670E AORUS MASTER|MSI MPG X670E CARBON WIFI|MSI MAG X670E TOMAHAWK WIFI|ASRock X670E Steel Legend',
'X870 · ATX':'ASUS TUF GAMING X870-PLUS WIFI|Gigabyte X870 AORUS ELITE WIFI7|MSI MAG X870 TOMAHAWK WIFI|ASRock X870 Steel Legend WiFi',
'X870E · ATX':'ASUS ROG STRIX X870E-E GAMING WIFI|ASUS ROG CROSSHAIR X870E HERO|Gigabyte X870E AORUS MASTER|MSI MPG X870E CARBON WIFI|ASRock X870E Nova WiFi',
'X870E · E-ATX':'ASRock X870E Taichi',
'X870I · Mini-ITX':'ASUS ROG STRIX X870-I GAMING WIFI|Gigabyte X870I AORUS PRO ICE|MSI MPG X870I EDGE TI WIFI',
'H610M DDR4 · Micro-ATX':'ASUS PRIME H610M-K D4|MSI PRO H610M-E DDR4|Gigabyte H610M S2H V2 DDR4|ASRock H610M-HDV/M.2',
'B660M DDR4 · Micro-ATX':'MSI MAG B660M MORTAR WIFI DDR4|ASUS TUF GAMING B660M-PLUS WIFI D4|ASUS PRIME B660M-A D4|Gigabyte B660M DS3H DDR4|Gigabyte B660M GAMING X DDR4|ASRock B660M Pro RS',
'B760M DDR4 · Micro-ATX':'MSI PRO B760M-P DDR4|MSI MAG B760M MORTAR WIFI DDR4|ASUS PRIME B760M-A WIFI D4|ASUS TUF GAMING B760M-PLUS WIFI D4|Gigabyte B760M DS3H DDR4|Gigabyte B760M GAMING X DDR4|ASRock B760M Pro RS D4',
'B760 DDR5 · ATX':'MSI MAG B760 TOMAHAWK WIFI|MSI PRO B760-P WIFI|ASUS TUF GAMING B760-PLUS WIFI|ASUS ROG STRIX B760-F GAMING WIFI|Gigabyte B760 AORUS ELITE AX|ASRock B760 Steel Legend WiFi',
'B760M DDR5 · Micro-ATX':'MSI MAG B760M MORTAR WIFI|ASUS TUF GAMING B760M-PLUS WIFI|ASUS PRIME B760M-A WIFI|Gigabyte B760M AORUS ELITE AX|ASRock B760M Pro RS WiFi',
'Z790 DDR5 · ATX':'ASUS ROG STRIX Z790-E GAMING WIFI|ASUS TUF GAMING Z790-PLUS WIFI|ASUS ROG MAXIMUS Z790 HERO|MSI MPG Z790 CARBON WIFI|MSI MAG Z790 TOMAHAWK WIFI|Gigabyte Z790 AORUS ELITE AX|Gigabyte Z790 AORUS MASTER|ASRock Z790 Steel Legend WiFi|ASRock Z790 PG Riptide',
'Z690 DDR5 · ATX':'ASUS ROG STRIX Z690-E GAMING WIFI|MSI MAG Z690 TOMAHAWK WIFI|Gigabyte Z690 AORUS ELITE AX|ASRock Z690 Steel Legend',
'B860 · ATX':'MSI MAG B860 TOMAHAWK WIFI|ASUS TUF GAMING B860-PLUS WIFI|ASUS ROG STRIX B860-F GAMING WIFI|Gigabyte B860 AORUS ELITE WIFI7|ASRock B860 Steel Legend WiFi',
'B860M · Micro-ATX':'MSI MAG B860M MORTAR WIFI|ASUS TUF GAMING B860M-PLUS WIFI|ASUS PRIME B860M-A WIFI|Gigabyte B860M AORUS ELITE WIFI6E ICE|ASRock B860M Pro RS WiFi',
'Z890 · ATX':'ASUS ROG STRIX Z890-E GAMING WIFI|ASUS ROG MAXIMUS Z890 HERO|ASUS TUF GAMING Z890-PLUS WIFI|MSI MPG Z890 CARBON WIFI|MSI MAG Z890 TOMAHAWK WIFI|Gigabyte Z890 AORUS ELITE WIFI7|Gigabyte Z890 AORUS MASTER|ASRock Z890 Steel Legend WiFi',
'Z890 · E-ATX':'ASRock Z890 Taichi',
'H510M · Micro-ATX':'ASUS PRIME H510M-K|MSI H510M-A PRO|Gigabyte H510M H|ASRock H510M-HDV',
'B560M · Micro-ATX':'MSI MAG B560M MORTAR WIFI|ASUS TUF GAMING B560M-PLUS WIFI|Gigabyte B560M AORUS PRO|ASRock B560M Steel Legend',
'Z590 · ATX':'ASUS ROG STRIX Z590-E GAMING WIFI|MSI MPG Z590 GAMING EDGE WIFI|Gigabyte Z590 AORUS ELITE AX|ASRock Z590 Steel Legend',
'Z490 · ATX':'ASUS TUF GAMING Z490-PLUS|MSI MAG Z490 TOMAHAWK|Gigabyte Z490 AORUS ELITE|ASRock Z490 Steel Legend',
'H410M · Micro-ATX':'ASUS PRIME H410M-K|MSI H410M PRO|Gigabyte H410M H V3|ASRock H410M-HVS',
'B460M · Micro-ATX':'MSI MAG B460M MORTAR|ASUS TUF GAMING B460M-PLUS|Gigabyte B460M DS3H|ASRock B460M Pro4'
};
function mbTier(x){return /ROG|MAXIMUS|CROSSHAIR|MASTER|CARBON|Taichi|HERO|Nova|MEG|UNIFY|AORUS PRO|AORUS ULTRA|Phantom Gaming-ITX/.test(x)?1.5:/STRIX|AORUS ELITE|TOMAHAWK|MAG |Steel Legend|TUF|EDGE|GAMING X|MORTAR|Riptide|Pro4|Lightning/.test(x)?1.12:/PRIME|PRO |DS3H|HDV|S2H|Pro RS|GAMING PLUS|-K| H$|EAGLE|A-PRO/.test(x)?.88:1}
CAT.mb.forEach(function(x,i){x.i=i});var SO=['AM4','AM5','LGA1200','LGA1700','LGA1851'];
CAT.mb.sort(function(a,b){return SO.indexOf(a.sock)-SO.indexOf(b.sock)||a.p-b.p||a.i-b.i});
var BRN=['Cooler Master','Fractal Design','be quiet!','Lian Li','Thermalright','Thermaltake','ID-Cooling','Noctua','Deepcool','Arctic','Scythe','Endorfy','Corsair','NZXT','Phanteks','Montech','Hyte','Ssupd'];
function brandOf(n){for(var i=0;i<BRN.length;i++)if(n.indexOf(BRN[i])===0)return BRN[i];return n.split(' ')[0]}
CAT.cool.forEach(function(x){if(!x.rad)x.g2=/origine/.test(x.n)?'Fourni':brandOf(x.n)});
CAT['case'].forEach(function(x){x.g2=brandOf(x.n)});
function byBrand(a,b){return a.o-b.o||(a.g2||'').localeCompare(b.g2||'')||a.i-b.i}
CAT.cool.sort(byBrand);CAT['case'].sort(byBrand);
var BR={gn:[['ASUS',1.08],['MSI',1.05],['Gigabyte',1.03],['Zotac',.98],['Palit',.97],['PNY',.97],['Inno3D',.98]],
ga:[['Sapphire',1.05],['PowerColor',1.02],['XFX',1],['ASRock',.99],['Gigabyte',1.03],['ASUS',1.08]],
ram:[['Corsair Vengeance',1.1],['G.Skill Ripjaws',1],['Kingston Fury Beast',.97],['Crucial',.95],['TeamGroup T-Force',.93],['Patriot Viper',.92]],
mb:[['ASUS',1.1],['MSI',1],['Gigabyte',1],['ASRock',.92]],
hdd:[['Seagate Barracuda',1],['WD Blue',1.05],['Toshiba P300',.97]],
sata:[['Samsung 870 EVO',1.15],['Crucial MX500',1],['WD Blue SA510',.95],['Kingston A400',.85]],
n4:[['Samsung 990 EVO Plus',1.05],['WD_BLACK SN850X',1.2],['Crucial P3 Plus',.9],['Kingston NV3',.85],['Lexar NM790',.92]],
n5:[['Crucial T705',1.2],['Samsung 9100 PRO',1.15],['WD_BLACK SN8100',1.1],['Corsair MP700 PRO',1.1]],
aio:[['Arctic Liquid Freezer III',1],['Corsair iCUE',1.5],['Corsair Nautilus',.95],['NZXT Kraken',1.6],['Deepcool LS',.9],['MSI MAG CoreLiquid',1.1],['Thermalright Frozen Warframe',.85],['Cooler Master MasterLiquid',1.15],['be quiet! Pure Loop 2',1.2],['Lian Li Galahad II',1.5],['Fractal Design Lumen',1.2],['Thermaltake TH',1.1],['Endorfy Navis',.9],['ASUS ROG Ryuo',1.9]],
cust:[['Alphacool',1],['EK',1.15],['Corsair Hydro X',1.2],['Bitspower',1.3],['Watercool',1.4],['Thermaltake Pacific',1.1]],
psu:{Bronze:[['Corsair CX',1,'ATX','non modulaire',450,750],['Corsair CX-M',1.05,'ATX','semi-modulaire',450,750],['MSI MAG A-BN',.95,'ATX','non modulaire',450,750],['be quiet! System Power 10',1.05,'ATX','non modulaire',450,850],['Cooler Master MWE Bronze V2',.95,'ATX','non modulaire',450,750],['Thermaltake Smart BX1',.9,'ATX','non modulaire',450,750]],
Gold:[['Corsair RMe',1,'ATX','full modulaire',650,1000],['Corsair RMx',1.15,'ATX','full modulaire',650,1200],['Seasonic Focus GX',1.1,'ATX','full modulaire',550,1000],['be quiet! Pure Power 12 M',1,'ATX','full modulaire',550,1200],['MSI MAG A-GL',.95,'ATX','full modulaire',650,1000],['ASUS TUF Gaming Gold',1.05,'ATX','full modulaire',550,1000],['Thermaltake Toughpower GF A3',1,'ATX','full modulaire',650,1000],['Cooler Master MWE Gold V2',.95,'ATX','full modulaire',650,1250],['NZXT C Gold',1.1,'ATX','full modulaire',650,1000],['Gigabyte P-GM',.92,'ATX','semi-modulaire',550,850],['Corsair SF-L',1.2,'SFX','full modulaire',650,850],['Cooler Master V SFX Gold',1.1,'SFX','full modulaire',650,850]],
Platinum:[['Corsair HXi',1.2,'ATX','full modulaire',750,1500],['Seasonic Focus PX',1.15,'ATX','full modulaire',650,850],['Seasonic Prime PX',1.4,'ATX','full modulaire',750,1300],['be quiet! Straight Power 12',1.25,'ATX','full modulaire',750,1500],['ASUS ROG Thor II',1.5,'ATX','full modulaire',850,1600],['Thermaltake Toughpower PF3',1.15,'ATX','full modulaire',850,1650],['Cooler Master V Platinum',1.15,'ATX','full modulaire',850,1300],['Corsair SF Platinum',1.35,'SFX','full modulaire',750,1000]],
Titanium:[['Corsair AXi',1.4,'ATX','full modulaire',1000,1600],['Seasonic Prime TX',1.3,'ATX','full modulaire',750,1600],['be quiet! Dark Power 13',1.35,'ATX','full modulaire',750,1000],['ASUS ROG Thor Titanium',1.5,'ATX','full modulaire',1000,1600]]}};
var MBL={
'B450 · ATX':'MSI B450 TOMAHAWK MAX II|MSI B450 GAMING PLUS MAX|ASUS TUF GAMING B450-PLUS II|ASUS ROG STRIX B450-F GAMING II|Gigabyte B450 AORUS ELITE|Gigabyte B450 AORUS PRO|ASRock B450 Steel Legend|ASRock B450 Pro4',
'B450M · Micro-ATX':'MSI B450M PRO-VDH MAX|MSI B450M MORTAR MAX|ASUS PRIME B450M-A II|Gigabyte B450M DS3H|ASRock B450M Steel Legend|ASRock B450M Pro4',
'B550 · ATX':'MSI MAG B550 TOMAHAWK|MSI B550-A PRO|ASUS TUF GAMING B550-PLUS|ASUS ROG STRIX B550-F GAMING|Gigabyte B550 AORUS ELITE V2|Gigabyte B550 AORUS PRO|ASRock B550 Steel Legend|ASRock B550 Phantom Gaming 4',
'B550M · Micro-ATX':'MSI MAG B550M MORTAR|MSI B550M PRO-VDH WIFI|ASUS TUF GAMING B550M-PLUS|ASUS PRIME B550M-A|Gigabyte B550M DS3H|Gigabyte B550M AORUS ELITE|ASRock B550M Pro4|ASRock B550M Steel Legend',
'B550I · Mini-ITX':'ASUS ROG STRIX B550-I GAMING|Gigabyte B550I AORUS PRO AX|MSI MPG B550I GAMING EDGE WIFI|ASRock B550 Phantom Gaming-ITX/ax',
'X570 · ATX':'ASUS TUF GAMING X570-PLUS|ASUS ROG STRIX X570-E GAMING|Gigabyte X570 AORUS ELITE|Gigabyte X570 AORUS MASTER|MSI MPG X570 GAMING PLUS|MSI MEG X570 UNIFY|ASRock X570 Taichi|ASRock X570 Steel Legend',
'X470 · ATX':'MSI X470 GAMING PLUS MAX|ASUS TUF X470-PLUS GAMING|Gigabyte X470 AORUS GAMING 5 WIFI|ASRock X470 Master SLI',
'A520M · Micro-ATX':'ASUS PRIME A520M-K|MSI A520M-A PRO|Gigabyte A520M DS3H|ASRock A520M-HDV',
'A320M · Micro-ATX':'ASUS PRIME A320M-K|MSI A320M-A PRO|Gigabyte GA-A320M-S2H|ASRock A320M-HDV',
'A620M · Micro-ATX':'ASUS PRIME A620M-A|MSI PRO A620M-E|Gigabyte A620M GAMING X|Gigabyte A620M S2H|ASRock A620M-HDV/M.2|ASRock A620M Pro RS WiFi',
'A620 · ATX':'Gigabyte A620 AORUS ELITE AX',
'B650 · ATX':'MSI MAG B650 TOMAHAWK WIFI|MSI PRO B650-S WIFI|ASUS TUF GAMING B650-PLUS WIFI|ASUS ROG STRIX B650-A GAMING WIFI|Gigabyte B650 AORUS ELITE AX|Gigabyte B650 GAMING X AX|ASRock B650 Steel Legend WiFi|ASRock B650 PG Lightning',
'B650M · Micro-ATX':'MSI MAG B650M MORTAR WIFI|ASUS TUF GAMING B650M-PLUS WIFI|ASUS PRIME B650M-A WIFI II|Gigabyte B650M AORUS ELITE AX|Gigabyte B650M DS3H|ASRock B650M Pro RS WiFi|ASRock B650M PG Lightning',
'B650E · ATX':'ASUS ROG STRIX B650E-F GAMING WIFI|Gigabyte B650E AORUS ELITE X AX ICE|ASRock B650E Steel Legend WiFi|ASRock B650E PG Riptide WiFi',
'B650I · Mini-ITX':'ASUS ROG STRIX B650E-I GAMING WIFI|Gigabyte B650I AORUS ULTRA|MSI MPG B650I EDGE WIFI|ASRock B650E PG-ITX WiFi',
'B850 · ATX':'MSI MAG B850 TOMAHAWK WIFI|MSI PRO B850-P WIFI|ASUS TUF GAMING B850-PLUS WIFI|ASUS ROG STRIX B850-A GAMING WIFI|Gigabyte B850 AORUS ELITE WIFI7|ASRock B850 Steel Legend WiFi',
'B850M · Micro-ATX':'MSI MAG B850M MORTAR WIFI|ASUS TUF GAMING B850M-PLUS WIFI|ASUS PRIME B850M-A WIFI|Gigabyte B850M AORUS ELITE WIFI6E ICE|ASRock B850M Pro RS WiFi|ASRock B850M Steel Legend WiFi',
'X670 · ATX':'Gigabyte X670 AORUS ELITE AX|MSI PRO X670-P WIFI|ASUS PRIME X670-P WIFI',
'X670E · ATX':'ASUS ROG CROSSHAIR X670E HERO|ASUS ROG STRIX X670E-E GAMING WIFI|ASUS TUF GAMING X670E-PLUS WIFI|Gigabyte X670E AORUS MASTER|MSI MPG X670E CARBON WIFI|MSI MAG X670E TOMAHAWK WIFI|ASRock X670E Steel Legend',
'X870 · ATX':'ASUS TUF GAMING X870-PLUS WIFI|Gigabyte X870 AORUS ELITE WIFI7|MSI MAG X870 TOMAHAWK WIFI|ASRock X870 Steel Legend WiFi',
'X870E · ATX':'ASUS ROG STRIX X870E-E GAMING WIFI|ASUS ROG CROSSHAIR X870E HERO|Gigabyte X870E AORUS MASTER|MSI MPG X870E CARBON WIFI|ASRock X870E Nova WiFi',
'X870E · E-ATX':'ASRock X870E Taichi',
'X870I · Mini-ITX':'ASUS ROG STRIX X870-I GAMING WIFI|Gigabyte X870I AORUS PRO ICE|MSI MPG X870I EDGE TI WIFI',
'H610M DDR4 · Micro-ATX':'ASUS PRIME H610M-K D4|MSI PRO H610M-E DDR4|Gigabyte H610M S2H V2 DDR4|ASRock H610M-HDV/M.2',
'B660M DDR4 · Micro-ATX':'MSI MAG B660M MORTAR WIFI DDR4|ASUS TUF GAMING B660M-PLUS WIFI D4|ASUS PRIME B660M-A D4|Gigabyte B660M DS3H DDR4|Gigabyte B660M GAMING X DDR4|ASRock B660M Pro RS',
'B760M DDR4 · Micro-ATX':'MSI PRO B760M-P DDR4|MSI MAG B760M MORTAR WIFI DDR4|ASUS PRIME B760M-A WIFI D4|ASUS TUF GAMING B760M-PLUS WIFI D4|Gigabyte B760M DS3H DDR4|Gigabyte B760M GAMING X DDR4|ASRock B760M Pro RS D4',
'B760 DDR5 · ATX':'MSI MAG B760 TOMAHAWK WIFI|MSI PRO B760-P WIFI|ASUS TUF GAMING B760-PLUS WIFI|ASUS ROG STRIX B760-F GAMING WIFI|Gigabyte B760 AORUS ELITE AX|ASRock B760 Steel Legend WiFi',
'B760M DDR5 · Micro-ATX':'MSI MAG B760M MORTAR WIFI|ASUS TUF GAMING B760M-PLUS WIFI|ASUS PRIME B760M-A WIFI|Gigabyte B760M AORUS ELITE AX|ASRock B760M Pro RS WiFi',
'Z790 DDR5 · ATX':'ASUS ROG STRIX Z790-E GAMING WIFI|ASUS TUF GAMING Z790-PLUS WIFI|ASUS ROG MAXIMUS Z790 HERO|MSI MPG Z790 CARBON WIFI|MSI MAG Z790 TOMAHAWK WIFI|Gigabyte Z790 AORUS ELITE AX|Gigabyte Z790 AORUS MASTER|ASRock Z790 Steel Legend WiFi|ASRock Z790 PG Riptide',
'Z690 DDR5 · ATX':'ASUS ROG STRIX Z690-E GAMING WIFI|MSI MAG Z690 TOMAHAWK WIFI|Gigabyte Z690 AORUS ELITE AX|ASRock Z690 Steel Legend',
'B860 · ATX':'MSI MAG B860 TOMAHAWK WIFI|ASUS TUF GAMING B860-PLUS WIFI|ASUS ROG STRIX B860-F GAMING WIFI|Gigabyte B860 AORUS ELITE WIFI7|ASRock B860 Steel Legend WiFi',
'B860M · Micro-ATX':'MSI MAG B860M MORTAR WIFI|ASUS TUF GAMING B860M-PLUS WIFI|ASUS PRIME B860M-A WIFI|Gigabyte B860M AORUS ELITE WIFI6E ICE|ASRock B860M Pro RS WiFi',
'Z890 · ATX':'ASUS ROG STRIX Z890-E GAMING WIFI|ASUS ROG MAXIMUS Z890 HERO|ASUS TUF GAMING Z890-PLUS WIFI|MSI MPG Z890 CARBON WIFI|MSI MAG Z890 TOMAHAWK WIFI|Gigabyte Z890 AORUS ELITE WIFI7|Gigabyte Z890 AORUS MASTER|ASRock Z890 Steel Legend WiFi',
'Z890 · E-ATX':'ASRock Z890 Taichi',
'H510M · Micro-ATX':'ASUS PRIME H510M-K|MSI H510M-A PRO|Gigabyte H510M H|ASRock H510M-HDV',
'B560M · Micro-ATX':'MSI MAG B560M MORTAR WIFI|ASUS TUF GAMING B560M-PLUS WIFI|Gigabyte B560M AORUS PRO|ASRock B560M Steel Legend',
'Z590 · ATX':'ASUS ROG STRIX Z590-E GAMING WIFI|MSI MPG Z590 GAMING EDGE WIFI|Gigabyte Z590 AORUS ELITE AX|ASRock Z590 Steel Legend',
'Z490 · ATX':'ASUS TUF GAMING Z490-PLUS|MSI MAG Z490 TOMAHAWK|Gigabyte Z490 AORUS ELITE|ASRock Z490 Steel Legend',
'H410M · Micro-ATX':'ASUS PRIME H410M-K|MSI H410M PRO|Gigabyte H410M H V3|ASRock H410M-HVS',
'B460M · Micro-ATX':'MSI MAG B460M MORTAR|ASUS TUF GAMING B460M-PLUS|Gigabyte B460M DS3H|ASRock B460M Pro4'
};
function mbTier(x){return /ROG|MAXIMUS|CROSSHAIR|MASTER|CARBON|Taichi|HERO|Nova|MEG|UNIFY|AORUS PRO|AORUS ULTRA|Phantom Gaming-ITX/.test(x)?1.5:/STRIX|AORUS ELITE|TOMAHAWK|MAG |Steel Legend|TUF|EDGE|GAMING X|MORTAR|Riptide|Pro4|Lightning/.test(x)?1.12:/PRIME|PRO |DS3H|HDV|S2H|Pro RS|GAMING PLUS|-K| H$|EAGLE|A-PRO/.test(x)?.88:1}
function slug(t){return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}

// ---------------------------------------------------------------------------
// Catalogue final : les pièces de base (CAT) + les modèles/marques (variantes).
// ---------------------------------------------------------------------------
var D={cpu:CAT.cpu,mb:CAT.mb,gpu:CAT.gpu,ram:CAT.ram,sto:CAT.sto,cool:CAT.cool,'case':CAT['case'],psu:CAT.psu};
// Les modèles/marques sont dérivés du prix de la famille par un coefficient :
// leur prix est donc une estimation, signalée par est:true dans l’interface.
function mk(it,list,nm,lab){it.vl=lab;it.vs=list.map(function(b){var v={};for(var k in it)if(k!=='vs')v[k]=it[k];v.id=it.id+'-'+slug(b[0]);v.base=it.id;v.n=nm(b[0],it,b);v.p=Math.round(it.p*b[1]);v.est=true;if(b[2])v.ptype=b[2];return v})}
D.gpu.forEach(function(g){mk(g,/^Nvidia/.test(g.n)?BR.gn:BR.ga,function(b,i){return b+' '+i.n})});
D.ram.forEach(function(r){mk(r,BR.ram,function(b,i){return b+' '+i.n})});
D.mb.forEach(function(m){var k=m.n.replace('Carte mère ',''),l=MBL[k];
  if(l)mk(m,l.split('|').map(function(x){return[x,mbTier(x)]}),function(b){return b},'modèles');
  else mk(m,BR.mb,function(b){return b+' '+k})});
D.sto.forEach(function(x){mk(x,BR[x.g==='HDD'?'hdd':x.g==='SSD SATA'?'sata':/5\.0/.test(x.n)?'n5':'n4'],function(b,i){return b+' '+i.cap},'modèles')});
D.cool.forEach(function(x){if(x.rad)mk(x,x.g==='Watercooling custom'?BR.cust:BR.aio,function(b,i){return b+' '+i.n.replace('Watercooling ','').replace('Kit watercooling ','Kit ')},'marques')});
D.psu.forEach(function(x){var c=x.g2.replace('80+ ',''),l=BR.psu[c].filter(function(a){return x.cap>=a[4]&&x.cap<=a[5]});
  if(l.length)mk(x,l,function(b,i,r){return b+' '+i.cap+' W · '+r[3]},'modèles');else x.vs=null});
D.psu=D.psu.filter(function(x){return x.vs});
// Modèles vendus qui ne figurent dans aucune liste de marques ou de chipsets :
// on les ajoute à leur famille, au même format que mk(). Leur prix reste une
// estimation tant que data/prices.json ne porte pas d’offre relevée pour eux.
function addModel(cat,baseId,id,n,p){
  var base=null,i,k;
  for(i=0;i<D[cat].length;i++)if(D[cat][i].id===baseId){base=D[cat][i];break}
  if(!base||!base.vs)return;
  var vid=base.id+'-'+id;
  for(i=0;i<base.vs.length;i++)if(base.vs[i].id===vid)return;
  var v={};for(k in base)if(k!=='vs')v[k]=base[k];
  v.id=vid;v.base=base.id;v.n=n;v.p=p;v.est=true;
  base.vs.push(v);
}
addModel('ram','rDDR42','g-skill-aegis','G.Skill Aegis 16 Go (2×8) 3200 MHz',120);
addModel('ram','rDDR52','g-skill-flare-x5','G.Skill Flare X5 16 Go (2×8) 6000 MHz CL30',340);
addModel('ram','rDDR55','g-skill-flare-x5','G.Skill Flare X5 32 Go (2×16) 6000 MHz CL36',600);
addModel('cool','cl30','arctic-liquid-freezer-iii-pro','Arctic Liquid Freezer III Pro 240',120);
addModel('mb','mx25','asus-tuf-gaming-b650m-plus','ASUS TUF GAMING B650M-PLUS',155);
// ---------------------------------------------------------------------------
// Moteur ButterFix : règles de compatibilité, consommation, goulot d’étranglement.
// Ce fichier est partagé par configurateur.html et catalogue.html, et testé
// par tests/core.test.js (node --test).
// ---------------------------------------------------------------------------
var RES={'1080p':1.0,'1440p':1.25,'4K':1.6};
var RES_LABEL={'1080p':'1080p (Full HD)','1440p':'1440p (QHD)','4K':'2160p (4K UHD)'};

function fmt(n){return Number(n).toLocaleString('fr-FR')+' €'}

// Consommation estimée : somme des puissances annoncées des pièces choisies.
function power(st){var t=0;for(var k in st){if(st[k]&&st[k].w)t+=st[k].w}return t}

// Nombre de barrettes d’un kit mémoire : « 32 Go (2×16) » renvoie 2.
function sticks(ram){
  if(!ram)return 0;
  var m=/(\d+)\s*×/.exec(ram.n||'');
  return m?+m[1]:1;
}

// Règles de compatibilité. Chaque problème renvoie {cats:[...], msg, tip}.
// Les messages expliquent la raison technique, pas seulement le constat.
function problems(st){
  var o=[],c=st.cpu,m=st.mb,r=st.ram,g=st.gpu,cs=st['case'],cl=st.cool,ps=st.psu,w=power(st);
  if(c&&m&&c.sock!==m.sock)o.push({cats:['cpu','mb'],msg:'Socket '+c.sock+' ≠ '+m.sock,tip:'Le processeur et la carte mère doivent utiliser le même socket.'});
  if(m&&r&&m.ram!==r.type)o.push({cats:['mb','ram'],msg:'Carte mère '+m.ram+', mémoire '+r.type,tip:'Une carte mère DDR4 ne reçoit que de la DDR4 (et inversement). L’encoche des barrettes est différente.'});
  if(m&&r&&m.form==='ITX'&&sticks(r)>2)o.push({cats:['mb','ram'],msg:'Kit de '+sticks(r)+' barrettes sur une carte mère Mini-ITX',tip:'Les cartes mères Mini-ITX n’ont que 2 emplacements mémoire.'});
  if(m&&cs&&cs.forms.indexOf(m.form)<0)o.push({cats:['mb','case'],msg:'Carte mère '+({ATX:'ATX',mATX:'Micro-ATX',ITX:'Mini-ITX',EATX:'E-ATX'})[m.form]+', boîtier incompatible',tip:'Le boîtier doit accepter le format de la carte mère (E-ATX, ATX, Micro-ATX ou Mini-ITX).'});
  if(g&&cs&&g.len>cs.gpuMax)o.push({cats:['gpu','case'],msg:'Carte graphique de '+g.len+' mm, boîtier limité à '+cs.gpuMax+' mm',tip:'Il reste '+(g.len-cs.gpuMax)+' mm de trop. Choisis un boîtier plus long ou une carte plus courte.'});
  if(c&&cl&&cl.max<c.w)o.push({cats:['cool','cpu'],msg:'Refroidissement limité à '+cl.max+' W, processeur à '+c.w+' W',tip:'Le dissipateur n’évacue pas assez de chaleur : le processeur va réduire sa fréquence.'});
  if(cl&&cs&&cl.h&&cl.h>cs.cpuH)o.push({cats:['cool','case'],msg:'Ventirad de '+cl.h+' mm, boîtier limité à '+cs.cpuH+' mm',tip:'La hauteur maximale du ventirad est dépassée : le panneau latéral ne fermerait pas.'});
  if(cl&&cs&&cl.rad&&cs.rads.indexOf(cl.rad)<0)o.push({cats:['cool','case'],msg:'Radiateur '+cl.rad+' mm non pris en charge par ce boîtier',tip:'Ce boîtier accepte : '+(cs.rads.length?cs.rads.join(', ')+' mm':'aucun radiateur')+'.'});
  if(ps&&cs&&ps.ptype&&cs.psu.indexOf(ps.ptype)<0)o.push({cats:['psu','case'],msg:'Ce boîtier n’accepte pas une alimentation '+ps.ptype,tip:'Il est prévu pour un format '+cs.psu.join(' ou ')+'.'});
  if(ps&&ps.cap<w)o.push({cats:['psu'],msg:'Alimentation de '+ps.cap+' W pour '+w+' W estimés',tip:'Il manque au moins '+(w-ps.cap)+' W. Prends une marge : vise '+(Math.ceil(w*1.3/50)*50)+' W.'});
  return o;
}

// Avertissements : la configuration fonctionne, mais la marge est faible.
function warnings(st){
  var w=power(st),ps=st.psu,o=[];
  if(ps&&ps.cap>=w&&ps.cap<w*1.25)o.push('Alimentation juste : visez '+Math.ceil(w*1.25/50)*50+' W pour garder de la marge.');
  if(st.gpu&&st.gpu.s>=70&&st.cpu&&st.cpu.s<50)o.push('Carte graphique très puissante avec un processeur modeste : le processeur limitera le jeu en 1080p.');
  return o;
}

// Progression : quelles familles de pièces manquent encore ?
function missing(st){
  var need=['cpu','mb','ram','gpu','sto','cool','case','psu'],o=[];
  for(var i=0;i<need.length;i++)if(!st[need[i]])o.push(need[i]);
  return o;
}

// Goulot d’étranglement estimé. Modèle volontairement simple :
//  - les scores « s » sont des indices relatifs (100 = référence de sa catégorie),
//  - la résolution change le poids du processeur,
//  - l’usage « création » déplace la charge vers le processeur.
// Ce n’est pas une mesure : aucun jeu ni logiciel n’est lancé.
function bottleneck(c,g,res,usage){
  if(!c||!g)return {v:null,s:null,txt:'Choisis un processeur et une carte graphique pour voir l’équilibre.',note:''};
  res=RES[res]?res:'1080p';
  var creation=usage==='creation';
  var need=creation?(30+0.55*g.s):(30+0.7*g.s);
  var ratio=(c.s*RES[res]*(creation?1.15:1))/need;
  var note='Estimation ButterFix (indices relatifs), pas une mesure. Elle ne tient compte ni du jeu, ni du pilote, ni du refroidissement.';
  if(ratio<0.95){
    var pc=Math.round((1-ratio)*100);
    return {v:pc,s:'CPU',txt:'Le processeur limite la carte graphique en '+res+' : environ '+pc+' % du potentiel de la carte ne serait pas exploité en '+ (creation?'création':'jeu') +'.',note:note};
  }
  var u=Math.max(0,Math.round((1-1/ratio)*100));
  if(ratio<=1.35)return {v:u,s:'GPU',txt:'Bon équilibre en '+res+'. La carte graphique reste le facteur limitant, ce qui est normal.',note:note};
  return {v:u,s:'GPU',txt:'La carte graphique limite : environ '+u+' % du potentiel du processeur n’est pas exploité en '+res+'. Normal en jeu, une carte plus puissante serait mieux utilisée.',note:note};
}

// Fiabilité des données affichées. Les prix du catalogue sont des ordres de
// grandeur saisis à la main : ils ne viennent d’aucune API de revendeur.
// Quelques modèles ont en plus un prix relevé sur une fiche revendeur :
// data/prices.json en est la source, data/prices.js sa version pour le site.
var META={
  priceNote:'Prix indicatifs : fourchettes estimées en décembre 2026, arrondies, d’après les prix constatés chez des revendeurs. Un prix vérifié porte sa source et sa date ; quand plusieurs enseignes sont relevées, le prix affiché est le moins cher en stock, et les autres tarifs suivent quand ils diffèrent ; les autres prix sont des estimations à contrôler chez le revendeur avant d’acheter.',
  usedNote:'Les générations qui ne sont plus vendues neuves (RTX 20/30/40, RX 5000/6000, AM4, LGA1200, 12e gén. Intel) suivent le marché de l’occasion : leur prix bouge plus vite et varie plus selon l’état.',
  variantNote:'Le signe ≈ marque un prix estimé à partir du prix de la famille (marque ou version déclinée). Ce n’est pas un prix relevé chez un revendeur.',
  compareNote:'Quand plusieurs enseignes sont relevées, la ligne sous le prix donne les autres tarifs. Le prix affiché est le moins cher en stock. Un prix hors euro est converti au taux de la Banque centrale européenne, avec sa date.',
  verifiedNote:'Un prix vérifié vient d’une fiche revendeur, relevé le jour indiqué. Il peut avoir changé depuis : vérifie le tarif avant d’acheter. Une offre de plus de 30 jours porte la mention « à revérifier ».',
  scoreNote:'Scores et consommations : ordres de grandeur pour comparer, pas des mesures.',
  updated:'2026-12',
  pricePeriod:'décembre 2026',
  verified:false,
  verifiedCount:0
};

function flat(cat){
  var out=[];
  (D[cat]||[]).forEach(function(it){
    out.push(it);
    (it.vs||[]).forEach(function(v){out.push(v)});
  });
  return out;
}

// Lignes de la fiche imprimable : une ligne par famille, même vide.
function sheetRows(st){
  return CAT_ORDER.map(function(k){
    var it=st[k];
    return {
      cat:k,
      label:CAT_LABEL[k],
      item:it||null,
      name:it?it.n:'Non choisie',
      detail:it?(it.sp||''):'',
      price:it?it.p:0,
      priceText:it?((it.est?'≈ ':'')+fmt(it.p)):'—',
      priceNote:it?priceNote(it):'',
      verified:!!(it&&it.verified),
      est:!!(it&&it.est)
    };
  });
}

// Part du total qui vient de prix estimés (modèles déclinés).
function estimatedTotal(st){
  var est=0,total=0,n=0;
  for(var k in st){
    var it=st[k];
    if(!it)continue;
    total+=it.p;
    if(it.est){est+=it.p;n++}
  }
  return {est:est,total:total,count:n,note:est?('Dont '+fmt(est)+' estimés sur '+fmt(total)+' ('+n+' pièce'+(n>1?'s':'')+' déclinée'+(n>1?'s':'')+').'):''};
}

// ---------------------------------------------------------------------------
// Configuration en cours : format de partage et test de compatibilité.
// L’ordre des familles est celui du lien #b= : ne pas le changer, les liens
// déjà partagés en dépendent.
// ---------------------------------------------------------------------------
var CAT_ORDER=['cpu','mb','gpu','ram','sto','cool','case','psu'];
var CAT_LABEL={cpu:'Processeur',mb:'Carte mère',gpu:'Carte graphique',ram:'Mémoire',sto:'Stockage',cool:'Refroidissement',case:'Boîtier',psu:'Alimentation'};

function findItem(cat,id){
  if(!id)return null;
  var bases=D[cat]||[];
  for(var i=0;i<bases.length;i++){
    if(bases[i].id===id)return bases[i];
    var vs=bases[i].vs||[];
    for(var j=0;j<vs.length;j++)if(vs[j].id===id)return vs[j];
  }
  return null;
}

function encodeIds(sel){
  return CAT_ORDER.map(function(k){return sel&&sel[k]?sel[k].id:''}).join(',');
}

// Renvoie {sel, found, unknown}. Tolère les anciens liens et les identifiants
// disparus : les pièces reconnues sont gardées.
function decodeIds(str){
  var out={sel:{},found:0,unknown:0},ids=[];
  try{ids=decodeURIComponent(String(str||'')).split(',')}catch(e){ids=String(str||'').split(',')}
  CAT_ORDER.forEach(function(cat,i){
    var id=(ids[i]||'').trim();
    if(!id)return;
    var it=findItem(cat,id);
    if(it){out.sel[cat]=it;out.found++}else out.unknown++;
  });
  return out;
}

// Problèmes que l’ajout de cette pièce fait apparaître. La pièce de la même
// famille déjà présente est remplacée : on compare donc sans elle.
// Une liste vide veut dire : la pièce passe avec le reste de la configuration.
function unfits(build,cat,item){
  var base={},withItem={},k;
  for(k in build)if(k!==cat&&build[k])base[k]=build[k];
  for(k in base)withItem[k]=base[k];
  withItem[cat]=item;
  var before=problems(base).map(function(p){return p.msg});
  return problems(withItem).filter(function(p){return before.indexOf(p.msg)<0});
}

function fits(build,cat,item){return unfits(build,cat,item).length===0}

// ---------------------------------------------------------------------------
// Prix vérifiés. data/prices.js est généré depuis data/prices.json par
// scripts/build-prices.js. Un prix vérifié remplace l’estimation, perd le
// signe ≈ et garde sa source, sa date et son lien.
// ---------------------------------------------------------------------------
function priceDate(iso){
  var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso||''));
  return m?(m[3]+'/'+m[2]+'/'+m[1]):'';
}
// Un prix vérifié vieillit. Au-delà de 30 jours, la mention le dit :
// « vérifié le 12/11/2026 · LDLC · à revérifier ». La date reste affichée.
var STALE_DAYS=30;
function daysSince(iso){
  var t=Date.parse(String(iso||''));
  if(isNaN(t))return null;
  return Math.floor((Date.now()-t)/86400000);
}
function priceStale(it){
  if(!it||!it.verified||!it.verified.date)return false;
  var d=daysSince(it.verified.date);
  return d!==null&&d>STALE_DAYS;
}
function priceNote(it){
  if(!it)return'';
  if(it.verified&&it.verified.date){
    return 'vérifié le '+priceDate(it.verified.date)+' · '+(it.verified.source||'revendeur')+
      (it.verified.stock==='out'?' · rupture':'')+
      (priceStale(it)?' · à revérifier':'');
  }
  return it.est?'estimé':'';
}
// Deux enseignes relevées pour la même pièce : le prix affiché est le moins
// cher. La ligne de comparaison ne sort que si l’autre offre change quelque
// chose pour l’achat : tarif différent, ou stock différent à tarif égal.
function offerPrice(o){
  if(o.currency&&o.currency!=='EUR'&&o.native!=null)return money(o.native,o.currency)+' ('+fmt(o.p)+')';
  return fmt(o.p);
}
function priceCompare(it){
  var list=it&&it.priceOffers;
  if(!list||list.length<2)return'';
  var best=list[0],parts=[];
  list.slice(1).forEach(function(o){
    if(parts.length>=2)return;
    var name=o.source||'revendeur';
    if(o.p!==best.p)parts.push(name+' '+offerPrice(o));
    else if((o.stock||'in')!==(best.stock||'in'))parts.push(name+(o.stock==='out'?' en rupture':' en stock'));
  });
  if(!parts.length)return'';
  var rest=list.length-1-parts.length;
  return (parts.length>1?'Autres enseignes : ':'Autre enseigne : ')+parts.join(' · ')+
    (rest>0?' · et '+rest+' autre'+(rest>1?'s':'')+'' : '');
}
// Enseignes relevées. country : pays de la boutique. currency : monnaie
// affichée sur la fiche. delivers : la boutique livre-t-elle en France ?
// ship : frais de port publiés vers la France, par commande, quand la boutique
// donne un montant fixe. null : le montant dépend du poids, on ne le devine pas.
// shipNote et shipUrl disent d’où vient le montant.
var SHOPS={
  'LDLC':{country:'FR',currency:'EUR',delivers:true,ship:null,
    shipNote:'Frais calculés selon le poids, dès 1,95 €.',
    shipUrl:'https://www.ldlc.com/aide/21-frais-de-port'},
  'Materiel.net':{country:'FR',currency:'EUR',delivers:true,ship:null,
    shipNote:'Frais calculés selon le poids et le volume.',
    shipUrl:'https://www.materiel.net/faq-informations/q121-informations-generales'},
  'Amazon.fr':{country:'FR',currency:'EUR',delivers:true,ship:3.99,
    shipNote:'3,99 € par livraison standard. Gratuit avec Prime.',
    shipUrl:'https://www.amazon.fr/gp/help/customer/display.html?nodeId=GZXW7X6AKTHNUP6H'},
  'Amazon.de':{country:'DE',currency:'EUR',delivers:true,ship:4.49,
    shipNote:'4,49 € par livraison, plus 1,49 € par kg.',
    shipUrl:'https://www.amazon.de/gp/help/customer/display.html?nodeId=GA6MMBQJBJ5QYUDW'},
  'Amazon.it':{country:'IT',currency:'EUR',delivers:true,ship:null,shipNote:'Montant calculé au panier.',shipUrl:''},
  'Amazon.es':{country:'ES',currency:'EUR',delivers:true,ship:null,shipNote:'Montant calculé au panier.',shipUrl:''},
  'Amazon.nl':{country:'NL',currency:'EUR',delivers:true,ship:null,shipNote:'Montant calculé au panier.',shipUrl:''},
  'Amazon.co.uk':{country:'GB',currency:'GBP',delivers:true,ship:null,
    shipNote:'Prix hors droits et hors TVA française : Amazon ajoute une caution de frais d’importation.',
    shipUrl:'https://www.amazon.co.uk/gp/help/customer/display.html?nodeId=202016890'},
  'Alternate.fr':{country:'FR',currency:'EUR',delivers:true,ship:10.98,
    shipNote:'10,98 € par colis standard, hors encombrant.',
    shipUrl:'https://www.alternate.fr/AIDE/Envoi-livraison'},
  'Alternate.de':{country:'DE',currency:'EUR',delivers:false,ship:null,
    shipNote:'Ne livre pas en France : une commande étrangère est une demande de devis.',
    shipUrl:'https://www.alternate.de/HILFE/Bestellm%C3%B6glichkeiten/Europaweit-bestellen'},
  'Rue du Commerce':{country:'FR',currency:'EUR',delivers:true,ship:null,
    shipNote:'Gratuit dès 39 € à domicile pour les produits vendus par Rue du Commerce.',
    shipUrl:'https://www.rueducommerce.fr/aide/999-frais-de-port/'},
  'ProLine.pl':{country:'PL',currency:'PLN',delivers:false,ship:null,
    shipNote:'Tarifs de livraison polonais, aucune livraison en France annoncée.',
    shipUrl:'https://proline.pl/dostawa'},
  'Morele.net':{country:'PL',currency:'PLN',delivers:false,ship:null,
    shipNote:'Place de marché polonaise, pas de livraison en France annoncée.',shipUrl:''},
  'Drako.it':{country:'IT',currency:'EUR',delivers:true,ship:null,
    shipNote:'Livre dans l’Union européenne, montant calculé au panier.',
    shipUrl:'https://www.drako.it/drako_catalog/info/costi-di-spedizione'}
};
// Taux de change de référence. Une boutique hors zone euro affiche sa monnaie :
// le prix en euros vient de ce taux, avec sa date. Aucun taux n’est inventé.
var FX={date:'2026-12-11',source:'Banque centrale européenne',
  url:'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml',
  rates:{EUR:1,USD:1.082,GBP:0.83505,PLN:4.4675}};
var CURSIG={EUR:'€',GBP:'£',USD:'$',PLN:'zł'};
function shopInfo(source){return SHOPS[source]||{country:'',currency:'EUR',delivers:true,ship:null,shipNote:'',shipUrl:''}}
function money(n,cur){cur=cur||'EUR';return Number(n).toLocaleString('fr-FR')+' '+(CURSIG[cur]||cur)}
// Montant d’un total : deux décimales dès qu’il y a des centimes.
function fmtMoney(n){
  var v=Math.round(Number(n)*100)/100;
  var opts=v%1===0?{}:{minimumFractionDigits:2,maximumFractionDigits:2};
  return v.toLocaleString('fr-FR',opts)+' €';
}
// Un montant en monnaie étrangère devient un montant en euros. null si le taux
// manque : la vue affiche alors la monnaie d’origine seule.
function toEuro(amount,currency){
  var cur=currency||'EUR',r=FX.rates[cur];
  if(!r||!isFinite(amount))return null;
  return Math.round((amount/r)*100)/100;
}
function offerAt(it,source){
  var list=(it&&it.priceOffers)||[];
  for(var i=0;i<list.length;i++)if((list[i].source||'')===source)return list[i];
  return null;
}
function shopBasket(build,source){
  var rows=[],sum=0,missing=[],out=[],stale=[];
  CAT_ORDER.forEach(function(cat){
    var it=build&&build[cat];
    if(!it)return;
    var o=offerAt(it,source),row={cat:cat,label:CAT_LABEL[cat],item:it,name:it.n,offer:o};
    rows.push(row);
    if(!o){missing.push(row);return}
    row.price=o.p;
    // Une pièce en rupture ne peut pas être commandée : elle n’entre pas dans
    // le total livré, elle est listée à part.
    if(o.stock==='out')out.push(row);else sum+=o.p;
    var d=daysSince(o.date);
    if(d!==null&&d>STALE_DAYS)stale.push(row);
  });
  var priced=rows.length-missing.length,available=priced-out.length;
  sum=Math.round(sum*100)/100;
  var shop=shopInfo(source);
  return {source:source,shop:shop,rows:rows,sum:sum,priced:priced,available:available,missing:missing,out:out,stale:stale,
    note:rows.length?(available+' pièce'+(available>1?'s':'')+' sur '+rows.length+' au tarif relevé et en stock'):'Aucune pièce choisie'};
}
function shopTotal(basket,shipping){
  var ship=shipping===''||shipping===null||shipping===undefined?0:Number(String(shipping).replace(',','.'));
  if(!isFinite(ship)||ship<0)ship=0;
  var sum=basket?basket.sum:0;
  return {ship:ship,parts:sum,total:sum+ship};
}
// Toutes les enseignes qui ont une offre relevée sur la configuration, la
// mieux livrée d’abord. Les boutiques qui ne livrent pas en France passent à
// la fin : leur prix existe, mais on ne peut pas se faire livrer.
function shopView(build){
  var seen={};
  CAT_ORDER.forEach(function(cat){
    var it=build&&build[cat];
    if(!it)return;
    (it.priceOffers||[]).forEach(function(o){if(o.source)seen[o.source]=1});
  });
  var list=Object.keys(seen).map(function(s){return shopBasket(build,s)});
  list.forEach(function(b){b.livred=shopTotal(b,b.shop.ship).total});
  // Un total partiel ne se compare pas à un total complet : l’enseigne qui
  // couvre le plus de pièces passe d’abord, puis la moins chère à couverture
  // égale. Les boutiques qui ne livrent pas en France passent à la fin.
  list.sort(function(a,b){
    if(a.shop.delivers!==b.shop.delivers)return a.shop.delivers?-1:1;
    return b.available-a.available||a.livred-b.livred||a.source.localeCompare(b.source);
  });
  return list;
}
function priceIndex(){
  var map={},c,i;
  for(c in CAT){
    var arr=CAT[c]||[];
    for(i=0;i<arr.length;i++){
      map[arr[i].id]=arr[i];
      (arr[i].vs||[]).forEach(function(v){map[v.id]=v});
    }
  }
  return map;
}
function applyPrices(table){
  var map=priceIndex(),n=0,id,o,it;
  for(id in (table||{})){
    o=table[id];it=map[id];
    if(!it||!o||typeof o.p!=='number'||!(o.p>0))continue;
    it.p=o.p;it.est=false;
    it.verified={source:o.source||'',date:o.date||'',url:o.url||'',stock:o.stock||'',model:o.model||''};
    var list=(o.offers&&o.offers.length)?o.offers:[{p:o.p,native:o.native,currency:o.currency,source:o.source,date:o.date,url:o.url,stock:o.stock,model:o.model}];
    it.priceOffers=list.map(function(x){
      return {p:x.p,native:x.native,currency:x.currency||'EUR',source:x.source||'',date:x.date||'',url:x.url||'',stock:x.stock||'',model:x.model||''};
    });
    n++;
  }
  META.verifiedCount=n;
  return n;
}
if(!root.BF_PRICES&&typeof require==='function'){try{require('./data/prices.js')}catch(e){}}
if(root.BF_PRICES)applyPrices(root.BF_PRICES);

var BF={CAT:CAT,D:D,META:META,RES:RES,RES_LABEL:RES_LABEL,CAT_ORDER:CAT_ORDER,CAT_LABEL:CAT_LABEL,
  sheetRows:sheetRows,findItem:findItem,encodeIds:encodeIds,decodeIds:decodeIds,unfits:unfits,fits:fits,
  priceNote:priceNote,priceDate:priceDate,priceStale:priceStale,daysSince:daysSince,STALE_DAYS:STALE_DAYS,priceCompare:priceCompare,applyPrices:applyPrices,
  SHOPS:SHOPS,FX:FX,CURSIG:CURSIG,shopInfo:shopInfo,money:money,fmtMoney:fmtMoney,toEuro:toEuro,offerPrice:offerPrice,
  shopBasket:shopBasket,shopTotal:shopTotal,shopView:shopView,
  fmt:fmt,power:power,problems:problems,
  warnings:warnings,missing:missing,bottleneck:bottleneck,sticks:sticks,flat:flat,estimatedTotal:estimatedTotal,slug:slug,
  mbTier:mbTier,brandOf:brandOf};
root.BF=BF;
if(typeof module!=='undefined'&&module.exports)module.exports=BF;
})(typeof globalThis!=='undefined'?globalThis:this);
