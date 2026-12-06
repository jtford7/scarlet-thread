const presets={
 all:{name:'Whole Bible',caption:'Biblical overview',person:'abraham',event:'call',border:'herod',story:'gospels'},
 gospels:{name:'Jesus’ ministry',caption:'c. AD 29–33',person:'jesus',event:'baptism',border:'gospel',story:'gospels'},
 finalweek:{name:'Final week',caption:'Jerusalem · AD 33',person:'jesus',event:'entry',border:'gospel',story:'finalweek'},
 acts:{name:'Acts & missions',caption:'c. AD 33–62',person:'paul',event:'pentecost',border:'roman200',story:'acts'},
 apostles:{name:'Apostles',caption:'Biblical journeys and optional traditions',person:'peter',event:'pentecost',border:'roman200',story:'acts'},
 letters:{name:'Letters & churches',caption:'Congregations and letter recipients',person:'john',event:'revelation',border:'roman200',story:'seven'},
 early:{name:'Early church',caption:'Selected witnesses · AD 62–200',person:'john',event:'clement-letter',border:'roman200',story:'early'}
};
const routes=[
{id:'paul1',owner:'paul',name:'Paul · first journey',color:'#B3203A',refs:'Acts 13-14',stops:['antioch','salamis','paphos','perga','pisidian','iconium','lystra','derbe','lystra','iconium','pisidian','perga','antioch']},
{id:'paul2',owner:'paul',name:'Paul · second journey',color:'#2E5E8E',refs:'Acts 15:36-18:22',stops:['antioch','derbe','lystra','troas','neapolis','philippi','amphipolis','apollonia','thessalonica','berea','athens','corinth','ephesus','caesarea','jerusalem','antioch']},
{id:'paul3',owner:'paul',name:'Paul · third journey',color:'#6E5A86',refs:'Acts 18:23-21:17',stops:['antioch','ephesus','philippi','corinth','philippi','troas','miletus','tyre','caesarea','jerusalem']},
{id:'paulrome',owner:'paul',name:'Paul · voyage to Rome',color:'#A07A2C',refs:'Acts 27-28',stops:['caesarea','sidon','myra','fairhavens','malta','syracuse','rhegium','puteoli','rome']},
{id:'peteracts',owner:'peter',name:'Peter · selected Acts journeys',color:'#5F6B3A',refs:'Acts 8:14-25; Acts 9:32-10:48',stops:['jerusalem','samaria','jerusalem','lydda','joppa','caesarea']},
{id:'johnacts',owner:'john',name:'John · Samaria mission',color:'#2F7A78',refs:'Acts 8:14-25',stops:['jerusalem','samaria','jerusalem']},
{id:'philipacts',owner:'philip-evangelist',name:'Philip the evangelist · selected stops',color:'#5C6684',refs:'Acts 8; Acts 21:8',stops:['jerusalem','samaria','gaza','caesarea']}
];
const stories={
 gospels:{name:'Jesus’ public ministry',ids:['baptism','cana','samaritan','calling','sermon-mount','paralytic','nain','storm','feeding','walking','peter-confession','transfiguration','lazarus','zacchaeus']},
 finalweek:{name:'Final week & resurrection',ids:['entry','temple-cleansing','supper','gethsemane','crucifixion','resurrection','emmaus','restoration','commission','ascension']},
 acts:{name:'The spread of the gospel in Acts',ids:['matthias','pentecost','temple-healing','stephen','samaria','ethiopian','conversion','tabitha','cornelius','antioch-church','james-death','mission-one','council','macedonian','philippi','bereans','areopagus','corinth-ministry','ephesus-ministry','miletus','arrest','caesarea-trials','shipwreck','rome']},
 paul1:{name:'Paul’s first journey',route:'paul1'},paul2:{name:'Paul’s second journey',route:'paul2'},paul3:{name:'Paul’s third journey',route:'paul3'},paulrome:{name:'Paul’s voyage to Rome',route:'paulrome'},
 seven:{name:'The seven churches of Revelation',ids:seven.map(k=>'church-'+k)},
 early:{name:'Early Christian witnesses',ids:['james-lord-death','nero','clement-letter','ignatius','pliny','polycarp']}
};
// Approximate editorial region divisions for orientation, not surveyed ancient borders.
const gospelRegions=[
{id:'galilee',name:'GALILEE',ruler:'Herod Antipas',center:[35.23,32.96],points:[[35.0,33.13],[35.23,33.2],[35.62,33.13],[35.63,32.9],[35.59,32.71],[35.55,32.59],[35.19,32.58],[34.98,32.76]],color:'#AEB592'},
{id:'samaria-region',name:'SAMARIA',ruler:'Roman Judea · Pontius Pilate',center:[35.07,32.39],points:[[34.92,32.61],[35.2,32.58],[35.55,32.59],[35.53,32.1],[35.3,31.99],[34.85,32.13]],color:'#D3C59F'},
{id:'judea-region',name:'JUDEA',ruler:'Roman Judea · Pontius Pilate',center:[35.02,31.6],points:[[34.85,32.13],[35.3,31.99],[35.53,32.1],[35.54,31.55],[35.36,31.12],[34.69,31.15],[34.46,31.5]],color:'#D3C59F'},
{id:'perea',name:'PEREA',ruler:'Herod Antipas',center:[35.76,31.97],points:[[35.55,32.42],[35.89,32.42],[36.0,32.03],[35.9,31.51],[35.56,31.53]],color:'#AEB592'},
{id:'philip',name:'PHILIP’S TETRARCHY',ruler:'Philip · northeastern territories',center:[35.98,33.12],points:[[35.62,33.4],[36.35,33.4],[36.48,32.8],[35.87,32.72],[35.64,32.9]],color:'#B4B8CC'}
];
const romanNames=[['ITALIA',13,42],['ACHAIA',23,38.3],['MACEDONIA',23,41.7],['ASIA',28,38.7],['BITHYNIA–PONTUS',31.4,41.1],['GALATIA',33,39.4],['CAPPADOCIA',36,39.5],['CILICIA',34.5,37.25],['LYCIA–PAMPHYLIA',30,36.7],['CYPRUS',33.2,35.45],['SYRIA',37.2,35.6],['JUDEA',35.7,31.4],['ARABIA',37.5,30.2],['AEGYPTUS',29.5,28.4],['CRETA–CYRENAICA',24.3,34.7],['SICILIA',14,37.8]];
const roads=[{name:'Via Egnatia · eastern corridor',points:[[19.45,41.31],[20.8,41.1],[21.34,41.03],[22.94,40.64],[23.49,40.64],[23.85,40.82],[24.29,41.01],[24.41,40.94]],source:'egnatia'},{name:'Via Appia · southern approach to Rome',points:[[14.12,40.82],[14.25,41.1],[13.6,41.25],[13.25,41.28],[12.5,41.9]],source:'awmc'}];
