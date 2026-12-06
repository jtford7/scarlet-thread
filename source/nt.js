/* Covenant: New Testament and early Christian context. Narrative summaries are not quotations. */
eras.splice(eras.indexOf('New creation'),0,'Early Christian witnesses');
Object.assign(places,{
 cana:['Cana',35.34,32.75,'Galilee · conventional identification; alternatives exist','John 2:1-11'],
 bethsaida:['Bethsaida',35.63,32.91,'Northeast shore · exact site debated','Mark 8:22-26; Luke 9:10'],
 magdala:['Magdala',35.51,32.83,'Galilee','Matthew 15:39'],
 nain:['Nain',35.35,32.63,'Galilee','Luke 7:11-17'],
 tiberias:['Tiberias',35.53,32.79,'Galilee','John 6:23'],
 galileesea:['Sea of Galilee',35.59,32.81,'Lake · event locations approximate','Mark 4:35-41; Matthew 14:22-33'],
 caesareaphilippi:['Caesarea Philippi',35.69,33.25,'Philip’s tetrarchy','Matthew 16:13-20'],
 caesarea:['Caesarea Maritima',34.9,32.5,'Judea · coastal administrative center','Acts 10; Acts 24-26'],
 joppa:['Joppa',34.75,32.05,'Judea · coastal city','Acts 9:36-43; Acts 10:9-23'],
 lydda:['Lydda',34.9,31.95,'Judea','Acts 9:32-35'],
 sychar:['Sychar',35.29,32.21,'Samaria · vicinity of Jacob’s well','John 4:1-42'],
 samaria:['Samaria / Sebaste',35.19,32.28,'Samaria · regional center','Acts 8:4-25'],
 bethany:['Bethany',35.26,31.77,'Judea · near Jerusalem','John 11; John 12:1-8'],
 olives:['Mount of Olives',35.25,31.78,'Jerusalem · eastern ridge','Luke 19:29-44; Acts 1:9-12'],
 jordan:['Jordan baptism area',35.55,31.84,'Traditional vicinity · exact location debated','Matthew 3:13-17; John 1:28'],
 emmaus:['Emmaus',35.07,31.84,'Illustrative candidate · identification disputed','Luke 24:13-35'],
 tyre:['Tyre',35.2,33.27,'Phoenicia','Mark 7:24-30; Acts 21:3-6'],
 sidon:['Sidon',35.37,33.56,'Phoenicia','Mark 7:31; Acts 27:3'],
 gaza:['Gaza',34.45,31.5,'Southern coastal region · road encounter not located','Acts 8:26-40'],
 salamis:['Salamis',33.9,35.18,'Cyprus','Acts 13:4-5'],paphos:['Paphos',32.41,34.76,'Cyprus','Acts 13:6-12'],
 perga:['Perga',30.85,36.96,'Pamphylia','Acts 13:13; Acts 14:25'],
 pisidian:['Pisidian Antioch',31.19,38.31,'Roman Galatia · distinct from Syrian Antioch','Acts 13:14-52'],
 iconium:['Iconium',32.49,37.87,'Roman Galatia','Acts 14:1-7'],lystra:['Lystra',32.35,37.57,'Lycaonia','Acts 14:8-20; Acts 16:1'],
 derbe:['Derbe',33.16,37.35,'Lycaonia · approximate identification','Acts 14:20-21'],
 troas:['Troas',26.16,39.75,'Asia','Acts 16:8-11; Acts 20:5-12']
});
Object.assign(places,{
 neapolis:['Neapolis',24.41,40.94,'Macedonia · port of Philippi','Acts 16:11'],
 amphipolis:['Amphipolis',23.85,40.82,'Macedonia','Acts 17:1'],apollonia:['Apollonia',23.49,40.64,'Macedonia · approximate','Acts 17:1'],
 thessalonica:['Thessalonica',22.94,40.64,'Macedonia','Acts 17:1-9; 1 Thessalonians 1'],berea:['Berea',22.2,40.52,'Macedonia','Acts 17:10-15'],
 cenchreae:['Cenchreae',22.99,37.88,'Achaia · eastern port of Corinth','Romans 16:1-2'],
 miletus:['Miletus',27.28,37.53,'Asia','Acts 20:15-38'],
 smyrna:['Smyrna',27.14,38.42,'Asia · church addressed in Revelation','Revelation 2:8-11'],
 pergamum:['Pergamum',27.18,39.12,'Asia · church addressed in Revelation','Revelation 2:12-17'],
 thyatira:['Thyatira',27.84,38.92,'Asia · church addressed in Revelation','Revelation 2:18-29'],
 sardis:['Sardis',28.04,38.49,'Asia · church addressed in Revelation','Revelation 3:1-6'],
 philadelphia:['Philadelphia',28.52,38.35,'Asia · church addressed in Revelation','Revelation 3:7-13'],
 laodicea:['Laodicea',29.11,37.84,'Asia · church addressed in Revelation','Revelation 3:14-22; Colossians 4:16'],
 colossae:['Colossae',29.26,37.79,'Asia · Lycus valley','Colossians 1:1-8'],hierapolis:['Hierapolis',29.12,37.93,'Asia · Lycus valley','Colossians 4:13'],
 myra:['Myra',29.99,36.26,'Lycia','Acts 27:5-6'],fairhavens:['Fair Havens',24.8,34.93,'Crete','Acts 27:8'],
 malta:['Malta',14.4,35.94,'Island · landing site not certain','Acts 28:1-10'],syracuse:['Syracuse',15.29,37.07,'Sicily','Acts 28:12'],
 rhegium:['Rhegium',15.65,38.11,'Southern Italy','Acts 28:13'],puteoli:['Puteoli',14.12,40.82,'Italy','Acts 28:13-14'],
 bithynia:['Bithynia',29.9,40.7,'Regional marker · Pliny’s correspondence, c. AD 112','1 Peter 1:1'],
 alexandria:['Alexandria',29.92,31.2,'Egypt · birthplace of Apollos','Acts 18:24'],
 scythia:['Scythia',33.5,46,'Broad regional marker · later apostolic tradition',''],
 parthia:['Parthia',54,35.5,'Broad regional marker · later apostolic tradition',''],
 india:['India',72,22,'Broad regional marker · later apostolic tradition; not a landing site','']
});
const extraPeople=[
['andrew','Andrew','One of the Twelve','Peter’s brother brings others to Jesus. John describes him bringing Peter to meet Jesus; Acts places him among the gathered apostles.','John 1:35-42; John 6:8-9; Acts 1:13',['bethsaida','jerusalem']],
['james-zebedee','James son of Zebedee','One of the Twelve','John’s brother witnesses key moments in Jesus’ ministry. Acts records his execution by Herod Agrippa I. He is distinct from James the Lord’s brother and James son of Alphaeus.','Mark 1:19-20; Mark 9:2; Acts 12:1-2',['capernaum','jerusalem']],
['philip-apostle','Philip the apostle','One of the Twelve','From Bethsaida, Philip brings Nathanael to Jesus. He must be distinguished from Philip the evangelist of Acts 8 and 21.','John 1:43-46; John 6:5-7; John 14:8-11; Acts 1:13',['bethsaida','jerusalem']],
['bartholomew','Bartholomew','One of the Twelve','Named in the apostolic lists. The identification with Nathanael is traditional, not an explicit statement of Scripture. No detailed post-Acts itinerary is established here.','Matthew 10:2-4; Acts 1:13',['jerusalem']],
['thomas','Thomas','One of the Twelve','Thomas voices both loyalty and uncertainty. The risen Jesus meets his demand for evidence, and Thomas confesses Him as Lord and God.','John 11:16; John 20:24-29; John 21:2',['jerusalem','galileesea']],
['matthew','Matthew','One of the Twelve','Called from the tax booth to follow Jesus. His later missionary destinations are not documented in the New Testament.','Matthew 9:9-13; Matthew 10:2-4; Acts 1:13',['capernaum','jerusalem']],
['james-alphaeus','James son of Alphaeus','One of the Twelve','Named in the apostolic lists. Sparse biblical information should not be filled with confident claims borrowed from other men named James.','Matthew 10:3; Acts 1:13',['jerusalem']],
['thaddaeus','Judas / Thaddaeus','One of the Twelve','Matthew names Thaddaeus; Luke names Judas son of James. The lists are commonly harmonized as the same apostle. John distinguishes Judas, not Iscariot.','Matthew 10:3; Luke 6:16; John 14:22; Acts 1:13',['jerusalem']],
['simon-zealot','Simon the Zealot','One of the Twelve','Named among the Twelve and the apostles gathered after Jesus’ ascension. The biblical text gives no later mission itinerary.','Luke 6:15; Acts 1:13',['jerusalem']],
['judas-iscariot','Judas Iscariot','One of the original Twelve','Judas betrays Jesus. Matthew and Acts describe his death with different details; Acts records the selection of Matthias to fill his place.','Matthew 26:14-16; Matthew 27:3-10; Acts 1:15-26',['jerusalem']],
['matthias','Matthias','Chosen to replace Judas','Chosen from those who accompanied Jesus’ ministry to become a witness of His resurrection with the apostles. Scripture records no subsequent journey for him.','Acts 1:15-26',['jerusalem']],
['james-lord','James, the Lord’s brother','Jerusalem church leader','The risen Jesus appears to James. He becomes a leading figure in Jerusalem and speaks at the council in Acts 15.','1 Corinthians 15:7; Galatians 1:19; Acts 15:13-21',['jerusalem']],
['philip-evangelist','Philip the evangelist','Witness in Samaria','One of the Seven, Philip proclaims Christ in Samaria and explains Isaiah to an Ethiopian official. Acts later places him in Caesarea.','Acts 6:5; Acts 8; Acts 21:8-9',['jerusalem','samaria','gaza','caesarea']],
['stephen','Stephen','Witness unto death','Stephen serves among the Seven and testifies before the council. His death precedes a scattering of believers who carry the message outward.','Acts 6-7; Acts 8:1-4',['jerusalem']],
['barnabas','Barnabas','Encourager and missionary','Barnabas welcomes Saul, serves the church at Antioch, and joins the first missionary journey. Later he returns to Cyprus with Mark.','Acts 4:36-37; Acts 9:26-27; Acts 11:22-26; Acts 13-15',['jerusalem','antioch','salamis','paphos','lystra']],
['timothy','Timothy','Paul’s co-worker','Timothy joins Paul in Acts 16 and serves alongside him in ministry. Paul’s letters encourage him to guard sound teaching and shepherd faithfully.','Acts 16:1-5; Philippians 2:19-24; 1 Timothy 1:3',['lystra','ephesus']],
['priscilla','Priscilla','Teacher and co-worker','Priscilla and Aquila work with Paul and explain the way of God more accurately to Apollos. Their ministry includes hospitality and a church in their house.','Acts 18:1-3; Acts 18:24-26; Romans 16:3-5',['rome','corinth','ephesus']],
['mary-magdalene','Mary Magdalene','Witness of the resurrection','Mary follows and supports Jesus’ ministry and witnesses His death and empty tomb. John records her encounter with the risen Jesus.','Luke 8:1-3; John 19:25; John 20:1-18',['magdala','jerusalem']],
['john-baptist','John the Baptist','Preparing the way','John calls Israel to repentance and baptizes Jesus. He is later imprisoned and killed under Herod Antipas.','Matthew 3; Mark 6:14-29; John 1:19-34',['jordan']]
];
extraPeople.forEach(([id,name,role,summary,refs,locations])=>people.push({id,name,era:['mary-magdalene','john-baptist','judas-iscariot'].includes(id)?'Jesus & Gospels':'Early church',date:'1st century AD',role,summary,refs,locations}));
const apostles=['peter','andrew','james-zebedee','john','philip-apostle','bartholomew','thomas','matthew','james-alphaeus','thaddaeus','simon-zealot','judas-iscariot','matthias','paul'];
relations.push(['peter','andrew','brothers','John 1:40'],['john','james-zebedee','brothers','Mark 1:19'],['paul','timothy','mentor and co-worker','Acts 16:1-5'],['paul','barnabas','missionary companions','Acts 13:1-3']);
people.find(p=>p.id==='peter').locations=['capernaum','jerusalem','samaria','lydda','joppa','caesarea'];
// Narrative sequences, not claims about an exact harmonized calendar.
const gospelEvents=[
['baptism','The baptism of Jesus','Beginning of public ministry',29.9,'John baptizes Jesus; the Spirit descends and the Father identifies His beloved Son.','Matthew 3:13-17; Luke 3:21-22',['jesus','john-baptist'],['jordan']],
['cana','Water becomes wine','Early ministry · John 2',30.1,'At a wedding in Cana, Jesus performs the first sign narrated in John and reveals His glory.','John 2:1-11',['jesus','mary'],['cana']],
['samaritan','The woman at the well','Public ministry · John 4',30.2,'At Jacob’s well, Jesus speaks of living water and worship in spirit and truth. Many Samaritans believe.','John 4:1-42',['jesus'],['sychar']],
['calling','Fishermen called to follow','Galilean ministry',30.3,'Jesus calls Simon, Andrew, James, and John to leave their nets and follow Him.','Mark 1:16-20',['jesus','peter','andrew','james-zebedee','john'],['capernaum','galileesea']],
['sermon-mount','The Sermon on the Mount','Galilean ministry · location approximate',30.4,'Jesus teaches about life in the kingdom: the Beatitudes, righteousness, prayer, trust, and obedience. The precise hillside is not identified.','Matthew 5-7',['jesus'],['galileesea']],
['paralytic','A paralytic forgiven and healed','Galilean ministry',30.5,'In Capernaum, Jesus heals the man lowered through a roof and demonstrates His authority to forgive sins.','Mark 2:1-12',['jesus'],['capernaum']],
['nain','A widow’s son raised','Galilean ministry',30.6,'Moved with compassion, Jesus raises a widow’s son at Nain.','Luke 7:11-17',['jesus'],['nain']],
['storm','Jesus calms the storm','Galilean ministry · lake marker',31,'Jesus stills the wind and sea. The disciples respond with awe at His authority. The crossing’s precise course is unknown.','Mark 4:35-41',['jesus','peter','john'],['galileesea']],
['feeding','The feeding of the five thousand','Galilean ministry · vicinity approximate',31.1,'Jesus feeds the crowd with five loaves and two fish. Luke associates the setting with the vicinity of Bethsaida.','Luke 9:10-17; John 6:1-15',['jesus','andrew','philip-apostle'],['bethsaida']],
['walking','Jesus walks on the water','Galilean ministry · lake marker',31.2,'Jesus comes to the disciples on the lake. Matthew also records Peter stepping onto the water.','Matthew 14:22-33; John 6:16-21',['jesus','peter'],['galileesea']],
['peter-confession','Peter confesses the Messiah','Later ministry',31.3,'Near Caesarea Philippi, Peter identifies Jesus as the Messiah. Jesus begins teaching about His coming suffering and resurrection.','Matthew 16:13-28',['jesus','peter'],['caesareaphilippi']],
['transfiguration','The transfiguration','Later ministry · mountain unidentified',31.4,'Peter, James, and John see Jesus’ glory with Moses and Elijah. The Gospels do not identify the mountain; no precise pin is assigned.','Mark 9:2-13',['jesus','peter','james-zebedee','john'],[]],
['lazarus','Lazarus raised at Bethany','Before the final Passover',32.5,'Jesus raises Lazarus after four days in the tomb and declares Himself the resurrection and the life.','John 11:1-44',['jesus'],['bethany']],
['zacchaeus','Zacchaeus receives Jesus','Journey toward Jerusalem',32.7,'At Jericho, Jesus calls Zacchaeus by name. The encounter displays salvation reaching an unlikely household.','Luke 19:1-10',['jesus'],['jericho']],
['entry','The entry into Jerusalem','Final week · AD 33',33.01,'Jesus approaches from the Mount of Olives and enters Jerusalem as the crowd welcomes Him.','Luke 19:28-44; John 12:12-19',['jesus'],['olives','jerusalem']],
['temple-cleansing','Jesus confronts temple commerce','Final week · Synoptic account',33.02,'Jesus drives out those buying and selling in the temple and teaches about its purpose as a house of prayer. John places a temple cleansing earlier; harmonizations differ.','Mark 11:15-19; John 2:13-22',['jesus'],['jerusalem']],
['supper','The Last Supper','Final week · AD 33',33.03,'Jesus shares the Passover meal with His disciples and speaks of His blood of the covenant.','Luke 22:7-23; 1 Corinthians 11:23-26',['jesus','peter','john','judas-iscariot'],['jerusalem']],
['gethsemane','Gethsemane and the arrest','Final week · AD 33',33.04,'Jesus prays on the Mount of Olives and submits to the Father’s will. Judas arrives with those who arrest Him.','Matthew 26:36-56; Luke 22:39-53',['jesus','peter','judas-iscariot'],['olives']],
['crucifixion','Trial and crucifixion','AD 33',33.05,'Jesus is tried before Pilate and crucified outside Jerusalem. The Gospels frame His death as central to God’s saving purpose.','Luke 23; John 18-19',['jesus','mary','mary-magdalene','john'],['jerusalem']],
['resurrection','The empty tomb and resurrection','AD 33',33.06,'The women discover the empty tomb; Jesus appears alive to His followers. The New Testament proclaims a bodily resurrection.','Luke 24:1-12; John 20; 1 Corinthians 15:1-8',['jesus','peter','john','thomas','mary-magdalene'],['jerusalem']],
['emmaus','On the road to Emmaus','Resurrection day · site disputed',33.07,'Jesus explains the Scriptures to two disciples, who recognize Him when He breaks bread. The location of Emmaus is disputed.','Luke 24:13-35',['jesus'],['emmaus']],
['restoration','Peter restored by the lake','After the resurrection',33.08,'The risen Jesus shares a meal with His disciples and commissions Peter to tend His sheep.','John 21',['jesus','peter','john','thomas'],['galileesea']],
['commission','The Great Commission','After the resurrection · Galilee',33.09,'Jesus commissions His disciples to make disciples of all nations, baptizing and teaching them. The mountain is not identified.','Matthew 28:16-20',['jesus','peter','john'],['galileesea']],
['ascension','The ascension','Forty days after the resurrection',33.1,'Jesus promises the Spirit’s power and ascends. His witnesses return to Jerusalem from the Mount of Olives.','Acts 1:1-12; Luke 24:50-53',['jesus','peter','john'],['olives','jerusalem']]
];
const actsEvents=[
['matthias','Matthias joins the apostles','Before Pentecost',33.11,'The gathered disciples select Matthias to take Judas’s place as a witness to the resurrection.','Acts 1:15-26',['matthias','peter'],['jerusalem']],
['temple-healing','Healing at the temple gate','Early Jerusalem church',33.3,'Peter and John encounter a man unable to walk. His healing becomes an occasion to testify to Jesus.','Acts 3-4',['peter','john'],['jerusalem']],
['stephen','Stephen’s witness and death','c. AD 34',34,'Stephen testifies before the council and is killed. Believers are scattered, taking the message beyond Jerusalem.','Acts 6-8:4',['stephen','paul'],['jerusalem']],
['samaria','The gospel reaches Samaria','c. AD 34',34.2,'Philip proclaims Christ in Samaria; Peter and John come from Jerusalem.','Acts 8:4-25',['philip-evangelist','peter','john'],['samaria']],
['ethiopian','Philip and the Ethiopian official','c. AD 34 · road vicinity',34.3,'On the road toward Gaza, Philip explains Isaiah in relation to Jesus and baptizes the official. The exact encounter site is unknown.','Acts 8:26-40',['philip-evangelist'],['gaza']],
['tabitha','Tabitha raised in Joppa','c. AD 30s',36,'Peter visits Lydda and then Joppa, where Tabitha is restored to life.','Acts 9:32-43',['peter'],['lydda','joppa']],
['cornelius','Cornelius and the Gentile household','c. AD 30s–40s',38,'Peter comes from Joppa to Caesarea. The Spirit falls on Gentile hearers as Peter proclaims Jesus.','Acts 10-11:18',['peter'],['joppa','caesarea']],
['antioch-church','The church grows in Antioch','c. AD 40s',43,'Barnabas and Saul teach in Antioch, where the disciples are first called Christians.','Acts 11:19-30',['barnabas','paul'],['antioch']],
['james-death','James son of Zebedee is killed','c. AD 44',44,'Herod Agrippa I has James killed with the sword. Acts then narrates Peter’s imprisonment and release.','Acts 12:1-19',['james-zebedee','peter'],['jerusalem']],
['mission-one','Paul and Barnabas sent out','c. AD 46–48',46,'The Antioch church sends Barnabas and Saul. Their ministry reaches Cyprus and cities of southern Asia Minor.','Acts 13-14',['paul','barnabas'],['antioch','salamis','paphos','perga','pisidian','iconium','lystra','derbe']],
['council','The Jerusalem council','c. AD 48–49',49,'The apostles and elders address whether Gentile believers must be circumcised. The discussion centers on God’s grace and the Gentile mission.','Acts 15:1-35',['peter','paul','barnabas','james-lord'],['jerusalem']],
['macedonian','The Macedonian vision','c. AD 49–50',49.5,'At Troas, Paul sees a vision calling him to Macedonia. The company crosses to Neapolis and travels to Philippi.','Acts 16:6-12',['paul','timothy'],['troas','neapolis','philippi']],
['philippi','Lydia and the Philippian jailer','c. AD 49–50',50,'In Philippi, Lydia receives the message and offers hospitality. Paul and Silas later witness to their jailer.','Acts 16:13-40',['paul','lydia'],['philippi']],
['bereans','Thessalonica and Berea','c. AD 50',50.1,'Paul teaches in Thessalonica and Berea; the Bereans examine the Scriptures in response to the message.','Acts 17:1-15',['paul'],['thessalonica','berea']],
['areopagus','Paul at the Areopagus','c. AD 50',50.2,'In Athens, Paul speaks of the Creator, human dependence on God, repentance, and the resurrection.','Acts 17:16-34',['paul'],['athens']],
['corinth-ministry','A church established in Corinth','c. AD 50–52',51,'Paul works with Priscilla and Aquila and teaches in Corinth. Acts records his appearance before Gallio.','Acts 18:1-18',['paul','priscilla'],['corinth']],
['ephesus-ministry','The word spreads from Ephesus','c. AD 53–56',54,'Paul teaches in Ephesus. Acts records public renunciation of magic and conflict involving the trade in shrines of Artemis.','Acts 19',['paul'],['ephesus']],
['miletus','Farewell to the Ephesian elders','c. AD 57',57,'At Miletus, Paul recalls his ministry and urges the elders to care for the church.','Acts 20:17-38',['paul'],['miletus']],
['arrest','Paul arrested in Jerusalem','c. AD 57',57.1,'Paul is seized in Jerusalem and taken into Roman custody. He speaks about his calling and testimony.','Acts 21:17-23:35',['paul'],['jerusalem']],
['caesarea-trials','Paul before governors and a king','c. AD 57–59/60',58,'In Caesarea, Paul appears before Felix, Festus, and Agrippa and appeals to Caesar.','Acts 24-26',['paul'],['caesarea']],
['shipwreck','Shipwreck and winter on Malta','c. AD 59–60',60,'Paul’s voyage to Rome ends in shipwreck on Malta. The precise wreck location is uncertain.','Acts 27-28:10',['paul'],['fairhavens','malta']]
];
const mkEvents=(rows,era,topic)=>rows.map(([id,name,date,year,summary,refs,persons,locations])=>({id,name,date,year,summary,refs,persons,locations,era,topic,evidence:'Biblical account'}));
// Replace broad duplicated milestones with expanded sequences; retain IDs used by earlier links.
for(const e of events){e.topic=e.era==='Jesus & Gospels'?'gospels':e.era==='Early church'?'acts':'ot';e.evidence='Biblical account';}
events.push(...mkEvents(gospelEvents,'Jesus & Gospels','gospels'),...mkEvents(actsEvents,'Early church','acts'));
const letterRows=[
['letter-romans','The letter to Rome','c. AD 56–58',57,'Paul writes to believers in Rome about the gospel, justification, life in the Spirit, and God’s purposes for Jews and Gentiles. The marker shows the recipients, not a proven writing location.','Romans 1:1-17; Romans 3-8',['paul'],['rome']],
['letter-corinthians','Letters to Corinth','c. AD 50s',55,'Paul addresses divisions, holiness, spiritual gifts, resurrection, reconciliation, and generosity among the Corinthians.','1 Corinthians 1; 1 Corinthians 12-15; 2 Corinthians 5',['paul'],['corinth']],
['letter-philippians','The letter to Philippi','Imprisonment setting · date debated',61,'Paul writes about partnership in the gospel and the humility of Christ. Rome, Ephesus, and Caesarea have been proposed as the imprisonment setting; the marker identifies the recipients.','Philippians 1-2',['paul','timothy'],['philippi']],
['letter-colossians','The letter to Colossae','c. AD 60s · traditional dating',62,'Colossians centers on Christ’s supremacy and the believer’s new life. Authorship and dating are debated in scholarship; this overview follows Pauline attribution.','Colossians 1-3',['paul'],['colossae']],
['letter-thessalonians','Letters to Thessalonica','c. AD 50–52 · traditional dating',51,'The letters encourage steadfastness, holiness, and hope in Christ’s return.','1 Thessalonians 1; 1 Thessalonians 4-5; 2 Thessalonians 2',['paul'],['thessalonica']],
['revelation','John on Patmos','Often c. AD 95; earlier dating proposed',95,'Revelation identifies its author as John on Patmos. It addresses seven actual churches in Asia and presents visions of Christ’s victory.','Revelation 1',['john'],['patmos']]
];
events.push(...mkEvents(letterRows,'Early church','letters'));
const seven=['ephesus','smyrna','pergamum','thyatira','sardis','philadelphia','laodicea'];
const sevenRefs=['Revelation 2:1-7','Revelation 2:8-11','Revelation 2:12-17','Revelation 2:18-29','Revelation 3:1-6','Revelation 3:7-13','Revelation 3:14-22'];
const sevenNotes=['Christ calls the church to recover its first love.','Christ encourages faithfulness amid suffering.','Christ confronts compromise while recognizing steadfast testimony.','Christ commends service and endurance but rebukes tolerated false teaching.','Christ calls a spiritually complacent church to wake up.','Christ recognizes patient endurance and holds out an open door.','Christ rebukes self-sufficiency and calls for repentance.'];
seven.forEach((k,i)=>events.push({id:'church-'+k,name:'The church in '+places[k][0],date:'Revelation’s setting · date debated',year:95+i/100,summary:sevenNotes[i]+' This pin identifies the congregation addressed, not a documented visit by John.',refs:sevenRefs[i],persons:['john'],locations:[k],era:'Early church',topic:'letters',evidence:'Biblical account'}));
const historicalEvents=[
['james-lord-death','James, the Lord’s brother, killed',62,'c. AD 62','Josephus reports the execution of James, identified as the brother of Jesus called Christ. This is not the James killed in Acts 12.',['james-lord'],['jerusalem'],['josephus-james'],'Historical report'],
['nero','Nero’s persecution in Rome',64,'AD 64','Tacitus describes Nero blaming Christians after Rome’s fire and reports their punishment. He writes several decades after the events.',['peter','paul'],['rome'],['tacitus','clement'],'Historical report'],
['apostolic-rome','Peter and Paul: Roman martyrdom traditions',67,'Traditionally the AD 60s','Early Christian witnesses remember the suffering of Peter and Paul. Eusebius later locates their deaths in Rome; details of the executions belong to the tradition, not Acts.',['peter','paul'],['rome'],['clement','eusebius2','eusebius3'],'Later tradition'],
['thomas-east','Thomas and eastern mission traditions',70,'1st-century mission claimed by later texts','Eusebius associates Thomas with Parthia; the apocryphal Acts of Thomas associates him with India. These sources do not establish a recoverable travel itinerary.',['thomas'],['parthia','india'],['eusebius3','acts-thomas'],'Later tradition'],
['andrew-north','Andrew and Scythia',70.1,'1st-century mission claimed by later tradition','Eusebius preserves a tradition connecting Andrew with Scythia. This map uses a broad region marker, not a known destination or route.',['andrew'],['scythia'],['eusebius3'],'Later tradition'],
['john-ephesus','John associated with Ephesus',96,'Late 1st century · later testimony','Eusebius preserves the tradition that John lived and died at Ephesus. Identifying every ancient reference to John with the apostle remains a matter for careful study.',['john'],['ephesus'],['eusebius3'],'Later tradition'],
['clement-letter','Rome writes to Corinth',96,'Often c. AD 96','First Clement urges the Corinthian church toward peace and order. Its recollection of Peter and Paul is an important early Christian witness.',[],['rome','corinth'],['clement'],'Historical report'],
['ignatius','Ignatius writes to the Ephesians',110,'Early 2nd century · date debated','Ignatius’s letter addresses the Ephesian church with themes of unity, discipleship, and Christ. It is a post-New-Testament source, not Scripture.',[],['ephesus'],['ignatius'],'Historical report'],
['pliny','Pliny asks Trajan about Christians',112,'c. AD 112','Pliny describes interrogating Christians in Bithynia-Pontus and asks the emperor how to proceed. The exchange provides a Roman provincial perspective.',[],['bithynia'],['pliny'],'Historical report'],
['polycarp','The martyrdom of Polycarp',155,'Mid-2nd century · exact year debated','A letter from the church at Smyrna recounts Polycarp’s death. It is Christian martyr literature and should be read with attention to its theological aims.',[],['smyrna'],['polycarp'],'Historical report']
];
historicalEvents.forEach(([id,name,year,date,summary,persons,locations,sourceIds,evidence])=>events.push({id,name,year,date,summary,persons,locations,sourceIds,evidence,refs:'',era:'Early Christian witnesses',topic:'history'}));
events.sort((a,b)=>{const rank=e=>e.id==='creation'?-10000:e.id==='flood'?-9000:e.id==='renewal'?10000:e.year??0;return rank(a)-rank(b)});
const addedSources=[
['josephus-james','Ancient writers','Antiquities 20.9.1: James','Josephus · c. AD 93–94','https://www.perseus.tufts.edu/hopper/text?doc=J.+AJ+20.9.1','Reports the killing of James, the brother of Jesus called Christ. Useful for Jerusalem’s first-century context; it does not provide a biography of James.'],
['tacitus','Ancient writers','Annals 15.44: Nero and the Christians','Tacitus · early 2nd century','https://www.perseus.tufts.edu/hopper/text?doc=Tac.+Ann.+15.44','A hostile Roman account connecting Christus’s execution with Pilate and describing Nero’s punishment of Christians. Written after the events, not eyewitness testimony to Jesus’ ministry.'],
['pliny','Ancient writers','Letters 10.96–97: Christians in Bithynia','Pliny and Trajan · c. AD 112','https://www.attalus.org/old/pliny10b.html#96','An exchange about provincial treatment of Christians. It also describes Christian worship and conduct from an outside observer’s perspective.'],
['clement','Early church fathers','First Clement, especially chapters 5 and 42–44','Church of Rome to Corinth · often dated c. AD 96','https://www.newadvent.org/fathers/1010.htm','An early appeal for church order that recalls Peter and Paul’s sufferings. Its wording does not supply every detail found in later martyrdom stories.'],
['eusebius2','Early church fathers','Church History, Book II','Eusebius · early 4th century','https://www.newadvent.org/fathers/250102.htm','A retrospective Christian history using earlier sources. Chapter 25 concerns Peter and Paul in Rome; chapter 23 concerns James. Evaluate the earlier witnesses as well as Eusebius’s synthesis.'],
['eusebius3','Early church fathers','Church History, Book III, chapter 1','Eusebius, drawing on Origen · early 4th century','https://www.newadvent.org/fathers/250103.htm','Preserves traditions about Thomas in Parthia, Andrew in Scythia, John in Asia, and Peter’s death. These are later reports, not first-century route logs.'],
['ignatius','Early church fathers','Letter to the Ephesians','Ignatius of Antioch · early 2nd century','https://www.newadvent.org/fathers/0104.htm','An early Christian letter on unity, church life, and Christ. Distinguish these historical writings from the New Testament’s inspired letters.'],
['polycarp','Early church fathers','Martyrdom of Polycarp','Church of Smyrna · 2nd-century account','https://www.newadvent.org/fathers/0102.htm','A church’s narrative of its bishop’s death. The exact year and textual history are discussed by scholars; the work is not a neutral court transcript.'],
['acts-thomas','Later traditions','Acts of Thomas','Apocryphal apostolic narrative · later than the apostles','https://www.newadvent.org/fathers/0823.htm','Connects Thomas with India. Its narrative and theological features require caution; it cannot establish the exact ports, dates, or roads of an apostolic journey.'],
['thomas-death','Later traditions','Consummation of Thomas','Apocryphal martyrdom account','https://www.newadvent.org/fathers/0824.htm','A later narrative of Thomas’s death. Included to make the source of a tradition visible, not to present its details as confirmed history.'],
['bartholomew-tradition','Later traditions','Martyrdom of Bartholomew','Apocryphal martyrdom account','https://www.newadvent.org/fathers/0825.htm','A later account linking Bartholomew with India. Competing destinations and the text’s genre prevent a confident route reconstruction.'],
['p52','Manuscripts & archaeology','Rylands Greek manuscripts and the John fragment','University of Manchester Library','https://www.library.manchester.ac.uk/rylands/special-collections/a-to-z/detail/?keyword=greek+manuscripts','The collection describes an early papyrus fragment of John. Its dating is approximate; a manuscript witnesses to textual transmission, not independently to every narrated event.'],
['p52-images','Manuscripts & archaeology','Digital manuscript record: P52','Center for the Study of New Testament Manuscripts','https://manuscripts.csntm.org/manuscript/View/GA_P52','A manuscript catalog record for the papyrus held at Manchester. Use with the library’s description to explore material evidence for the transmission of John.'],
['piper-acts','Commentary','Acts 2: sermons and studies','John Piper and other contributors · Desiring God','https://www.desiringgod.org/scripture/acts/2','A collection of expositions on Pentecost. Interpretive commentary should be tested against the passage and distinguished from historical evidence.'],
['spurgeon-risen','Commentary','The Lord Is Risen Indeed','Charles H. Spurgeon · The Spurgeon Library','https://www.spurgeon.org/sermons/the-lord-is-risen-indeed','A sermon on Christ’s resurrection and its significance for believers. The linked sermon uses its own Bible translation; Scripture links within Covenant remain CSB.'],
['herod-study','Reference & research','Herod: historical and biblical context','Encyclopedia of the Bible · Bible Gateway','https://www.biblegateway.com/resources/encyclopedia-of-the-bible/Herod','A reference discussion distinguishing members of the Herodian dynasty. Useful alongside Matthew, Luke, Acts, and Josephus rather than as a replacement for the primary texts.'],
['pliny-research','Reference & research','Pliny 10.96: text and commentary','Dickinson College Commentaries','https://dcc.dickinson.edu/pliny-letters/10-96','An academic text and commentary for close reading of Pliny’s letter. Helps distinguish the Latin wording from broader claims about empire-wide policy.'],
['awmc','Maps & geography','Ancient World Mapping Center geodata','AWMC · University of North Carolina at Chapel Hill','https://github.com/AWMC/geodata','Source for the Herodian kingdom and AD 200 province boundaries. These are explicitly dated reconstructions; AD 200 borders must not be projected onto Jesus’ ministry.'],
['egnatia','Maps & geography','Via Egnatia','Livius · ancient history reference','https://www.livius.org/articles/place/via-egnatia/','Context for the Roman road across the Balkans. Scarlet Thread’s road overlay connects selected corridor points and does not trace an excavated road surface.']
];
addedSources.forEach(([id,type,name,author,url,text])=>sources.push({id,type,name,author,url,text}));
for(const e of events){if(e.id==='crucifixion')e.sourceIds=['tacitus'];if(e.id==='resurrection')e.sourceIds=['spurgeon-risen'];if(e.id==='pentecost')e.sourceIds=['piper-acts'];if(e.id==='revelation')e.sourceIds=['eusebius3'];}
const traditions={
 peter:{text:'Clement recalls Peter’s suffering; Eusebius later reports his martyrdom in Rome. The inverted crucifixion detail comes from later testimony, not Acts.',sources:['clement','eusebius3'],places:['rome']},
 paul:{text:'Acts ends with Paul alive in Rome. Early Christian testimony remembers his suffering, and Eusebius later locates his martyrdom there under Nero.',sources:['clement','eusebius2'],places:['rome']},
 andrew:{text:'Eusebius preserves a tradition assigning Andrew to Scythia. No exact travel route follows from this report.',sources:['eusebius3'],places:['scythia']},
 thomas:{text:'Parthia appears in Eusebius’s report, while the apocryphal Acts of Thomas associates him with India. The map shows regions only, not a verified itinerary.',sources:['eusebius3','acts-thomas','thomas-death'],places:['parthia','india']},
 john:{text:'Eusebius associates John with Ephesus. Revelation explicitly names Patmos, but the apostolic identification of its author remains a separate historical question.',sources:['eusebius3'],places:['ephesus']},
 bartholomew:{text:'The apocryphal Martyrdom of Bartholomew associates him with India. Scarlet Thread does not draw a travel route from this late account.',sources:['bartholomew-tradition'],places:['india']}
};

// Ordering coordinates follow the narrative; displayed dates retain their uncertainty.
Object.assign(events.find(e=>e.id==='pentecost'),{year:33.2});
events.sort((a,b)=>a.year-b.year);
