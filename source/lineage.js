// Family lines from the biblical genealogies, drawn as a scrollable tree on each person's profile.
// One person per line: id|Name|parents|reference|note. Parents are comma-separated ids; "~" before an id means
// "descendant of" with generations skipped (drawn dashed). Ids that match a People profile link to it.
// Spouse lines start with "+": +id,id|reference. Parent and spouse links in relations (data.js, ot.js, nt.js) merge in too.
const lineageData=`
adam|Adam||Genesis 2:7|
eve|Eve||Genesis 2:21-23|
cain|Cain|adam,eve|Genesis 4:1|
abel|Abel|adam,eve|Genesis 4:2|
seth|Seth|adam,eve|Genesis 4:25; Genesis 5:3|
enoch-cain|Enoch|cain|Genesis 4:17|Cain names a city after him.
irad|Irad|enoch-cain|Genesis 4:18|
mehujael|Mehujael|irad|Genesis 4:18|
methushael|Methushael|mehujael|Genesis 4:18|
lamech-cain|Lamech|methushael|Genesis 4:18-24|Boasts of vengeance seventy-seven times.
adah-lamech|Adah|||Genesis 4:19|
zillah|Zillah|||Genesis 4:19|
jabal|Jabal|lamech-cain,adah-lamech|Genesis 4:20|Father of those who live in tents with livestock.
jubal|Jubal|lamech-cain,adah-lamech|Genesis 4:21|Father of all who play the lyre and flute.
tubal-cain|Tubal-cain|lamech-cain,zillah|Genesis 4:22|Forger of bronze and iron tools.
naamah-cain|Naamah|lamech-cain,zillah|Genesis 4:22|
enosh|Enosh|seth|Genesis 4:26; Genesis 5:6|Then people began to call on the name of the Lord.
kenan|Kenan|enosh|Genesis 5:9|
mahalalel|Mahalalel|kenan|Genesis 5:12|
jared|Jared|mahalalel|Genesis 5:15|
enoch|Enoch|jared|Genesis 5:18-24|Walked with God and was taken.
methuselah|Methuselah|enoch|Genesis 5:21-27|Lived 969 years.
lamech|Lamech|methuselah|Genesis 5:25-31|Names Noah, hoping for relief from the curse.
noah|Noah|lamech|Genesis 5:28-32|
shem|Shem|noah|Genesis 5:32; Genesis 10:21-31|
ham|Ham|noah|Genesis 5:32; Genesis 10:6-20|
japheth|Japheth|noah|Genesis 5:32; Genesis 10:2-5|
gomer|Gomer|japheth|Genesis 10:2|
magog|Magog|japheth|Genesis 10:2|
madai|Madai|japheth|Genesis 10:2|Linked with the Medes.
javan|Javan|japheth|Genesis 10:2|Linked with the Greeks (Ionians).
tubal|Tubal|japheth|Genesis 10:2|
meshech|Meshech|japheth|Genesis 10:2|
tiras|Tiras|japheth|Genesis 10:2|
ashkenaz|Ashkenaz|gomer|Genesis 10:3|
riphath|Riphath|gomer|Genesis 10:3|
togarmah|Togarmah|gomer|Genesis 10:3|
elishah|Elishah|javan|Genesis 10:4|
tarshish|Tarshish|javan|Genesis 10:4|
kittim|Kittim|javan|Genesis 10:4|Linked with Cyprus.
dodanim|Dodanim|javan|Genesis 10:4|
cush|Cush|ham|Genesis 10:6|
mizraim|Mizraim|ham|Genesis 10:6|The Hebrew name for Egypt.
put|Put|ham|Genesis 10:6|
canaan|Canaan|ham|Genesis 10:6; Genesis 9:25|
seba|Seba|cush|Genesis 10:7|
havilah-cush|Havilah|cush|Genesis 10:7|
sabtah|Sabtah|cush|Genesis 10:7|
raamah|Raamah|cush|Genesis 10:7|
sabteca|Sabteca|cush|Genesis 10:7|
nimrod|Nimrod|cush|Genesis 10:8-12|
sheba-raamah|Sheba|raamah|Genesis 10:7|
dedan-raamah|Dedan|raamah|Genesis 10:7|
ludim|Ludim|mizraim|Genesis 10:13|
casluhim|Casluhim|mizraim|Genesis 10:14|The Philistines came from them.
caphtorim|Caphtorim|mizraim|Genesis 10:14|
sidon|Sidon|canaan|Genesis 10:15|
heth|Heth|canaan|Genesis 10:15|Ancestor of the Hittites.
elam|Elam|shem|Genesis 10:22|
asshur|Asshur|shem|Genesis 10:22|Linked with Assyria.
arpachshad|Arpachshad|shem|Genesis 10:22; Genesis 11:10-13|
lud|Lud|shem|Genesis 10:22|
aram|Aram|shem|Genesis 10:22-23|Linked with the Arameans.
uz-aram|Uz|aram|Genesis 10:23|
shelah-shem|Shelah|arpachshad|Genesis 11:12-15|Luke 3:36 places Cainan between Arpachshad and Shelah.
eber|Eber|shelah-shem|Genesis 11:14-17|
peleg|Peleg|eber|Genesis 10:25; Genesis 11:16-19|In his days the earth was divided.
joktan|Joktan|eber|Genesis 10:25-30|
almodad|Almodad|joktan|Genesis 10:26|
sheleph|Sheleph|joktan|Genesis 10:26|
hazarmaveth|Hazarmaveth|joktan|Genesis 10:26|
jerah|Jerah|joktan|Genesis 10:26|
hadoram|Hadoram|joktan|Genesis 10:27|
uzal|Uzal|joktan|Genesis 10:27|
diklah|Diklah|joktan|Genesis 10:27|
obal|Obal|joktan|Genesis 10:28|
abimael|Abimael|joktan|Genesis 10:28|
sheba-joktan|Sheba|joktan|Genesis 10:28|
ophir|Ophir|joktan|Genesis 10:29|
havilah-joktan|Havilah|joktan|Genesis 10:29|
jobab|Jobab|joktan|Genesis 10:29|
reu|Reu|peleg|Genesis 11:18-21|
serug|Serug|reu|Genesis 11:20-23|
nahor-elder|Nahor|serug|Genesis 11:22-25|
terah|Terah|nahor-elder|Genesis 11:24-32|
abraham|Abraham|terah|Genesis 11:26|
nahor|Nahor|terah|Genesis 11:26; Genesis 22:20-24|
haran|Haran|terah|Genesis 11:26-28|Dies in Ur before his father.
sarah|Sarah|terah|Genesis 11:29; Genesis 20:12|Abraham calls her his father’s daughter, not his mother’s.
lot|Lot|haran|Genesis 11:27|
milcah|Milcah|haran|Genesis 11:29|
iscah|Iscah|haran|Genesis 11:29|
moab|Moab|lot|Genesis 19:37|Ancestor of the Moabites.
ben-ammi|Ben-ammi|lot|Genesis 19:38|Ancestor of the Ammonites.
uz-nahor|Uz|nahor,milcah|Genesis 22:21|
buz|Buz|nahor,milcah|Genesis 22:21|
kemuel|Kemuel|nahor,milcah|Genesis 22:21|
bethuel|Bethuel|nahor,milcah|Genesis 22:22-23|
rebekah|Rebekah|bethuel|Genesis 22:23; Genesis 24:15|
laban|Laban|bethuel|Genesis 24:29; Genesis 28:5|
leah|Leah|laban|Genesis 29:16|
rachel|Rachel|laban|Genesis 29:16|
hagar|Hagar||Genesis 16:1|Sarah’s Egyptian servant.
keturah|Keturah||Genesis 25:1|
ishmael|Ishmael|abraham,hagar|Genesis 16:15|
isaac|Isaac|abraham,sarah|Genesis 21:1-5|
zimran|Zimran|abraham,keturah|Genesis 25:2|
jokshan|Jokshan|abraham,keturah|Genesis 25:2-3|
medan|Medan|abraham,keturah|Genesis 25:2|
midian|Midian|abraham,keturah|Genesis 25:2-4|Ancestor of the Midianites.
ishbak|Ishbak|abraham,keturah|Genesis 25:2|
shuah|Shuah|abraham,keturah|Genesis 25:2|
sheba-jokshan|Sheba|jokshan|Genesis 25:3|
dedan-jokshan|Dedan|jokshan|Genesis 25:3|
ephah|Ephah|midian|Genesis 25:4|
epher|Epher|midian|Genesis 25:4|
nebaioth|Nebaioth|ishmael|Genesis 25:13|Ishmael’s firstborn.
kedar|Kedar|ishmael|Genesis 25:13|
adbeel|Adbeel|ishmael|Genesis 25:13|
mibsam|Mibsam|ishmael|Genesis 25:13|
mishma|Mishma|ishmael|Genesis 25:14|
dumah|Dumah|ishmael|Genesis 25:14|
massa|Massa|ishmael|Genesis 25:14|
hadad-ishmael|Hadad|ishmael|Genesis 25:15|
tema|Tema|ishmael|Genesis 25:15|
jetur|Jetur|ishmael|Genesis 25:15|
naphish|Naphish|ishmael|Genesis 25:15|
kedemah|Kedemah|ishmael|Genesis 25:15|
basemath|Basemath|ishmael|Genesis 36:3; Genesis 28:9|Called Mahalath in Genesis 28:9.
esau|Esau|isaac,rebekah|Genesis 25:25|Also called Edom.
jacob|Jacob|isaac,rebekah|Genesis 25:26|Renamed Israel.
adah-esau|Adah|~heth|Genesis 36:2|Daughter of Elon the Hittite.
oholibamah|Oholibamah||Genesis 36:2|Daughter of Anah.
eliphaz|Eliphaz|esau,adah-esau|Genesis 36:4|
reuel-esau|Reuel|esau,basemath|Genesis 36:4|
jeush|Jeush|esau,oholibamah|Genesis 36:5|
jalam|Jalam|esau,oholibamah|Genesis 36:5|
korah-esau|Korah|esau,oholibamah|Genesis 36:5|
teman|Teman|eliphaz|Genesis 36:11|
omar|Omar|eliphaz|Genesis 36:11|
kenaz-edom|Kenaz|eliphaz|Genesis 36:11|
timna|Timna||Genesis 36:12|Eliphaz’s concubine.
amalek|Amalek|eliphaz,timna|Genesis 36:12|Ancestor of the Amalekites.
bilhah|Bilhah||Genesis 29:29|Rachel’s servant.
zilpah|Zilpah||Genesis 29:24|Leah’s servant.
reuben|Reuben|jacob,leah|Genesis 29:32|
simeon|Simeon|jacob,leah|Genesis 29:33|
levi|Levi|jacob,leah|Genesis 29:34|
judah|Judah|jacob,leah|Genesis 29:35|
dan|Dan|jacob,bilhah|Genesis 30:6|
naphtali|Naphtali|jacob,bilhah|Genesis 30:8|
gad|Gad|jacob,zilpah|Genesis 30:11|
asher|Asher|jacob,zilpah|Genesis 30:13|
issachar|Issachar|jacob,leah|Genesis 30:18|
zebulun|Zebulun|jacob,leah|Genesis 30:20|
dinah|Dinah|jacob,leah|Genesis 30:21; Genesis 34|
joseph|Joseph|jacob,rachel|Genesis 30:22-24|
benjamin|Benjamin|jacob,rachel|Genesis 35:18|
hanoch|Hanoch|reuben|Genesis 46:9|
pallu|Pallu|reuben|Genesis 46:9|
hezron-reuben|Hezron|reuben|Genesis 46:9|
carmi-reuben|Carmi|reuben|Genesis 46:9|
eliab-reuben|Eliab|pallu|Numbers 26:8|
nemuel|Nemuel|eliab-reuben|Numbers 26:9|
dathan|Dathan|eliab-reuben|Numbers 16:1; Numbers 26:9|Joins Korah’s rebellion.
abiram|Abiram|eliab-reuben|Numbers 16:1; Numbers 26:9|Joins Korah’s rebellion.
jemuel|Jemuel|simeon|Genesis 46:10|
jamin|Jamin|simeon|Genesis 46:10|
ohad|Ohad|simeon|Genesis 46:10|
jachin|Jachin|simeon|Genesis 46:10|
zohar|Zohar|simeon|Genesis 46:10|
shaul-simeon|Shaul|simeon|Genesis 46:10|Son of a Canaanite woman.
tola|Tola|issachar|Genesis 46:13|
puvah|Puvah|issachar|Genesis 46:13|
iob|Iob|issachar|Genesis 46:13|Called Jashub in Numbers 26:24.
shimron|Shimron|issachar|Genesis 46:13|
sered|Sered|zebulun|Genesis 46:14|
elon-zebulun|Elon|zebulun|Genesis 46:14|
jahleel|Jahleel|zebulun|Genesis 46:14|
ziphion|Ziphion|gad|Genesis 46:16|
haggi|Haggi|gad|Genesis 46:16|
shuni|Shuni|gad|Genesis 46:16|
ezbon|Ezbon|gad|Genesis 46:16|
eri|Eri|gad|Genesis 46:16|
arodi|Arodi|gad|Genesis 46:16|
areli|Areli|gad|Genesis 46:16|
imnah|Imnah|asher|Genesis 46:17|
ishvah|Ishvah|asher|Genesis 46:17|
ishvi-asher|Ishvi|asher|Genesis 46:17|
beriah-asher|Beriah|asher|Genesis 46:17|
serah|Serah|asher|Genesis 46:17|Daughter of Asher.
heber-asher|Heber|beriah-asher|Genesis 46:17|
malchiel|Malchiel|beriah-asher|Genesis 46:17|
hushim|Hushim|dan|Genesis 46:23|
jahzeel|Jahzeel|naphtali|Genesis 46:24|
guni|Guni|naphtali|Genesis 46:24|
jezer|Jezer|naphtali|Genesis 46:24|
shillem|Shillem|naphtali|Genesis 46:24|
bela|Bela|benjamin|Genesis 46:21|
becher|Becher|benjamin|Genesis 46:21|
ashbel|Ashbel|benjamin|Genesis 46:21|
gera|Gera|benjamin|Genesis 46:21|
naaman-benjamin|Naaman|benjamin|Genesis 46:21|
ehi|Ehi|benjamin|Genesis 46:21|
rosh|Rosh|benjamin|Genesis 46:21|
muppim|Muppim|benjamin|Genesis 46:21|
huppim|Huppim|benjamin|Genesis 46:21|
ard|Ard|benjamin|Genesis 46:21|
asenath|Asenath||Genesis 41:45|Daughter of Potiphera, priest of On.
manasseh|Manasseh|joseph,asenath|Genesis 41:51|
ephraim|Ephraim|joseph,asenath|Genesis 41:52|
machir|Machir|manasseh|Numbers 26:29|
gilead|Gilead|machir|Numbers 26:29|
abiezer|Abiezer|gilead|Numbers 26:30; Joshua 17:2|Called Iezer in Numbers.
hepher|Hepher|gilead|Numbers 26:32|
zelophehad|Zelophehad|hepher|Numbers 26:33; Numbers 27:1|Had daughters and no sons.
mahlah|Mahlah|zelophehad|Numbers 27:1-7|The daughters win an inheritance in the land.
noah-daughter|Noah|zelophehad|Numbers 27:1|Daughter of Zelophehad.
hoglah|Hoglah|zelophehad|Numbers 27:1|
milcah-zel|Milcah|zelophehad|Numbers 27:1|
tirzah|Tirzah|zelophehad|Numbers 27:1|
joash-gideon|Joash the Abiezrite|~abiezer|Judges 6:11|
gideon|Gideon|joash-gideon|Judges 6:11|
jether|Jether|gideon|Judges 8:20|Gideon’s firstborn.
abimelech|Abimelech|gideon|Judges 8:31; Judges 9|Son of a concubine in Shechem; makes himself king.
jotham-gideon|Jotham|gideon|Judges 9:5-21|The only son to escape Abimelech; tells the parable of the trees.
gilead-jephthah|Gilead|||Judges 11:1|
jephthah|Jephthah|gilead-jephthah|Judges 11:1|
shuthelah|Shuthelah|ephraim|Numbers 26:35; 1 Chronicles 7:20|
beriah-ephraim|Beriah|ephraim|1 Chronicles 7:23|Named in grief after sons were killed in a raid.
rephah|Rephah|beriah-ephraim|1 Chronicles 7:25|
resheph|Resheph|beriah-ephraim|1 Chronicles 7:25|
telah|Telah|rephah|1 Chronicles 7:25|
tahan|Tahan|telah|1 Chronicles 7:25|
ladan|Ladan|tahan|1 Chronicles 7:26|
ammihud|Ammihud|ladan|1 Chronicles 7:26|
elishama-ephraim|Elishama|ammihud|1 Chronicles 7:26; Numbers 1:10|Leader of Ephraim in the wilderness.
nun|Nun|elishama-ephraim|1 Chronicles 7:27|
joshua|Joshua|nun|1 Chronicles 7:27; Exodus 33:11|
gershon|Gershon|levi|Exodus 6:16-17|
kohath|Kohath|levi|Exodus 6:16-18|
merari|Merari|levi|Exodus 6:16-19|
jochebed|Jochebed|levi|Exodus 6:20; Numbers 26:59|Amram’s aunt; born to Levi in Egypt.
libni|Libni|gershon|Exodus 6:17|
shimei-gershon|Shimei|gershon|Exodus 6:17|
mahli|Mahli|merari|Exodus 6:19|
mushi|Mushi|merari|Exodus 6:19|
amram|Amram|kohath|Exodus 6:18-20|
izhar|Izhar|kohath|Exodus 6:18-21|
hebron-kohath|Hebron|kohath|Exodus 6:18|
uzziel|Uzziel|kohath|Exodus 6:18-22|
mishael-levite|Mishael|uzziel|Exodus 6:22; Leviticus 10:4|Carries out the bodies of Nadab and Abihu.
elzaphan|Elzaphan|uzziel|Exodus 6:22|
aaron|Aaron|amram,jochebed|Exodus 6:20|
moses|Moses|amram,jochebed|Exodus 6:20|
miriam|Miriam|amram,jochebed|Numbers 26:59|
korah|Korah|izhar|Exodus 6:21; Numbers 16:1|
nepheg-levite|Nepheg|izhar|Exodus 6:21|
zichri|Zichri|izhar|Exodus 6:21|
ebiasaph|Ebiasaph|korah|1 Chronicles 6:37; Exodus 6:24|The sons of Korah did not die in the rebellion (Numbers 26:11).
assir|Assir|ebiasaph|1 Chronicles 6:37|Exodus 6:24 lists Assir among Korah’s sons.
tahath|Tahath|assir|1 Chronicles 6:37|
zephaniah-levite|Zephaniah|tahath|1 Chronicles 6:36|
azariah-levite|Azariah|zephaniah-levite|1 Chronicles 6:36|
joel-levite|Joel|azariah-levite|1 Chronicles 6:36|
elkanah-1|Elkanah|joel-levite|1 Chronicles 6:36|
amasai|Amasai|elkanah-1|1 Chronicles 6:35|
mahath|Mahath|amasai|1 Chronicles 6:35|
elkanah-2|Elkanah|mahath|1 Chronicles 6:35|
zuph|Zuph|elkanah-2|1 Chronicles 6:35; 1 Samuel 1:1|
toah|Toah|zuph|1 Chronicles 6:34|Called Tohu in 1 Samuel 1:1.
eliel|Eliel|toah|1 Chronicles 6:34|Called Elihu in 1 Samuel 1:1.
jeroham|Jeroham|eliel|1 Chronicles 6:34; 1 Samuel 1:1|
elkanah|Elkanah|jeroham|1 Samuel 1:1|A man of Ramathaim in Ephraim’s hill country; Chronicles lists him among the Levites.
hannah|Hannah||1 Samuel 1:2|
peninnah|Peninnah||1 Samuel 1:2|
samuel|Samuel|elkanah,hannah|1 Samuel 1:20; 1 Chronicles 6:33-38|
joel-samuel|Joel|samuel|1 Samuel 8:2|
abijah-samuel|Abijah|samuel|1 Samuel 8:2|
heman|Heman the singer|joel-samuel|1 Chronicles 6:33|A temple musician under David.
gershom|Gershom|moses,zipporah|Exodus 2:22; Exodus 18:3|
eliezer-moses|Eliezer|moses,zipporah|Exodus 18:4|
jonathan-levite|Jonathan|gershom|Judges 18:30|Priest of the Danites’ idol.
jethro|Jethro||Exodus 3:1; Exodus 2:18|Priest of Midian, also called Reuel.
zipporah|Zipporah|jethro|Exodus 2:21|
elisheba|Elisheba|amminadab|Exodus 6:23|Sister of Nahshon; so the priestly and royal lines meet.
nadab|Nadab|aaron,elisheba|Exodus 6:23; Leviticus 10:1-2|
abihu|Abihu|aaron,elisheba|Exodus 6:23; Leviticus 10:1-2|
eleazar|Eleazar|aaron,elisheba|Exodus 6:23; Numbers 20:25-28|High priest after Aaron.
ithamar|Ithamar|aaron,elisheba|Exodus 6:23|
phinehas|Phinehas|eleazar|Exodus 6:25; Numbers 25:7-13|Given a covenant of perpetual priesthood.
abishua|Abishua|phinehas|1 Chronicles 6:4|
bukki|Bukki|abishua|1 Chronicles 6:5|
uzzi|Uzzi|bukki|1 Chronicles 6:5|
zerahiah|Zerahiah|uzzi|1 Chronicles 6:6|
meraioth|Meraioth|zerahiah|1 Chronicles 6:6|
amariah-1|Amariah|meraioth|1 Chronicles 6:7|
ahitub-1|Ahitub|amariah-1|1 Chronicles 6:7|
zadok|Zadok|ahitub-1|1 Chronicles 6:8; 2 Samuel 8:17|Priest under David; anoints Solomon.
ahimaaz|Ahimaaz|zadok|1 Chronicles 6:8; 2 Samuel 15:27|
azariah-1|Azariah|ahimaaz|1 Chronicles 6:9|
johanan-priest|Johanan|azariah-1|1 Chronicles 6:9|
azariah-2|Azariah|johanan-priest|1 Chronicles 6:10|Served in Solomon’s temple.
amariah-2|Amariah|azariah-2|1 Chronicles 6:11|
ahitub-2|Ahitub|amariah-2|1 Chronicles 6:11|
zadok-2|Zadok|ahitub-2|1 Chronicles 6:12|
shallum-priest|Shallum|zadok-2|1 Chronicles 6:12|
hilkiah|Hilkiah|shallum-priest|1 Chronicles 6:13; 2 Kings 22:8|Finds the Book of the Law under Josiah.
azariah-3|Azariah|hilkiah|1 Chronicles 6:13|
seraiah|Seraiah|azariah-3|1 Chronicles 6:14; 2 Kings 25:18-21|Chief priest executed by Babylon.
jehozadak|Jehozadak|seraiah|1 Chronicles 6:15|Taken into exile.
jeshua|Jeshua (Joshua)|jehozadak|Ezra 3:2; Haggai 1:1; Zechariah 3|High priest of the return.
ezra|Ezra|~seraiah|Ezra 7:1-5|Ezra 7 traces him to Aaron through Seraiah, skipping generations.
eli|Eli|~ithamar|1 Samuel 1:9; 1 Kings 2:27; 1 Chronicles 24:3|Priest at Shiloh, of Ithamar’s line.
hophni|Hophni|eli|1 Samuel 2:34|
phinehas-eli|Phinehas|eli|1 Samuel 2:34; 1 Samuel 4:19-22|
ichabod|Ichabod|phinehas-eli|1 Samuel 4:21|“The glory has departed.”
ahitub-eli|Ahitub|phinehas-eli|1 Samuel 14:3|
ahijah-priest|Ahijah|ahitub-eli|1 Samuel 14:3|
ahimelech|Ahimelech|ahitub-eli|1 Samuel 22:9-19|Killed by Saul for helping David.
abiathar|Abiathar|ahimelech|1 Samuel 22:20; 1 Kings 2:26-27|Escapes to David; later removed by Solomon.
shua|Shua|||Genesis 38:2|A Canaanite.
bath-shua|Shua’s daughter|shua|Genesis 38:2; 1 Chronicles 2:3|Called Bath-shua in Chronicles.
er|Er|judah,bath-shua|Genesis 38:3-7|
onan|Onan|judah,bath-shua|Genesis 38:4-10|
shelah|Shelah|judah,bath-shua|Genesis 38:5|
tamar|Tamar|||Genesis 38:6|
perez|Perez|judah,tamar|Genesis 38:29; Ruth 4:18|
zerah|Zerah|judah,tamar|Genesis 38:30|
hezron|Hezron|perez|Ruth 4:18; 1 Chronicles 2:5|
hamul|Hamul|perez|Genesis 46:12|
zabdi|Zabdi (Zimri)|zerah|Joshua 7:1; 1 Chronicles 2:6|
ethan-zerah|Ethan|zerah|1 Chronicles 2:6; 1 Kings 4:31|Famed for wisdom.
heman-zerah|Heman|zerah|1 Chronicles 2:6; 1 Kings 4:31|
carmi|Carmi|zabdi|Joshua 7:1|
achan|Achan|carmi|Joshua 7:1-26|Takes devoted things at Jericho.
ram|Ram|hezron|Ruth 4:19; Matthew 1:3|Luke 3:33 reads Admin and Arni here.
jerahmeel|Jerahmeel|hezron|1 Chronicles 2:9|
caleb-hezron|Caleb (Chelubai)|hezron|1 Chronicles 2:9; 1 Chronicles 2:18|Not Caleb son of Jephunneh.
amminadab|Amminadab|ram|Ruth 4:19|
nahshon|Nahshon|amminadab|Ruth 4:20; Numbers 1:7|Leader of Judah in the wilderness.
salmon|Salmon|nahshon|Ruth 4:20-21; Matthew 1:4-5|
rahab|Rahab|||Joshua 2|
boaz|Boaz|salmon,rahab|Ruth 4:21; Matthew 1:5|
elimelech|Elimelech|||Ruth 1:2|
naomi|Naomi||Ruth 1:2|
mahlon|Mahlon|elimelech,naomi|Ruth 1:2; Ruth 4:10|Ruth’s first husband.
chilion|Chilion|elimelech,naomi|Ruth 1:2|
ruth|Ruth|~moab|Ruth 1:4|A Moabite.
orpah|Orpah|~moab|Ruth 1:4|
obed|Obed|boaz,ruth|Ruth 4:17|
jesse|Jesse|obed|Ruth 4:22; 1 Samuel 16|
eliab|Eliab|jesse|1 Samuel 16:6; 1 Chronicles 2:13|
abinadab-jesse|Abinadab|jesse|1 Samuel 16:8|
shimea|Shimea (Shammah)|jesse|1 Samuel 16:9; 1 Chronicles 2:13|
nethanel|Nethanel|jesse|1 Chronicles 2:14|
raddai|Raddai|jesse|1 Chronicles 2:14|
ozem|Ozem|jesse|1 Chronicles 2:15|
david|David|jesse|1 Samuel 16:13; 1 Chronicles 2:15|
zeruiah|Zeruiah|jesse|1 Chronicles 2:16|David’s sister.
abigail-jesse|Abigail|jesse|1 Chronicles 2:16|David’s sister.
abishai|Abishai|zeruiah|1 Chronicles 2:16|
joab|Joab|zeruiah|1 Chronicles 2:16|
asahel|Asahel|zeruiah|1 Chronicles 2:16; 2 Samuel 2:18-23|
jether-ishmaelite|Jether|||1 Chronicles 2:17|An Ishmaelite.
amasa|Amasa|jether-ishmaelite,abigail-jesse|2 Samuel 17:25; 1 Chronicles 2:17|Absalom’s commander, killed by Joab.
jonadab|Jonadab|shimea|2 Samuel 13:3|
jonathan-shimea|Jonathan|shimea|2 Samuel 21:21|Kills a giant at Gath.
ahinoam-david|Ahinoam of Jezreel||1 Samuel 25:43|
abigail|Abigail||1 Samuel 25:3|
talmai|Talmai|||2 Samuel 3:3|King of Geshur.
maacah-david|Maacah|talmai|2 Samuel 3:3|
haggith|Haggith||2 Samuel 3:4|
abital|Abital||2 Samuel 3:4|
eglah|Eglah||2 Samuel 3:5|
ahithophel|Ahithophel||2 Samuel 15:12; 2 Samuel 23:34|David’s counselor who joins Absalom.
eliam|Eliam|ahithophel|2 Samuel 23:34|One of David’s mighty men.
bathsheba|Bathsheba|eliam|2 Samuel 11:3|
amnon|Amnon|david,ahinoam-david|2 Samuel 3:2|
chileab|Chileab (Daniel)|david,abigail|2 Samuel 3:3; 1 Chronicles 3:1|
absalom|Absalom|david,maacah-david|2 Samuel 3:3|
tamar-david|Tamar|david,maacah-david|2 Samuel 13:1|
adonijah|Adonijah|david,haggith|2 Samuel 3:4; 1 Kings 1|
shephatiah|Shephatiah|david,abital|2 Samuel 3:4|
ithream|Ithream|david,eglah|2 Samuel 3:5|
shammua|Shammua (Shimea)|david,bathsheba|2 Samuel 5:14; 1 Chronicles 3:5|
shobab|Shobab|david,bathsheba|2 Samuel 5:14; 1 Chronicles 3:5|
nathan-david|Nathan|david,bathsheba|2 Samuel 5:14; Luke 3:31|Luke traces Jesus’ line through him.
solomon|Solomon|david,bathsheba|2 Samuel 12:24|
ibhar|Ibhar|david|2 Samuel 5:15|
elishua|Elishua|david|2 Samuel 5:15|
nepheg|Nepheg|david|2 Samuel 5:15|
japhia|Japhia|david|2 Samuel 5:15|
elishama-david|Elishama|david|2 Samuel 5:16|
eliada|Eliada|david|2 Samuel 5:16|
eliphelet|Eliphelet|david|2 Samuel 5:16|
tamar-absalom|Tamar|absalom|2 Samuel 14:27|A beautiful woman.
maacah|Maacah|absalom|1 Kings 15:2; 2 Chronicles 11:20-21|“Daughter” of Absalom (Abishalom); possibly granddaughter.
naamah|Naamah|~ben-ammi|1 Kings 14:21|An Ammonite.
taphath|Taphath|solomon|1 Kings 4:11|
basemath-solomon|Basemath|solomon|1 Kings 4:15|
rehoboam|Rehoboam|solomon,naamah|1 Kings 14:21; Matthew 1:7|
abijah|Abijah (Abijam)|rehoboam,maacah|1 Kings 15:1-2; Matthew 1:7|
asa|Asa|abijah|1 Kings 15:8; Matthew 1:7|
shilhi|Shilhi|||1 Kings 22:42|
azubah|Azubah|shilhi|1 Kings 22:42|
jehoshaphat|Jehoshaphat|asa,azubah|1 Kings 22:41-42; Matthew 1:8|
jehoram|Jehoram (Joram)|jehoshaphat|2 Kings 8:16; Matthew 1:8|
athaliah|Athaliah|ahab|2 Kings 8:18; 2 Kings 8:26; 2 Kings 11|Seizes Judah’s throne.
ahaziah|Ahaziah|jehoram,athaliah|2 Kings 8:25-26|Matthew skips from Joram to Uzziah.
jehosheba|Jehosheba|jehoram|2 Kings 11:2|Hides the infant Joash.
zibiah|Zibiah of Beersheba||2 Kings 12:1|
joash|Joash (Jehoash)|ahaziah,zibiah|2 Kings 11:2; 2 Kings 12:1|
jehoaddan|Jehoaddan of Jerusalem||2 Kings 14:2|
amaziah|Amaziah|joash,jehoaddan|2 Kings 14:1-2|
jecoliah|Jecoliah of Jerusalem||2 Kings 15:2|
uzziah|Uzziah (Azariah)|amaziah,jecoliah|2 Kings 15:1-2; Matthew 1:8|
jerusha|Jerusha|~zadok|2 Kings 15:33|Daughter of a Zadok.
jotham|Jotham|uzziah,jerusha|2 Kings 15:32-33; Matthew 1:9|
ahaz|Ahaz|jotham|2 Kings 16:1; Matthew 1:9|
abi|Abi (Abijah)||2 Kings 18:2|Daughter of Zechariah.
hezekiah|Hezekiah|ahaz,abi|2 Kings 18:1-2; Matthew 1:9|
hephzibah|Hephzibah||2 Kings 21:1|
manasseh-king|Manasseh|hezekiah,hephzibah|2 Kings 21:1; Matthew 1:10|
meshullemeth|Meshullemeth||2 Kings 21:19|
amon|Amon|manasseh-king,meshullemeth|2 Kings 21:19; Matthew 1:10|
jedidah|Jedidah||2 Kings 22:1|
josiah|Josiah|amon,jedidah|2 Kings 22:1; Matthew 1:10|
hamutal|Hamutal||2 Kings 23:31|
zebidah|Zebidah||2 Kings 23:36|
johanan-josiah|Johanan|josiah|1 Chronicles 3:15|Josiah’s firstborn.
jehoahaz|Jehoahaz (Shallum)|josiah,hamutal|2 Kings 23:31|
jehoiakim|Jehoiakim|josiah,zebidah|2 Kings 23:34-36|
zedekiah|Zedekiah (Mattaniah)|josiah,hamutal|2 Kings 24:17-18|
nehushta|Nehushta||2 Kings 24:8|
jehoiachin|Jehoiachin (Jeconiah)|jehoiakim,nehushta|2 Kings 24:8; Matthew 1:11|
gedaliah-zeph|Gedaliah|amariah-zeph|Zephaniah 1:1|
amariah-zeph|Amariah|hezekiah|Zephaniah 1:1|Zephaniah 1:1 names a Hezekiah four generations back, likely the king.
cushi|Cushi|gedaliah-zeph|Zephaniah 1:1|
zephaniah|Zephaniah|cushi|Zephaniah 1:1|
neri|Neri|melchi-2|Luke 3:27|
shealtiel|Shealtiel|jehoiachin,neri|1 Chronicles 3:17; Matthew 1:12; Luke 3:27|Matthew names Jeconiah as his father; Luke names Neri.
pedaiah|Pedaiah|jehoiachin|1 Chronicles 3:18-19|1 Chronicles 3:19 calls Zerubbabel his son.
malchiram|Malchiram|jehoiachin|1 Chronicles 3:18|
shenazzar|Shenazzar|jehoiachin|1 Chronicles 3:18|
zerubbabel|Zerubbabel|shealtiel|Ezra 3:2; Haggai 1:1; Matthew 1:12|
meshullam-z|Meshullam|zerubbabel|1 Chronicles 3:19|
hananiah-z|Hananiah|zerubbabel|1 Chronicles 3:19|
shelomith|Shelomith|zerubbabel|1 Chronicles 3:19|Daughter of Zerubbabel.
abiud|Abiud|zerubbabel|Matthew 1:13|
eliakim-m|Eliakim|abiud|Matthew 1:13|
azor|Azor|eliakim-m|Matthew 1:13|
zadok-m|Zadok|azor|Matthew 1:14|
achim|Achim|zadok-m|Matthew 1:14|
eliud|Eliud|achim|Matthew 1:14|
eleazar-m|Eleazar|eliud|Matthew 1:15|
matthan|Matthan|eleazar-m|Matthew 1:15|
jacob-m|Jacob|matthan|Matthew 1:15-16|
mattatha|Mattatha|nathan-david|Luke 3:31|
menna|Menna|mattatha|Luke 3:31|
melea|Melea|menna|Luke 3:31|
eliakim-l|Eliakim|melea|Luke 3:30|
jonam|Jonam|eliakim-l|Luke 3:30|
joseph-l1|Joseph|jonam|Luke 3:30|
judah-l|Judah|joseph-l1|Luke 3:30|
simeon-l|Simeon|judah-l|Luke 3:30|
levi-l1|Levi|simeon-l|Luke 3:29|
matthat-l1|Matthat|levi-l1|Luke 3:29|
jorim|Jorim|matthat-l1|Luke 3:29|
eliezer-l|Eliezer|jorim|Luke 3:29|
joshua-l|Joshua|eliezer-l|Luke 3:29|
er-l|Er|joshua-l|Luke 3:28|
elmadam|Elmadam|er-l|Luke 3:28|
cosam|Cosam|elmadam|Luke 3:28|
addi|Addi|cosam|Luke 3:28|
melchi-2|Melchi|addi|Luke 3:28|
rhesa|Rhesa|zerubbabel|Luke 3:27|
joanan|Joanan|rhesa|Luke 3:27|
joda|Joda|joanan|Luke 3:26|
josech|Josech|joda|Luke 3:26|
semein|Semein|josech|Luke 3:26|
mattathias-2|Mattathias|semein|Luke 3:26|
maath|Maath|mattathias-2|Luke 3:26|
naggai|Naggai|maath|Luke 3:25|
esli|Esli|naggai|Luke 3:25|
nahum-l|Nahum|esli|Luke 3:25|
amos-l|Amos|nahum-l|Luke 3:25|
mattathias-1|Mattathias|amos-l|Luke 3:25|
joseph-l2|Joseph|mattathias-1|Luke 3:24|
jannai|Jannai|joseph-l2|Luke 3:24|
melchi-1|Melchi|jannai|Luke 3:24|
levi-l2|Levi|melchi-1|Luke 3:24|
matthat-l2|Matthat|levi-l2|Luke 3:24|
heli|Heli|matthat-l2|Luke 3:23|Many read Luke’s list as Mary’s line, with Heli as her father.
joseph-nazareth|Joseph of Nazareth|jacob-m,heli|Matthew 1:16; Luke 3:23|Matthew names Jacob as his father; Luke names Heli.
mary|Mary||Luke 1:26-38|A relative of Elizabeth (Luke 1:36).
jesus|Jesus Christ|mary,joseph-nazareth|Matthew 1:18-25; Luke 3:23|Conceived by the Holy Spirit; Joseph is His legal father.
james-lord|James|mary,joseph-nazareth|Mark 6:3; Galatians 1:19|Views differ on whether Jesus’ brothers are Mary’s younger sons, Joseph’s sons by an earlier marriage, or cousins.
joses|Joses (Joseph)|mary,joseph-nazareth|Mark 6:3; Matthew 13:55|
jude|Judas (Jude)|mary,joseph-nazareth|Mark 6:3; Jude 1|
simon-brother|Simon|mary,joseph-nazareth|Mark 6:3|
sisters-jesus|Jesus’ sisters|mary,joseph-nazareth|Mark 6:3|Unnamed.
apheah|Aphiah|~benjamin|1 Samuel 9:1|A Benjaminite.
becorath|Becorath|apheah|1 Samuel 9:1|
zeror|Zeror|becorath|1 Samuel 9:1|
abiel|Abiel|zeror|1 Samuel 9:1; 1 Samuel 14:51|
kish|Kish|abiel|1 Samuel 9:1|1 Chronicles 8:33 names Ner as his father.
ner|Ner|abiel|1 Samuel 14:51|
abner|Abner|ner|1 Samuel 14:50|Saul’s commander.
ahimaaz-saul|Ahimaaz|||1 Samuel 14:50|
ahinoam-saul|Ahinoam|ahimaaz-saul|1 Samuel 14:50|Saul’s wife.
saul|Saul|kish|1 Samuel 9:2|
rizpah|Rizpah||2 Samuel 3:7; 2 Samuel 21:8-14|Saul’s concubine; guards her sons’ bodies.
jonathan|Jonathan|saul,ahinoam-saul|1 Samuel 14:49|
ishvi|Ishvi|saul,ahinoam-saul|1 Samuel 14:49|
malchishua|Malchishua|saul,ahinoam-saul|1 Samuel 14:49; 1 Samuel 31:2|
abinadab-saul|Abinadab|saul|1 Chronicles 8:33; 1 Samuel 31:2|
ish-bosheth|Ish-bosheth (Eshbaal)|saul|2 Samuel 2:8-10; 1 Chronicles 8:33|Reigns two years after Saul.
merab|Merab|saul,ahinoam-saul|1 Samuel 14:49; 1 Samuel 18:17-19|
michal|Michal|saul,ahinoam-saul|1 Samuel 14:49|
armoni|Armoni|saul,rizpah|2 Samuel 21:8|
mephibosheth-saul|Mephibosheth|saul,rizpah|2 Samuel 21:8|
mephibosheth|Mephibosheth (Merib-baal)|jonathan|2 Samuel 4:4; 2 Samuel 9|Lame in both feet; eats at David’s table.
mica|Mica|mephibosheth|2 Samuel 9:12|
gera-ehud|Gera|~benjamin|Judges 3:15|
ehud|Ehud|gera-ehud|Judges 3:15|Left-handed judge.
kish-mordecai|Kish|~benjamin|Esther 2:5|
shimei-mordecai|Shimei|kish-mordecai|Esther 2:5|
jair-mordecai|Jair|shimei-mordecai|Esther 2:5|
mordecai|Mordecai|jair-mordecai|Esther 2:5|
abihail|Abihail|shimei-mordecai|Esther 2:15|Mordecai’s uncle; placing him as Jair’s brother is an inference.
esther|Esther (Hadassah)|abihail|Esther 2:7; Esther 2:15|Raised by her cousin Mordecai.
paul-father|Paul’s father|~benjamin|Acts 23:6; Philippians 3:5|A Pharisee, unnamed.
paul|Paul|paul-father|Philippians 3:5; Romans 11:1|Of the tribe of Benjamin.
paul-sister|Paul’s sister|paul-father|Acts 23:16|
paul-nephew|Paul’s nephew|paul-sister|Acts 23:16|Warns of the plot against Paul.
jephunneh|Jephunneh|||Numbers 13:6|A Kenizzite (Numbers 32:12).
caleb|Caleb|jephunneh|Numbers 13:6; Joshua 14:6-14|
achsah|Achsah|caleb|Joshua 15:16-19|
iru|Iru|caleb|1 Chronicles 4:15|
kenaz|Kenaz|||Judges 1:13|Judges calls him Caleb’s younger brother.
othniel|Othniel|kenaz|Judges 1:13; Judges 3:9-11|First of the judges.
manoah|Manoah|~dan|Judges 13:2|
samson|Samson|manoah|Judges 13:24|
abinoam|Abinoam|~naphtali|Judges 4:6|
barak|Barak|abinoam|Judges 4:6|From Kedesh in Naphtali.
phanuel|Phanuel|~asher|Luke 2:36|
anna|Anna|phanuel|Luke 2:36-38|Prophetess in the temple.
nebat|Nebat|~ephraim|1 Kings 11:26|An Ephraimite.
jeroboam|Jeroboam|nebat|1 Kings 11:26|
nadab-king|Nadab|jeroboam|1 Kings 14:20; 1 Kings 15:25-28|
abijah-jeroboam|Abijah|jeroboam|1 Kings 14:1-18|Dies as a child, as Ahijah foretold.
ahijah-baasha|Ahijah|~issachar|1 Kings 15:27|
baasha|Baasha|ahijah-baasha|1 Kings 15:27-33|
elah-king|Elah|baasha|1 Kings 16:8|
omri|Omri|||1 Kings 16:16-28|Builds Samaria.
ahab|Ahab|omri|1 Kings 16:28-30|
ethbaal|Ethbaal|||1 Kings 16:31|King of the Sidonians.
jezebel|Jezebel|ethbaal|1 Kings 16:31|
ahaziah-israel|Ahaziah|ahab,jezebel|1 Kings 22:40; 1 Kings 22:51-53|
joram-israel|Joram (Jehoram)|ahab|2 Kings 3:1|
nimshi|Nimshi|||2 Kings 9:2|
jehoshaphat-nimshi|Jehoshaphat|nimshi|2 Kings 9:2|
jehu|Jehu|jehoshaphat-nimshi|2 Kings 9:2|
jehoahaz-israel|Jehoahaz|jehu|2 Kings 10:35; 2 Kings 13:1|
jehoash-israel|Jehoash (Joash)|jehoahaz-israel|2 Kings 13:10|
jeroboam-ii|Jeroboam II|jehoash-israel|2 Kings 14:16; 2 Kings 14:23-29|
zechariah-king|Zechariah|jeroboam-ii|2 Kings 15:8-12|Last of Jehu’s dynasty.
gadi|Gadi|||2 Kings 15:14|
menahem|Menahem|gadi|2 Kings 15:14-22|
pekahiah|Pekahiah|menahem|2 Kings 15:23|
remaliah|Remaliah|||2 Kings 15:25|
pekah|Pekah|remaliah|2 Kings 15:25-31|
elah-hoshea|Elah|||2 Kings 15:30|
hoshea-king|Hoshea|elah-hoshea|2 Kings 17:1-6|Last king of Israel.
amoz|Amoz|||Isaiah 1:1|
isaiah|Isaiah|amoz|Isaiah 1:1|
shear-jashub|Shear-jashub|isaiah|Isaiah 7:3|“A remnant will return.”
maher-shalal|Maher-shalal-hash-baz|isaiah|Isaiah 8:3|“Swift to the plunder.”
hilkiah-anathoth|Hilkiah|||Jeremiah 1:1|A priest in Anathoth.
jeremiah|Jeremiah|hilkiah-anathoth|Jeremiah 1:1|
buzi|Buzi|||Ezekiel 1:3|A priest.
ezekiel|Ezekiel|buzi|Ezekiel 1:3|
amittai|Amittai|||Jonah 1:1; 2 Kings 14:25|
jonah|Jonah|amittai|Jonah 1:1|
beeri|Beeri|||Hosea 1:1|
hosea|Hosea|beeri|Hosea 1:1|
diblaim|Diblaim|||Hosea 1:3|
gomer-hosea|Gomer|diblaim|Hosea 1:3|
jezreel-hosea|Jezreel|hosea,gomer-hosea|Hosea 1:4|
lo-ruhamah|Lo-ruhamah|gomer-hosea|Hosea 1:6|“No compassion.”
lo-ammi|Lo-ammi|gomer-hosea|Hosea 1:9|“Not my people.”
iddo|Iddo|||Zechariah 1:1; Ezra 5:1|
berechiah|Berechiah|iddo|Zechariah 1:1|
zechariah-prophet|Zechariah|berechiah|Zechariah 1:1|
pethuel|Pethuel|||Joel 1:1|
joel|Joel|pethuel|Joel 1:1|
shaphat|Shaphat|||1 Kings 19:16|
elisha|Elisha|shaphat|1 Kings 19:16-19|
mahseiah|Mahseiah|||Jeremiah 32:12|
neriah|Neriah|mahseiah|Jeremiah 32:12|
baruch|Baruch|neriah|Jeremiah 32:12; Jeremiah 36:4|
seraiah-neriah|Seraiah|neriah|Jeremiah 51:59|Quartermaster who carries Jeremiah’s scroll to Babylon.
hacaliah|Hacaliah|||Nehemiah 1:1|
nehemiah|Nehemiah|hacaliah|Nehemiah 1:1|
hanani|Hanani|hacaliah|Nehemiah 1:2; Nehemiah 7:2|Nehemiah’s brother.
beor|Beor|||Numbers 22:5|
balaam|Balaam|beor|Numbers 22:5|
job|Job||Job 1:1|
jemimah|Jemimah|job|Job 42:14|
keziah|Keziah|job|Job 42:14|
keren-happuch|Keren-happuch|job|Job 42:14|
hammedatha|Hammedatha|~amalek|Esther 3:1|The Agagite.
haman|Haman|hammedatha|Esther 3:1|
zeresh|Zeresh||Esther 5:10|
parshandatha|Parshandatha|haman,zeresh|Esther 9:7|
dalphon|Dalphon|haman,zeresh|Esther 9:7|
aspatha|Aspatha|haman,zeresh|Esther 9:7|
poratha|Poratha|haman,zeresh|Esther 9:8|
adalia|Adalia|haman,zeresh|Esther 9:8|
aridatha|Aridatha|haman,zeresh|Esther 9:8|
parmashta|Parmashta|haman,zeresh|Esther 9:9|
arisai|Arisai|haman,zeresh|Esther 9:9|
aridai|Aridai|haman,zeresh|Esther 9:9|
vaizatha|Vaizatha|haman,zeresh|Esther 9:9|
nebuchadnezzar|Nebuchadnezzar|||2 Kings 24:1|
evil-merodach|Evil-merodach|nebuchadnezzar|2 Kings 25:27; Jeremiah 52:31|Releases Jehoiachin from prison.
belshazzar|Belshazzar|~nebuchadnezzar|Daniel 5:2; Daniel 5:11|Daniel calls Nebuchadnezzar his father; Babylonian records name Nabonidus.
zechariah-priest|Zechariah|~abijah-division|Luke 1:5|Priest of the division of Abijah.
abijah-division|Abijah|~eleazar|1 Chronicles 24:10|Head of the eighth priestly division.
elizabeth|Elizabeth|~aaron|Luke 1:5|A descendant of Aaron and a relative of Mary.
john-baptist|John the Baptist|zechariah-priest,elizabeth|Luke 1:13; Luke 1:57-63|
zebedee|Zebedee||Mark 1:19-20|A Galilean fisherman.
zebedee-wife|Mother of Zebedee’s sons||Matthew 20:20; Matthew 27:56|Often identified with Salome (Mark 15:40).
james-zebedee|James|zebedee,zebedee-wife|Mark 1:19|
john|John|zebedee,zebedee-wife|Mark 1:19|
john-jonah|John (Jonah)|||John 1:42; Matthew 16:17|Simon Peter is “son of John” (Bar-Jonah).
peter|Simon Peter|john-jonah|John 1:42; John 21:15|
andrew|Andrew|john-jonah|John 1:40-42|
alphaeus|Alphaeus|||Mark 3:18|
james-alphaeus|James|alphaeus|Mark 3:18|
alphaeus-levi|Alphaeus (Levi’s father)|||Mark 2:14|May or may not be the same Alphaeus as James’s father.
matthew|Matthew (Levi)|alphaeus-levi|Mark 2:14; Matthew 9:9|
james-thaddaeus|James (father of Judas)|||Luke 6:16|
thaddaeus|Judas (Thaddaeus)|james-thaddaeus|Luke 6:16; Acts 1:13|
simon-iscariot|Simon Iscariot|||John 6:71; John 13:26|
judas-iscariot|Judas Iscariot|simon-iscariot|John 6:71|
lois|Lois||2 Timothy 1:5|
eunice|Eunice|lois|2 Timothy 1:5; Acts 16:1|A Jewish believer.
timothy-father|Timothy’s father|||Acts 16:1-3|A Greek, unnamed.
timothy|Timothy|timothy-father,eunice|Acts 16:1|
philip-evangelist|Philip the evangelist||Acts 6:5; Acts 21:8|
philip-daughters|Four daughters|philip-evangelist|Acts 21:9|Unmarried daughters who prophesied.
mary-jerusalem|Mary, mother of Mark||Acts 12:12|Believers gather at her house.
john-mark|John Mark|mary-jerusalem|Acts 12:12; Acts 12:25|Barnabas’s cousin (Colossians 4:10).
barnabas|Barnabas|~levi|Acts 4:36|A Levite from Cyprus.
aquila|Aquila||Acts 18:2|A Jew from Pontus.
herod-great|Herod the Great|||Matthew 2:1-22|King of Judea; family details from Josephus, Antiquities 17-18.
archelaus|Archelaus|herod-great|Matthew 2:22|Rules Judea after his father.
antipas|Herod Antipas|herod-great|Luke 3:1; Mark 6:14-29; Luke 23:7-12|Tetrarch of Galilee; executes John the Baptist.
philip-tetrarch|Philip the tetrarch|herod-great|Luke 3:1|Rules Iturea and Trachonitis.
herod-philip|Herod (Philip)|herod-great|Mark 6:17|Herodias’s first husband.
aristobulus|Aristobulus|herod-great|Josephus, Antiquities 18.5.4|Executed by his father.
herodias|Herodias|aristobulus|Mark 6:17-28|
salome|Herodias’s daughter|herod-philip,herodias|Mark 6:22; Matthew 14:6|Josephus names her Salome.
agrippa-i|Herod Agrippa I|aristobulus|Acts 12:1-23|Kills James and imprisons Peter.
agrippa-ii|Agrippa II|agrippa-i|Acts 25:13-26:32|Hears Paul’s defense.
bernice|Bernice|agrippa-i|Acts 25:13; Acts 25:23|
drusilla|Drusilla|agrippa-i|Acts 24:24|Wife of Felix.
lappidoth|Lappidoth|||Judges 4:4|
heber-kenite|Heber the Kenite|||Judges 4:11|
felix|Felix|||Acts 23:24-24:27|Roman governor of Judea.
+adam,eve|Genesis 2:22-25
+lamech-cain,adah-lamech|Genesis 4:19
+lamech-cain,zillah|Genesis 4:19
+abraham,sarah|Genesis 11:29
+abraham,hagar|Genesis 16:3
+abraham,keturah|Genesis 25:1
+nahor,milcah|Genesis 11:29
+isaac,rebekah|Genesis 24:67
+esau,adah-esau|Genesis 36:2
+esau,oholibamah|Genesis 36:2
+esau,basemath|Genesis 36:3
+eliphaz,timna|Genesis 36:12
+jacob,leah|Genesis 29:23
+jacob,rachel|Genesis 29:28
+jacob,bilhah|Genesis 30:4
+jacob,zilpah|Genesis 30:9
+judah,bath-shua|Genesis 38:2
+er,tamar|Genesis 38:6
+joseph,asenath|Genesis 41:45
+amram,jochebed|Exodus 6:20
+aaron,elisheba|Exodus 6:23
+moses,zipporah|Exodus 2:21
+elkanah,hannah|1 Samuel 1:2
+elkanah,peninnah|1 Samuel 1:2
+salmon,rahab|Matthew 1:5
+elimelech,naomi|Ruth 1:2
+mahlon,ruth|Ruth 4:10
+chilion,orpah|Ruth 1:4
+boaz,ruth|Ruth 4:13
+jether-ishmaelite,abigail-jesse|1 Chronicles 2:17
+othniel,achsah|Joshua 15:17
+saul,ahinoam-saul|1 Samuel 14:50
+saul,rizpah|2 Samuel 3:7
+david,michal|1 Samuel 18:27
+david,ahinoam-david|1 Samuel 25:43
+david,abigail|1 Samuel 25:42
+david,maacah-david|2 Samuel 3:3
+david,haggith|2 Samuel 3:4
+david,abital|2 Samuel 3:4
+david,eglah|2 Samuel 3:5
+david,bathsheba|2 Samuel 11:27
+uriah,bathsheba|2 Samuel 11:3
+solomon,naamah|1 Kings 14:21
+rehoboam,maacah|2 Chronicles 11:20
+asa,azubah|1 Kings 22:42
+jehoram,athaliah|2 Kings 8:18
+ahaziah,zibiah|2 Kings 12:1
+joash,jehoaddan|2 Kings 14:2
+amaziah,jecoliah|2 Kings 15:2
+uzziah,jerusha|2 Kings 15:33
+ahaz,abi|2 Kings 18:2
+hezekiah,hephzibah|2 Kings 21:1
+manasseh-king,meshullemeth|2 Kings 21:19
+amon,jedidah|2 Kings 22:1
+josiah,hamutal|2 Kings 23:31
+josiah,zebidah|2 Kings 23:36
+jehoiakim,nehushta|2 Kings 24:8
+ahab,jezebel|1 Kings 16:31
+lappidoth,deborah|Judges 4:4
+heber-kenite,jael|Judges 4:17
+hosea,gomer-hosea|Hosea 1:3
+haman,zeresh|Esther 5:10
+ahasuerus,esther|Esther 2:17
+joseph-nazareth,mary|Matthew 1:18-25
+zechariah-priest,elizabeth|Luke 1:5
+zebedee,zebedee-wife|Matthew 20:20
+aquila,priscilla|Acts 18:2
+herod-philip,herodias|Mark 6:17
+antipas,herodias|Mark 6:17-18
+felix,drusilla|Acts 24:24
`;
const lineage={},linKids={},linSpouses={};
(function(){const add=(id,name)=>lineage[id]||(lineage[id]={id,name:name||(people.find(x=>x.id===id)||{}).name||id,par:[],ref:'',note:''});
 const wed=(a,b,ref)=>{for(const[x,y]of[[a,b],[b,a]]){add(x);const l=linSpouses[x]||(linSpouses[x]=[]);if(!l.some(s=>s.id===y))l.push({id:y,ref})}};
 for(const line of lineageData.trim().split('\n')){const f=line.split('|');
  if(f[0][0]==='+'){const[a,b]=f[0].slice(1).split(',');wed(a,b,f[1]);continue}
  const n=add(f[0],f[1]);n.name=f[1];n.ref=f[3];n.note=f[4]||'';n.par=f[2]?f[2].split(',').map(p=>({id:p.replace('~',''),gap:p[0]==='~'})):[]}
 for(const[a,b,kind,ref]of relations){if(/^(father|mother) and (son|daughter)$/.test(kind)){add(a);add(b);if(!lineage[b].par.some(p=>p.id===a))lineage[b].par.push({id:a,gap:false})}else if(kind==='spouses')wed(a,b,ref)}
 for(const n of Object.values(lineage)){n.ref||(n.ref=(people.find(x=>x.id===n.id)||{}).refs?.split(';')[0]||'');for(const p of n.par){add(p.id);(linKids[p.id]||(linKids[p.id]=[])).push({id:n.id,gap:p.gap})}}})();

