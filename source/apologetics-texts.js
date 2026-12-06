/* Each religion's own sacred texts and standard writings, cited the way the Bible is cited on apologetics.html.
   TEXTS[id] = { cmp: { god, jesus, problem, remedy, authority, end: [citations] },
                 cases: [{ s: what their text teaches, cite: [citations], ans: how Scripture answers it }] in the same order as REL[id].cases }
   A citation is [label] or [label, url]. Every case is shown as: their text, then Scripture's answer (the case's Bible refs), then the defense. */
const QUR = r => [`Qur’an ${r}`, `https://quran.com/${r.replace(':', '/').replace('–', '-')}`];
const SEF = (label, path) => [label, `https://www.sefaria.org/${path}`];
const LDSX = (label, path, v) => [label, `https://www.churchofjesuschrist.org/study/scriptures/${path}?lang=eng${v ? `&id=p${v}#p${v}` : ''}`];
const NWT = (label, book, ch) => [`${label} (New World Translation)`, `https://www.jw.org/en/library/bible/nwt/books/${book}/${ch}/`];
const GITA = (c, v) => [`Bhagavad Gita ${c}:${v}`, `https://vedabase.io/en/library/bg/${c}/${v}/`];
const SUTTA = (label, id) => [label, `https://suttacentral.net/${id}/en/sujato`];
const SGGS = ang => [`Guru Granth Sahib, Ang ${ang}`, `https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=${ang}`];
const CTEXT = (label, path) => [label, `https://ctext.org/${path}`];

const TEXTS = {
islam: {
  cmp: { god: [QUR('112:1–4'), QUR('5:73'), QUR('4:48')], jesus: [QUR('4:157–158'), QUR('4:171'), QUR('3:59')], problem: [QUR('4:28'), QUR('20:115')],
    remedy: [QUR('23:102–103'), QUR('21:47'), ['Sahih al-Bukhari 8 (the five pillars)', 'https://sunnah.com/bukhari:8']], authority: [QUR('5:46–47'), QUR('10:94'), QUR('2:75')], end: [QUR('7:8–9'), QUR('46:9')] },
  cases: [
    { s: 'The Qur’an forbids saying “three”: God is one, neither begets nor is begotten, and Jesus will deny ever teaching that he and his mother are gods.', cite: [QUR('4:171'), QUR('112:1–4'), QUR('5:116')], ans: 'Scripture never teaches three gods or a divine Mary. It reveals one God whose single name belongs to the Father, the Son, and the Holy Spirit, and whose Word “was God” from the beginning.' },
    { s: 'The Qur’an says Jesus was not killed or crucified; it was only made to appear so, and God raised him up to Himself.', cite: [QUR('4:157–158')], ans: 'The apostles say the opposite, as eyewitnesses and as a matter of first importance: “Christ died for our sins … He was buried … He was raised on the third day.”' },
    { s: 'The Qur’an makes Jesus a created messenger like Adam, made from dust by God’s command, and calls the claim that he is God unbelief.', cite: [QUR('3:59'), QUR('5:72'), QUR('5:75')], ans: 'Jesus forgave sins, took God’s name “I AM,” accepted worship, and was confessed “my Lord and my God” without correcting it.' },
    { s: 'The Qur’an teaches that deeds will be weighed: heavy scales enter Paradise and light scales are lost. Even Muhammad says he does not know what will be done with him.', cite: [QUR('21:47'), QUR('23:102–103'), QUR('46:9')], ans: 'Scripture says no one’s scales can balance, “all have sinned,” and that God justifies sinners as a gift through Christ’s blood, so believers may “know” they have eternal life.' },
    { s: 'The Qur’an calls Allah “the best of schemers” (khayr al-makirin) when He counters the plots against Jesus.', cite: [QUR('3:54'), QUR('8:30')], ans: 'The God of Scripture “is not a man, that He might lie,” and it is “impossible for God to lie.” Deception belongs to Satan, who “deceives the whole world.”' }
  ]
},
judaism: {
  cmp: { god: [['Maimonides, Thirteen Principles, no. 2 (Commentary on Mishnah Sanhedrin 10:1)']], jesus: [SEF('Maimonides, Mishneh Torah, Kings and Wars 11:4', 'Mishneh_Torah,_Kings_and_Wars.11.4'), SEF('Talmud, Sanhedrin 43a', 'Sanhedrin.43a')],
    problem: [SEF('Talmud, Kiddushin 30b', 'Kiddushin.30b')], remedy: [SEF('Mishneh Torah, Repentance 1:3', 'Mishneh_Torah,_Repentance.1.3'), SEF('Avot de-Rabbi Natan 4:5', "Avot_D'Rabbi_Natan.4.5")],
    authority: [SEF('Mishnah, Avot 1:1', 'Pirkei_Avot.1.1')], end: [SEF('Mishnah, Sanhedrin 10:1', 'Mishnah_Sanhedrin.10.1')] },
  cases: [
    { s: 'The Talmud records Rav’s verdict that “all the ends,” the appointed dates for redemption, have already passed, so the Messiah’s coming now depends on repentance.', cite: [SEF('Talmud, Sanhedrin 97b', 'Sanhedrin.97b')], ans: 'Daniel, Haggai, and Malachi tie the Messiah to the Second Temple, and the New Testament shows Him coming to that Temple before it fell.' },
    { s: 'Rashi, followed by most Jewish commentators since, reads Isaiah’s suffering servant as the nation of Israel, despised among the nations.', cite: [SEF('Rashi on Isaiah 52:13', 'Rashi_on_Isaiah.52.13'), SEF('Targum Jonathan on Isaiah 52:13', 'Targum_Jonathan_on_Isaiah.52.13')], ans: 'Isaiah’s servant is innocent and suffers “for my people’s rebellion,” as a guilt offering. Philip read the passage and “proclaimed Jesus” from it.' },
    { s: 'Since the Temple fell, rabbinic Judaism teaches that repentance, prayer, and acts of kindness atone in place of sacrifice, and that Yom Kippur atones for the penitent.', cite: [SEF('Avot de-Rabbi Natan 4:5', "Avot_D'Rabbi_Natan.4.5"), SEF('Mishneh Torah, Repentance 1:3', 'Mishneh_Torah,_Repentance.1.3')], ans: 'The Torah says “the life of a creature is in the blood … to make atonement,” and Hebrews says the Messiah offered “one sacrifice for sins forever.”' },
    { s: 'Maimonides’ creed confesses God as yachid, a oneness “unlike any other oneness,” which excludes any plurality in God.', cite: [['Maimonides, Thirteen Principles, no. 2'], SEF('Mishneh Torah, Foundations of the Torah 1:7', 'Mishneh_Torah,_Foundations_of_the_Torah.1.7')], ans: 'The Shema uses echad, and the Tanakh itself speaks of “Us,” of the Angel of the LORD who is God, and of a Son called “Mighty God.”' },
    { s: 'The Talmud preserves a hostile account that Yeshu was executed on Passover eve as a sorcerer who led Israel astray.', cite: [SEF('Talmud, Sanhedrin 43a', 'Sanhedrin.43a')], ans: 'Thousands of devout Jews in Jerusalem said instead that God had raised Him: “God has made this Jesus, whom you crucified, both Lord and Messiah.”' }
  ]
},
bahai: {
  cmp: { god: [['Bahá’u’lláh, Gleanings XIX'], ['Bahá’u’lláh, Kitáb-i-Íqán']], jesus: [['‘Abdu’l-Bahá, Some Answered Questions, ch. 23 (“The Resurrection of Christ”)'], ['Bahá’u’lláh, Kitáb-i-Íqán (on the return of Christ)']],
    problem: [['Universal House of Justice, The Promise of World Peace (1985)']], remedy: [['Bahá’u’lláh, Kitáb-i-Aqdas ¶1']], authority: [['Bahá’u’lláh, Kitáb-i-Aqdas ¶1'], ['The Will and Testament of ‘Abdu’l-Bahá']], end: [['Bahá’u’lláh, Gleanings LXXXI']] },
  cases: [
    { s: 'Bahá’u’lláh teaches that all the Manifestations of God speak with one voice, and that their differences come from the needs of each age.', cite: [['Bahá’u’lláh, Kitáb-i-Íqán'], ['‘Abdu’l-Bahá, Some Answered Questions (on the Manifestations)']], ans: 'Scripture records messengers whose claims cannot be harmonized with it, and God “is not a God of disorder.” Jesus’ claim that no one comes to the Father but through Him rules out a series of equals.' },
    { s: 'Bahá’u’lláh presents himself as the return of Christ “in the glory of the Father” and the Manifestation for this age.', cite: [['Bahá’u’lláh, Kitáb-i-Íqán'], ['Bahá’u’lláh, Epistle to the Son of the Wolf']], ans: 'God’s last word is His Son, and Jesus warned, “If anyone tells you, ‘See, here is the Messiah!’ … do not believe it.” He will return as He left, visibly, on the clouds.' },
    { s: '‘Abdu’l-Bahá teaches that Christ’s resurrection was spiritual: after three days the disciples’ faith revived, and that renewal is the meaning of the empty tomb.', cite: [['‘Abdu’l-Bahá, Some Answered Questions, ch. 23']], ans: 'The risen Jesus said, “a ghost does not have flesh and bones as you can see I have,” and ate fish in front of them.' },
    { s: 'The Bahá’í writings call humanity to recognize the oneness of religion and to build a world commonwealth on that unity.', cite: [['Universal House of Justice, The Promise of World Peace (1985)'], ['Bahá’u’lláh, Lawh-i-Maqsúd (“The earth is but one country”)']], ans: 'Scripture locates unity in a Person, not a synthesis: Christ “made both groups one … through the cross.”' }
  ]
},
lds: {
  cmp: { god: [LDSX('D&C 130:22', 'dc-testament/dc/130', 22), LDSX('Abraham 4:1', 'pgp/abr/4', 1), ['Joseph Smith, King Follett Discourse (1844)']], jesus: [LDSX('D&C 93:21', 'dc-testament/dc/93', 21), LDSX('Abraham 3:27', 'pgp/abr/3', 27)],
    problem: [LDSX('2 Nephi 2:25', 'bofm/2-ne/2', 25), LDSX('Moses 5:11', 'pgp/moses/5', 11)], remedy: [LDSX('2 Nephi 25:23', 'bofm/2-ne/25', 23), LDSX('Articles of Faith 1:3–4', 'pgp/a-of-f/1', 3)],
    authority: [LDSX('Articles of Faith 1:8–9', 'pgp/a-of-f/1', 8), LDSX('Joseph Smith—History 1:19', 'pgp/js-h/1', 19)], end: [LDSX('D&C 76', 'dc-testament/dc/76'), LDSX('D&C 132:20', 'dc-testament/dc/132', 20)] },
  cases: [
    { s: 'Joseph Smith reports being told that all the churches “were all wrong” and their creeds “an abomination,” and the Book of Mormon says plain and precious parts were taken from the Bible.', cite: [LDSX('Joseph Smith—History 1:19', 'pgp/js-h/1', 19), LDSX('1 Nephi 13:26–28', 'bofm/1-ne/13', 26)], ans: 'Jesus promised, “the gates of Hades will not overpower” His church, and Jude calls the faith “delivered to the saints once for all.”' },
    { s: 'The Book of Mormon tells readers to ask God whether it is true, and promises the Holy Ghost will manifest its truth.', cite: [LDSX('Moroni 10:4–5', 'bofm/moro/10', 4), LDSX('D&C 9:8', 'dc-testament/dc/9', 8)], ans: 'Scripture tells us to “test the spirits,” to check even apostles against the Scriptures, and to reject a different gospel “even if … an angel from heaven” brings it.' },
    { s: 'LDS scripture says the Father has “a body of flesh and bones as tangible as man’s,” and that “the Gods” organized the earth.', cite: [LDSX('D&C 130:22', 'dc-testament/dc/130', 22), LDSX('Abraham 4:1', 'pgp/abr/4', 1), ['Joseph Smith, King Follett Discourse (1844)']], ans: 'God says, “No god was formed before Me, and there will be none after Me,” and Jesus says, “God is spirit.”' },
    { s: 'The Book of Mormon says “it is by grace that we are saved, after all we can do,” and that Christ’s grace is sufficient “if ye shall deny yourselves of all ungodliness.”', cite: [LDSX('2 Nephi 25:23', 'bofm/2-ne/25', 23), LDSX('Moroni 10:32', 'bofm/moro/10', 32)], ans: 'Paul says God “declares the ungodly to be righteous,” and “if it is by grace, it is no longer by works; otherwise grace ceases to be grace.”' },
    { s: 'LDS scripture makes temple ordinances, including proxy baptism, necessary for salvation, saying the living and the dead “cannot be made perfect” without each other.', cite: [LDSX('D&C 128:15', 'dc-testament/dc/128', 15), LDSX('D&C 131:1–4', 'dc-testament/dc/131', 1)], ans: 'Hebrews says Christ “holds His priesthood permanently” and by one offering “has perfected forever those who are sanctified.”' }
  ]
},
jw: {
  cmp: { god: [NWT('Psalm 83:18', 'psalms', 83), ['Should You Believe in the Trinity? (Watch Tower, 1989)']], jesus: [NWT('John 1:1', 'john', 1), NWT('Colossians 1:16–17', 'colossians', 1), ['Insight on the Scriptures, “Michael”']],
    problem: [['What Does the Bible Really Teach? (Watch Tower, 2005)']], remedy: [['Reasoning from the Scriptures (Watch Tower, 1985), “Salvation”']],
    authority: [['The Watchtower, 15 July 2013, “Who Really Is the Faithful and Discreet Slave?”']], end: [NWT('Revelation 7:4, 9', 'revelation', 7), ['Reasoning from the Scriptures (1985), “Heaven”']] },
  cases: [
    { s: 'The New World Translation renders John 1:1, “the Word was a god.”', cite: [NWT('John 1:1', 'john', 1)], ans: '“The Word was God,” and “all things were created through Him.” The one who made everything was not made.' },
    { s: 'Watch Tower publications teach that Jesus is Michael the archangel, and the New World Translation says the angels “do obeisance” to him.', cite: [['Insight on the Scriptures, “Michael”'], NWT('Hebrews 1:6', 'hebrews', 1)], ans: 'Scripture applies Jehovah’s own words to Jesus: every knee will bow “at the name of Jesus,” and God commands, “Let all God’s angels worship Him.”' },
    { s: 'Watch Tower teaching calls the holy spirit God’s active force, not a person.', cite: [['Reasoning from the Scriptures (1985), “Spirit”'], ['Should You Believe in the Trinity? (1989)']], ans: 'The Spirit speaks (“set apart for Me Barnabas and Saul”), can be grieved, and lying to Him is “lying to God.”' },
    { s: 'Watch Tower publications set expectations for the end around 1914, 1925, and 1975, and teach that the Governing Body is the “faithful and discreet slave.”', cite: [['Millions Now Living Will Never Die (1920)'], ['Life Everlasting in Freedom of the Sons of God (1966)'], ['The Watchtower, 15 July 2013']], ans: '“When a prophet speaks in the LORD’s name, and the message does not come true … that is a message the LORD has not spoken.”' },
    { s: 'Watch Tower teaching limits heavenly life and the new birth to 144,000 anointed; the great crowd hopes to live forever on earth.', cite: [NWT('Revelation 7:4, 9', 'revelation', 7), ['Reasoning from the Scriptures (1985), “Heaven”']], ans: 'John sees the vast multitude “before the throne,” and Jesus promises that whoever believes “has eternal life.”' }
  ]
},
catholicism: {
  cmp: { god: [['Catechism of the Catholic Church 253–255']], jesus: [['Catechism 1367'], ['Catechism 956'], ['Catechism 969']], problem: [['Catechism 405'], ['Catechism 1263'], ['Catechism 1855']],
    remedy: [['Council of Trent, session 6, canons 9, 12, 24'], ['Catechism 1992'], ['Catechism 2010']], authority: [['Catechism 82, 85, 97'], ['First Vatican Council, Pastor Aeternus, ch. 4']], end: [['Catechism 1030–1032'], ['Catechism 1471']] },
  cases: [
    { s: 'The Catechism says Scripture and Tradition “make up a single sacred deposit of the Word of God,” and that authentic interpretation belongs “to the living teaching office of the Church alone.”', cite: [['Catechism 82'], ['Catechism 85'], ['Catechism 97']], ans: 'Scripture is “inspired by God” so the believer may be “complete, equipped for every good work,” and Jesus rebuked those “nullifying the word of God by your tradition.”' },
    { s: 'Vatican I defines that the pope, speaking ex cathedra, possesses infallibility, and that his definitions are irreformable “of themselves, and not by the consent of the church.”', cite: [['First Vatican Council, Pastor Aeternus (1870), ch. 4'], ['Catechism 891']], ans: 'Christ alone is the foundation, Peter called himself “a fellow elder,” and Paul opposed Peter “to his face” for deviating from the gospel.' },
    { s: 'The Council of Trent received Tobit, Judith, Wisdom, Sirach, Baruch, and 1–2 Maccabees as sacred and canonical, and anathematized anyone who rejects them.', cite: [['Council of Trent, session 4 (1546), Decree on the Canonical Scriptures'], ['2 Maccabees 12:45'], ['Tobit 12:9']], ans: 'The oracles of God were entrusted to Israel, and Jesus’ Bible ran from “the Law of Moses, the Prophets, and the Psalms.” The New Testament never quotes these books as Scripture.' },
    { s: 'The Catechism invokes Mary as “Advocate, Helper, Benefactress, and Mediatrix” and teaches that the saints “do not cease to intercede” for us.', cite: [['Catechism 969'], ['Catechism 956'], ['Catechism 2683']], ans: '“There is one mediator between God and humanity, the man Christ Jesus,” who “always lives to intercede” for those who come through Him.' },
    { s: 'Trent anathematizes anyone who says justifying faith is only trust in God’s mercy; the Catechism says the Mass makes Christ’s sacrifice present and that we can merit graces for ourselves and others.', cite: [['Council of Trent, session 6, canon 12'], ['Catechism 1367'], ['Catechism 2010'], ['Catechism 1030–1032']], ans: '“It is finished.” “By one offering He has perfected forever those who are sanctified,” and God credits righteousness to the one who “does not work, but believes.”' },
    { s: 'The Catechism says “the plan of salvation also includes those who acknowledge the Creator, in the first place amongst whom are the Muslims.”', cite: [['Catechism 841'], ['Second Vatican Council, Lumen Gentium 16']], ans: '“There is salvation in no one else, for there is no other name under heaven given to people by which we must be saved.”' }
  ]
},
orthodoxy: {
  cmp: { god: [['The Nicene-Constantinopolitan Creed (381)']], jesus: [['Akathist Hymn to the Theotokos'], ['Divine Liturgy of St. John Chrysostom']], problem: [['Athanasius, On the Incarnation 4–5']],
    remedy: [['Athanasius, On the Incarnation 54'], ['Confession of Dositheus (1672), Decree 13']], authority: [['Second Council of Nicaea (787), Definition'], ['Confession of Dositheus (1672), Decree 2']], end: [['Confession of Dositheus (1672), Decree 18']] },
  cases: [
    { s: 'The Confession of Dositheus says Scripture must be interpreted by the Church, and the councils speak of keeping all church traditions, written and unwritten.', cite: [['Confession of Dositheus (1672), Decree 2'], ['Second Council of Nicaea (787), Definition']], ans: 'Jesus judged tradition by Scripture, rebuking those “nullifying the word of God by your tradition,” and the Bereans were praised for testing an apostle “by the Scriptures.”' },
    { s: 'The Second Council of Nicaea decreed that images of Christ, the Theotokos, and the saints be set up and honored with kisses, incense, and lights.', cite: [['Second Council of Nicaea (787), Definition'], ['John of Damascus, On the Divine Images 1.16']], ans: '“Do not make an idol for yourself … do not bow in worship to them.” Hezekiah broke the bronze serpent God commanded once Israel burned incense to it.' },
    { s: 'The Confession of Dositheus teaches that a person is justified not by faith alone but by faith working through love, and Athanasius wrote, “He became man that we might become god.”', cite: [['Confession of Dositheus (1672), Decree 13'], ['Athanasius, On the Incarnation 54']], ans: '“Since we have been declared righteous by faith, we have peace with God,” and God credits righteousness to the one who believes.' },
    { s: 'Orthodox prayers ask the Theotokos to “save us,” and invoke the saints as intercessors.', cite: [['Akathist Hymn to the Theotokos'], ['Divine Liturgy of St. John Chrysostom']], ans: 'Christ is the “one mediator,” and “He always lives to intercede for them.”' },
    { s: 'The Confession of Dositheus describes the departed as awaiting the judgment, and Orthodox teaching rarely speaks of present assurance of final salvation.', cite: [['Confession of Dositheus (1672), Decree 18']], ans: 'John wrote “so that you may know that you have eternal life,” and Jesus said the believer “has passed from death to life.”' }
  ]
},
hinduism: {
  cmp: { god: [['Rig Veda 1.164.46'], ['Chandogya Upanishad 6.8.7']], jesus: [GITA(4, 7), GITA(4, 8)], problem: [GITA(2, 22), ['Brihadaranyaka Upanishad 4.4.5']],
    remedy: [GITA(18, 66), GITA(2, 47)], authority: [['Manusmriti 2.10']], end: [GITA(8, 15), ['Mundaka Upanishad 3.2.8']] },
  cases: [
    { s: 'The Upanishads teach that as a person acts, so he becomes, and the Gita describes the soul taking new bodies as one changes worn-out clothes.', cite: [['Brihadaranyaka Upanishad 4.4.5'], GITA(2, 22)], ans: 'Scripture agrees we reap what we sow, then announces that Christ “bore our sins in His body on the tree,” so God is “righteous and declares righteous” the one who believes.' },
    { s: 'The Upanishads teach that the self is Brahman: “tat tvam asi,” “you are that.”', cite: [['Chandogya Upanishad 6.8.7'], ['Brihadaranyaka Upanishad 1.4.10']], ans: 'God is the Creator and we are His creatures. The Father loved the Son “before the world’s foundation,” so love is eternal and personal, not an illusion.' },
    { s: 'Krishna says that whenever dharma declines he manifests himself, age after age, to protect the good and destroy the wicked.', cite: [GITA(4, 7), GITA(4, 8)], ans: 'Christ came once, dated “in the fifteenth year of Tiberius,” “to remove sin by the sacrifice of Himself,” not to destroy sinners but to save them.' },
    { s: 'The Gita and the Upanishads teach rebirth according to deeds until the soul is released.', cite: [GITA(2, 22), ['Katha Upanishad 1.2.6']], ans: '“It is appointed for people to die once, and after this, judgment,” and Jesus refused to blame a man’s blindness on past sin.' },
    { s: 'The Rig Veda says “truth is one; the wise call it by many names,” and Krishna says all paths lead to him.', cite: [['Rig Veda 1.164.46'], GITA(4, 11)], ans: 'Jesus said, “I am the way, the truth, and the life. No one comes to the Father except through Me.”' }
  ]
},
buddhism: {
  cmp: { god: [SUTTA('Brahmajala Sutta (DN 1)', 'dn1')], jesus: [['Dalai Lama, The Good Heart (1996)']], problem: [SUTTA('Dhammacakkappavattana Sutta (SN 56.11)', 'sn56.11')],
    remedy: [SUTTA('SN 56.11', 'sn56.11'), SUTTA('Mahaparinibbana Sutta (DN 16)', 'dn16')], authority: [SUTTA('Kalama Sutta (AN 3.65)', 'an3.65')], end: [['Dhammapada 204'], ['Dhammapada 277–279']] },
  cases: [
    { s: 'The Buddha’s first sermon teaches that suffering arises from craving, and ends when craving is extinguished.', cite: [SUTTA('Dhammacakkappavattana Sutta (SN 56.11)', 'sn56.11')], ans: 'Scripture locates the problem in desire turned from God, and offers living water that satisfies: “Take delight in the LORD, and He will give you your heart’s desires.”' },
    { s: 'The Dhammapada teaches that all things are not-self, and the Milindapañha compares rebirth to lighting one lamp from another.', cite: [['Dhammapada 277–279'], ['Milindapañha (King Milinda’s Questions)']], ans: 'God made each person in His image, calls each one by name, and “each of us will give an account of himself to God.”' },
    { s: 'The dying Buddha tells his followers to be islands and refuges to themselves, relying on the Dhamma.', cite: [SUTTA('Mahaparinibbana Sutta (DN 16)', 'dn16'), ['Dhammapada 160']], ans: 'Jesus says, “Come to Me … and I will give you rest,” and God saved us “not by works of righteousness that we had done, but according to His mercy.”' },
    { s: 'The Pali Canon was preserved orally and first written in Sri Lanka in the first century BC; the Kalama Sutta tells hearers to test teachings by their own experience.', cite: [SUTTA('Kalama Sutta (AN 3.65)', 'an3.65'), ['Dipavamsa 20.20–21']], ans: 'Luke wrote from eyewitnesses, and Peter says, “We did not follow cleverly contrived myths … we were eyewitnesses.”' },
    { s: 'Mahayana texts honor the bodhisattva who vows to save all beings before entering nirvana.', cite: [['Lotus Sutra, ch. 25'], ['Larger Sukhavativyuha Sutra, 18th vow']], ans: 'Christ did not postpone His glory but emptied Himself, “becoming obedient to the point of death, even to death on a cross.”' }
  ]
},
sikhism: {
  cmp: { god: [SGGS(1)], jesus: [SGGS(1136)], problem: [SGGS(466)], remedy: [SGGS(2)], authority: [['Guru Gobind Singh’s command, 1708: “Guru Manyo Granth”']], end: [SGGS(2)] },
  cases: [
    { s: 'Japji Sahib teaches that by karma we receive this body, but by God’s gracious glance (nadar) the door of liberation opens.', cite: [SGGS(2)], ans: 'Scripture shows how grace stays just: God presented Christ “as an atoning sacrifice … so that He would be righteous and declare righteous the one who has faith in Jesus.”' },
    { s: 'The Guru Granth Sahib calls God ajuni, beyond birth, and rejects the claim that the Lord takes birth.', cite: [SGGS(1), SGGS(1136)], ans: '“The Word became flesh and dwelt among us.” The Son took “the form of a servant” without ceasing to be God.' },
    { s: 'The Gurus teach remembrance of the True Name (nam simran) as the way to God.', cite: [SGGS(1), SGGS(2)], ans: 'God gave Jesus “the name that is above every name,” and “there is no other name under heaven … by which we must be saved.”' },
    { s: 'The Gurus reject caste and teach that God’s light is in all, which the langar puts into practice.', cite: [SGGS(349), SGGS(1349)], ans: 'Scripture grounds equality in creation and redemption: “There is no Jew or Greek, slave or free … you are all one in Christ Jesus.”' }
  ]
},
jainism: {
  cmp: { god: [['Jinasena, Mahapurana 4.16–31']], jesus: [['Kalpa Sutra (lives of the Jinas)']], problem: [['Tattvartha Sutra 8.2']], remedy: [['Tattvartha Sutra 1.1'], ['Acaranga Sutra 1.4.1']], authority: [['The Agamas (Svetambara canon)']], end: [['Tattvartha Sutra 10.2–5']] },
  cases: [
    { s: 'Jinasena argues that no creator made the world: if God created it, where was he before, and what was it made from?', cite: [['Jinasena, Mahapurana 4.16–31']], ans: '“In the beginning God created the heavens and the earth,” and “what is seen was made from things that are not visible.”' },
    { s: 'The Tattvartha Sutra says liberation comes when all karma is destroyed through right faith, knowledge, and conduct, by austerity and the ending of new bondage.', cite: [['Tattvartha Sutra 1.1'], ['Tattvartha Sutra 10.2']], ans: '“Though your sins are scarlet, they will be as white as snow,” and the thief on the cross heard, “Today you will be with Me in paradise.”' },
    { s: 'Jain teaching holds that reality is many-sided (anekantavada), and that every view grasps only part of it.', cite: [['Siddhasena Divakara, Sanmati Tarka'], ['Tattvartha Sutra 1.6']], ans: 'Jesus claims to see the whole: “No one has ever seen God. The one and only Son … has revealed Him.”' },
    { s: 'The Acaranga Sutra commands that no living, breathing being be killed, harmed, or abused.', cite: [['Acaranga Sutra 1.4.1']], ans: 'Scripture grounds the worth of life in its Giver, who made us in His image, and in the Good Shepherd who “lays down His life for the sheep.”' }
  ]
},
chinese: {
  cmp: { god: [['Classic of Poetry (Shijing), Hymns of Shang'], ['Book of Documents (Shujing)']], jesus: [CTEXT('Analects 7.34', 'analects/shu-er')], problem: [CTEXT('Mencius 6A:2', 'mengzi/gaozi-i'), CTEXT('Xunzi 23', 'xunzi/xing-e')],
    remedy: [CTEXT('Analects 12.1', 'analects/yan-yuan')], authority: [CTEXT('Analects 7.1', 'analects/shu-er')], end: [CTEXT('Analects 11.12', 'analects/xian-jin'), ['Classic of Filial Piety, ch. 1']] },
  cases: [
    { s: 'China’s oldest classics speak of Shangdi, the Lord on High, who watches over the people and grants Heaven’s mandate.', cite: [['Classic of Poetry (Shijing), Hymns of Shang'], ['Book of Documents (Shujing)']], ans: 'God “did not leave Himself without a witness” among the nations, and Paul proclaimed to Athens the God they worshiped “in ignorance.”' },
    { s: 'The Tao Te Ching opens, “The Tao that can be spoken is not the eternal Tao; the name that can be named is not the eternal name.”', cite: [CTEXT('Tao Te Ching 1', 'dao-de-jing'), CTEXT('Tao Te Ching 25', 'dao-de-jing')], ans: 'John says the Word was with God, was God, and “became flesh.” The Way has spoken and has a name: “I am the way.”' },
    { s: 'Confucius said he dared not claim to be a sage or a man of perfect humaneness, and Mencius taught that human nature is good, as water flows downhill.', cite: [CTEXT('Analects 7.34', 'analects/shu-er'), CTEXT('Mencius 6A:2', 'mengzi/gaozi-i')], ans: '“The heart is more deceitful than anything else,” and God promises, “I will give you a new heart.”' },
    { s: 'The Classic of Filial Piety calls filial piety the root of virtue, and Chinese rites honor ancestors with offerings.', cite: [['Classic of Filial Piety, ch. 1'], ['Book of Rites (Liji)']], ans: '“Honor your father and your mother” is the first commandment with a promise, but the living may not “inquire of the dead,” and there is one mediator.' },
    { s: 'The Tao Te Ching teaches that opposites arise together, so that beauty and ugliness, good and not-good, define each other.', cite: [CTEXT('Tao Te Ching 2', 'dao-de-jing'), CTEXT('Tao Te Ching 42', 'dao-de-jing')], ans: '“God is light, and there is absolutely no darkness in Him.” Evil is not part of the balance; God will wipe it away.' }
  ]
},
shinto: {
  cmp: { god: [['Kojiki (712), book 1']], jesus: [['Nihon Shoki (720), book 1']], problem: [['Kojiki, book 1 (Izanagi in Yomi)']], remedy: [['Engishiki (927), book 8: Oharae no Kotoba (Great Purification)']], authority: [['Kojiki (712)'], ['Nihon Shoki (720)']], end: [['Motoori Norinaga, Tamakushige (1787)']] },
  cases: [
    { s: 'The Kojiki tells of kami who came into being in the High Plain of Heaven, and of Izanagi and Izanami giving birth to the islands of Japan and to further kami.', cite: [['Kojiki (712), book 1'], ['Nihon Shoki (720), book 1']], ans: '“In the beginning God created the heavens and the earth,” and Paul warns against those who “worshiped and served what has been created instead of the Creator.”' },
    { s: 'The Great Purification prayer lists offenses and impurities to be swept away by the kami of the rivers and the sea.', cite: [['Engishiki (927), book 8: Oharae no Kotoba'], ['Kojiki, book 1 (Izanagi’s washing)']], ans: 'Jesus says defilement comes “from within, out of people’s hearts,” and only “the blood of Christ” can “cleanse our consciences.”' },
    { s: 'Shinto thought, as Motoori Norinaga describes it, sends the dead to the realm of Yomi, and household rites honor ancestors as kami.', cite: [['Motoori Norinaga, Tamakushige (1787)'], ['Kojiki, book 1 (Yomi)']], ans: '“It is appointed for people to die once, and after this, judgment,” and Jesus says, “I am the resurrection and the life.”' },
    { s: 'The Kojiki traces the imperial line to Amaterasu; in 1946 Emperor Hirohito denied that he was a living god.', cite: [['Kojiki, book 1 (Amaterasu)'], ['Imperial Rescript of 1 January 1946 (the “Humanity Declaration”)']], ans: 'God’s people honor rulers but worship God alone: “We must obey God rather than people.”' }
  ]
},
traditional: {
  cmp: { god: [['Akan proverb: “No one shows a child the Supreme Being”']], jesus: [['Henry Callaway, The Religious System of the Amazulu (1870)']], problem: [['John Mbiti, African Religions and Philosophy (1969), on witchcraft and misfortune']],
    remedy: [['Odu Ifa (the Yoruba Ifa corpus)']], authority: [['Oral tradition and elders, as recorded in Mbiti (1969)']], end: [['John Mbiti, African Religions and Philosophy (1969), “the living dead”']] },
  cases: [
    { s: 'Zulu tradition, as recorded by Henry Callaway, tells of Unkulunkulu, the first ancestor and maker of things, who is now remote from daily life.', cite: [['Henry Callaway, The Religious System of the Amazulu (1870)'], ['Akan proverb: “No one shows a child the Supreme Being”']], ans: 'God made every nation “so that they might seek God … though He is not far from each one of us,” and the Son “has revealed Him.”' },
    { s: 'Traditional practice consults diviners such as the Yoruba babalawo, reading the Ifa verses to learn which spirits must be appeased.', cite: [['Odu Ifa (the Yoruba Ifa corpus)']], ans: 'Christ “disarmed the rulers and authorities and disgraced them publicly,” and nothing in creation can separate believers from God’s love.' },
    { s: 'Ancestors are “the living dead” who remain part of the family, receiving offerings and guarding or punishing the living.', cite: [['John Mbiti, African Religions and Philosophy (1969), “the living dead”']], ans: 'Scripture forbids those who “inquire of the dead” and brings believers to “the spirits of righteous people made perfect, and to Jesus, the mediator.”' },
    { s: 'Animal sacrifice is offered to restore harmony with spirits and ancestors when misfortune strikes.', cite: [['Odu Ifa (the Yoruba Ifa corpus)'], ['John Mbiti, African Religions and Philosophy (1969)']], ans: '“It is impossible for the blood of bulls and goats to take away sins,” but Christ “offered one sacrifice for sins forever.”' },
    { s: 'Misfortune is often traced to witchcraft, curses, or angry spirits, which must be found out and countered.', cite: [['John Mbiti, African Religions and Philosophy (1969), on witchcraft and misfortune']], ans: '“You did not receive a spirit of slavery to fall back into fear,” and “perfect love drives out fear.”' }
  ]
},
atheism: {
  cmp: { god: [['Carl Sagan, Cosmos (1980), ch. 1'], ['Richard Dawkins, The God Delusion (2006), ch. 4']], jesus: [['Bertrand Russell, Why I Am Not a Christian (1927)'], ['Christopher Hitchens, god Is Not Great (2007), ch. 8']],
    problem: [['Humanist Manifesto III (2003)']], remedy: [['Humanist Manifesto III (2003)']], authority: [['Humanist Manifesto III (2003)']], end: [['Bertrand Russell, What I Believe (1925)']] },
  cases: [
    { s: 'Carl Sagan opened Cosmos with “The Cosmos is all that is or ever was or ever will be,” and Lawrence Krauss argues a universe can come from “nothing.”', cite: [['Carl Sagan, Cosmos (1980), ch. 1'], ['Lawrence Krauss, A Universe from Nothing (2012)']], ans: '“In the beginning God created the heavens and the earth.” What is seen “was made from things that are not visible.”' },
    { s: 'Dawkins argues that fine-tuning is better explained by a multiverse and natural selection than by a designer, since a designer would need explaining too.', cite: [['Richard Dawkins, The God Delusion (2006), ch. 4']], ans: '“The heavens declare the glory of God,” and God’s “invisible attributes … have been clearly seen … through what He has made.”' },
    { s: 'Dawkins writes that the universe has “no design, no purpose, no evil, no good, nothing but pitiless indifference.”', cite: [['Richard Dawkins, River Out of Eden (1995), ch. 4']], ans: 'Paul says God’s law is “written on their hearts,” with consciences that “accuse or even excuse them.”' },
    { s: 'Darwin worried whether “the convictions of man’s mind, which has been developed from the mind of the lower animals, are of any value.”', cite: [['Charles Darwin, letter to William Graham, 3 July 1881']], ans: 'We are made in the image of a rational God, and in Christ “are hidden all the treasures of wisdom and knowledge.”' },
    { s: 'Hume argued that no testimony is enough to establish a miracle, and Hitchens called the Gospels unreliable myth.', cite: [['David Hume, An Enquiry Concerning Human Understanding (1748), sec. 10'], ['Christopher Hitchens, god Is Not Great (2007), ch. 8']], ans: 'The apostles were eyewitnesses who saw, touched, and ate with the risen Jesus, and more than five hundred saw Him at once.' },
    { s: 'Hume restated Epicurus: if God is willing to prevent evil but not able, He is impotent; if able but not willing, He is malevolent.', cite: [['David Hume, Dialogues Concerning Natural Religion (1779), part 10']], ans: 'What others meant for evil “God planned it for good,” and the Son shared our flesh “so that through His death He might destroy the one holding the power of death.”' }
  ]
},
newspirit: {
  cmp: { god: [['Helena Blavatsky, The Secret Doctrine (1888)'], ['Doreen Valiente, “The Charge of the Goddess”']], jesus: [['A Course in Miracles (1976)'], ['Eckhart Tolle, The Power of Now (1997)']], problem: [['Eckhart Tolle, A New Earth (2005)']],
    remedy: [['Rhonda Byrne, The Secret (2006)']], authority: [['A Course in Miracles (1976), Introduction']], end: [['Shirley MacLaine, Out on a Limb (1983)']] },
  cases: [
    { s: 'A Course in Miracles teaches, “Nothing real can be threatened. Nothing unreal exists,” and new spirituality treats truth as what resonates with the seeker.', cite: [['A Course in Miracles (1976), Introduction']], ans: 'Jesus came “to testify to the truth,” and prayed, “Your word is truth.”' },
    { s: 'Shirley MacLaine popularized the idea that each of us is God, and A Course in Miracles teaches that we are one with God and never separated.', cite: [['Shirley MacLaine, Dancing in the Light (1985)'], ['A Course in Miracles (1976)']], ans: 'The serpent’s promise was “you will be like God.” Scripture answers, “Know that the LORD is God. He made us, and we are His.”' },
    { s: 'The Secret teaches a “law of attraction” by which thoughts draw matching energy and outcomes from the universe.', cite: [['Rhonda Byrne, The Secret (2006)']], ans: 'The God of Scripture is a Person who searches and knows us, and who “so loved the world that He gave His one and only Son.”' },
    { s: 'The Wiccan Rede says, “An it harm none, do what ye will,” and practitioners cast spells and consult tarot and spirit guides.', cite: [['Doreen Valiente, the Wiccan Rede (1964)'], ['Doreen Valiente, “The Charge of the Goddess”']], ans: '“No one among you is to … practice divination … cast spells, consult a medium or a spiritist,” and the Ephesians burned their magic books when they believed.' },
    { s: 'Eckhart Tolle teaches that awakening from the ego to the presence within is humanity’s great need.', cite: [['Eckhart Tolle, A New Earth (2005)'], ['Eckhart Tolle, The Power of Now (1997)']], ans: 'God “has put eternity into their hearts,” and Jesus came “so that they may have life and have it in abundance.”' }
  ]
}
};