// Tree view state: the profile it belongs to, the person centered, and how many generations to draw below.
const lin={root:'',focus:'',down:4,full:false},LIN_W=140,LIN_H=36,LIN_X=152,LIN_Y=66;
const linProfile=id=>people.some(x=>x.id===id);
function linKin(from,to){const walk=(start,next)=>{const seen=new Map([[start,0]]),q=[start];while(q.length){const id=q.shift();for(const r of next(id)||[])if(!seen.has(r.id)){seen.set(r.id,seen.get(id)+1);q.push(r.id)}}return seen.get(to)},
 word=(k,base,grand)=>k===1?base:k===2?grand:k===3?'Great-'+grand.toLowerCase():`${k-2}× great-${grand.toLowerCase()}`;
 const up=walk(from,id=>lineage[id]?.par);if(up)return word(up,'Parent','Grandparent')+' of '+lineage[from].name;
 const down=walk(from,id=>linKids[id]);if(down)return word(down,'Child','Grandchild')+' of '+lineage[from].name;
 if((linSpouses[from]||[]).some(s=>s.id===to))return 'Spouse of '+lineage[from].name;return ''}
// Lays out ancestors above and descendants below the focus as two compact trees that share the focus. Each person is
// placed once; a repeat (cousin marriages, the two lines of Jesus meeting at David) shows as a dashed stub to click.
function linTidy(id,next,info={}){const n={id,...info,kids:next(id,info)};n.kids=n.kids.map(k=>linTidy(k.id,next,k));
 if(!n.kids.length){n.L=[0];n.R=[0];return n}let L,R;
 for(const c of n.kids){if(!L){c.off=0;L=c.L.slice();R=c.R.slice();continue}
  let sh=-Infinity;for(let i=0;i<Math.min(R.length,c.L.length);i++)sh=Math.max(sh,R[i]-c.L[i]+1);c.off=sh;
  c.R.forEach((r,i)=>{if(i<R.length)R[i]=r+sh;else{L.push(c.L[i]+sh);R.push(r+sh)}})}
 const mid=(n.kids[0].off+n.kids.at(-1).off)/2;n.kids.forEach(c=>c.off-=mid);n.L=[0,...L.map(v=>v-mid)];n.R=[0,...R.map(v=>v-mid)];return n}
function linLayout(focus,down){const nodes=[],edges=[],placed=new Set([focus]),seenDown=new Set([focus]);
 const up=linTidy(focus,(id,k)=>{if(k.stub)return [];return lineage[id].par.filter(p=>lineage[p.id]).map(p=>{const stub=placed.has(p.id);placed.add(p.id);return{id:p.id,gap:p.gap,stub}})}),
  low=linTidy(focus,(id,k)=>{const g=k.g||0,ks=(linKids[id]||[]).filter(c=>!seenDown.has(c.id));if(g>=down){k.more=ks.length;return []}ks.forEach(c=>seenDown.add(c.id));return ks.map(c=>({id:c.id,gap:c.gap,g:g+1}))}),
  walk=(t,x,g,dir,parent)=>{const n={id:t.id,x,g,stub:t.stub,more:t.more};if(parent)edges.push(dir<0?{a:n,b:parent,gap:t.gap}:{a:parent,b:n,gap:t.gap});else n.focus=true;nodes.push(n);t.kids.forEach(c=>walk(c,x+c.off,g+dir,dir,n));return n};
 const top=walk(up,0,0,-1),before=nodes.length;walk(low,0,0,1);const dupe=nodes.splice(before,1)[0];
 top.more=dupe.more;edges.forEach(e=>{if(e.a===dupe)e.a=top});
 const minX=Math.min(...nodes.map(n=>n.x)),minG=Math.min(...nodes.map(n=>n.g));nodes.forEach(n=>{n.x-=minX;n.g-=minG});return{nodes,edges}}
function linNode(n){const p=lineage[n.id],cls=['lin-node',n.focus&&'lin-focus',n.stub&&'lin-stub',linProfile(n.id)&&'lin-profile',n.id===lin.root&&!n.focus&&'lin-root'].filter(Boolean).join(' ');
 return `<button class="${cls}" style="left:${n.x*LIN_X+16}px;top:${n.g*LIN_Y+16}px" data-lin="${n.id}" title="${esc(p.name+(p.ref?' · '+p.ref:'')+(n.stub?' · shown elsewhere in this tree':''))}">${esc(p.name)}${n.more?`<i>+${n.more}</i>`:''}</button>`}
function linEdge(e){const x1=e.a.x*LIN_X+16+LIN_W/2,y1=e.a.g*LIN_Y+16+LIN_H,x2=e.b.x*LIN_X+16+LIN_W/2,y2=e.b.g*LIN_Y+16,m=(y1+y2)/2;
 return `<path d="M${x1} ${y1}V${m}H${x2}V${y2}"${e.gap?' class="gap"':''}/>`}
function lineageBlock(p){if(lin.root!==p.id){lin.root=p.id;lin.focus=p.id;lin.full=false;document.body.classList.remove('lin-open')}if(!lineage[lin.focus])return '';
 const f=lineage[lin.focus],{nodes,edges}=linLayout(f.id,lin.down),w=Math.max(...nodes.map(n=>n.x))*LIN_X+LIN_W+32,h=Math.max(...nodes.map(n=>n.g))*LIN_Y+LIN_H+32;
 if(nodes.length<2)return '';
 const sibs=[...new Set(f.par.flatMap(q=>(linKids[q.id]||[]).filter(k=>!k.gap).map(k=>k.id)))].filter(id=>id!==f.id),spouses=linSpouses[f.id]||[],
  chip=id=>`<button class="lin-chip${linProfile(id)?' lin-profile':''}" data-lin="${id}">${esc(lineage[id].name)}</button>`,kin=f.id===lin.root?'':linKin(lin.root,f.id),
  ups=nodes.filter(n=>n.g<nodes.find(n=>n.focus).g).length,downs=nodes.filter(n=>n.g>nodes.find(n=>n.focus).g).length;
 return `<div class="lineage${lin.full?' lin-full':''}" aria-label="Family tree">
 <div class="lin-head"><div class="lin-who"><b>${esc(f.name)}</b>${kin?`<small>${esc(kin)}</small>`:''}${f.note?`<p>${esc(f.note)}</p>`:''}${f.ref?`<div class="refs">${refs(f.ref)}</div>`:''}</div>
 <div class="lin-actions">${f.id!==lin.root&&linProfile(f.id)?`<button class="small-button" data-person="${f.id}">Open profile</button>`:''}${f.id!==lin.root?`<button class="st-btn st-back" data-lin="${lin.root}" title="Back to ${esc(lineage[lin.root].name)}" aria-label="Back to ${esc(lineage[lin.root].name)}"><span class="st-ico" aria-hidden="true">&lt;</span></button>`:''}<button class="ghost-button" data-lin-full>${lin.full?'Close full screen':'Full screen'}</button></div></div>
 ${spouses.length||sibs.length?`<div class="lin-rel">${spouses.length?`<span><small>Married to</small>${spouses.map(s=>chip(s.id)).join('')}</span>`:''}${sibs.length?`<span><small>Siblings</small>${sibs.map(chip).join('')}</span>`:''}</div>`:''}
 <div class="lin-scroll"><div class="lin-canvas" style="width:${w}px;height:${h}px"><svg width="${w}" height="${h}" aria-hidden="true">${edges.map(linEdge).join('')}</svg>${nodes.map(linNode).join('')}</div></div>
 <div class="lin-foot"><span>${ups} ancestor${ups===1?'':'s'} · ${downs} descendant${downs===1?'':'s'} shown · drag or scroll to explore · click anyone to center them</span>
 <span class="lin-depth">Generations below ${[2,4,8,99].map(d=>`<button data-lin-down="${d}"${lin.down===d?' class="on"':''}>${d===99?'All':d}</button>`).join('')}</span></div>
 <div class="lin-key"><span class="k-profile">Has a profile</span><span class="k-gap">Generations skipped</span><span class="k-stub">Shown elsewhere in tree</span><span><i>+3</i> more below</span></div></div>`}
function linCenter(){const s=document.querySelector('.lin-scroll'),f=s&&s.querySelector('.lin-focus');if(!f)return;s.scrollLeft=f.offsetLeft+f.offsetWidth/2-s.clientWidth/2;s.scrollTop=f.offsetTop-Math.min(s.clientHeight*.4,f.offsetTop)}
function linRedraw(){const el=document.querySelector('.lineage');if(!el)return;el.outerHTML=lineageBlock(selected());document.body.classList.toggle('lin-open',lin.full);bindDetail();linCenter()}
document.addEventListener('click',e=>{const t=e.target.closest('[data-lin],[data-lin-down],[data-lin-full]');if(!t||!t.closest('.lineage')||linDragged)return;
 if(t.dataset.lin){lin.focus=t.dataset.lin}else if(t.dataset.linDown){lin.down=+t.dataset.linDown}else{lin.full=!lin.full}linRedraw()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lin.full){lin.full=false;linRedraw()}});
// Mouse drag pans the tree; touch keeps native scrolling. A drag longer than a few pixels does not count as a click.
let linDrag=null,linDragged=false;
document.addEventListener('pointerdown',e=>{const s=e.target.closest('.lin-scroll');if(!s||e.pointerType!=='mouse'||e.button)return;linDrag={s,x:e.clientX,y:e.clientY,l:s.scrollLeft,t:s.scrollTop,moved:false}});
document.addEventListener('pointermove',e=>{if(!linDrag)return;const dx=e.clientX-linDrag.x,dy=e.clientY-linDrag.y;if(Math.abs(dx)+Math.abs(dy)>4){linDrag.moved=true;linDrag.s.classList.add('dragging')}linDrag.s.scrollLeft=linDrag.l-dx;linDrag.s.scrollTop=linDrag.t-dy});
document.addEventListener('pointerup',()=>{if(!linDrag)return;const d=linDrag;linDrag=null;d.s.classList.remove('dragging');if(d.moved){linDragged=true;setTimeout(()=>linDragged=false)}});
