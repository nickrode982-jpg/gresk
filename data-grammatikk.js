// Grammatikk A2–B1. Forklaringer på norsk.
// ex: eksempler «gresk | norsk».
// q: oppgaver «setning med ___ | riktig svar | feil; feil | norsk oversettelse | forklaring».
// Hver oppgave har et holdepunkt (tid, person, kjønn) som gjør at bare ett alternativ er riktig.
window.GRAM = [
{id:'alfabet', lvl:'A1', no:'Alfabetet og uttale', el:'Αλφάβητο και προφορά', html:`
<p>Gresk skrives slik det uttales, nesten uten unntak. Lærer du reglene her, kan du lese alt høyt.</p>
<p>I uttalehjelpen under betyr <b>u</b> norsk o (som i «sko») og <b>o</b> norsk å (som i «på»).</p>
<table><tr><th>Bokstav</th><th>Uttale</th></tr>
<tr><td>Α α</td><td>a</td></tr><tr><td>Β β</td><td>v</td></tr>
<tr><td>Γ γ</td><td>stemt «gh» foran a, o, u; som norsk j foran e og i</td></tr>
<tr><td>Δ δ</td><td>stemt th, som i engelsk «this»</td></tr>
<tr><td>Ε ε</td><td>e</td></tr><tr><td>Ζ ζ</td><td>z (stemt s)</td></tr>
<tr><td>Η η</td><td>i</td></tr><tr><td>Θ θ</td><td>ustemt th, som i engelsk «think»</td></tr>
<tr><td>Ι ι</td><td>i</td></tr><tr><td>Κ κ</td><td>k</td></tr><tr><td>Λ λ</td><td>l</td></tr>
<tr><td>Μ μ</td><td>m</td></tr><tr><td>Ν ν</td><td>n</td></tr><tr><td>Ξ ξ</td><td>ks</td></tr>
<tr><td>Ο ο</td><td>o (som norsk å)</td></tr><tr><td>Π π</td><td>p</td></tr>
<tr><td>Ρ ρ</td><td>rullende r</td></tr><tr><td>Σ σ ς</td><td>s (ς bare i slutten av ord)</td></tr>
<tr><td>Τ τ</td><td>t</td></tr><tr><td>Υ υ</td><td>i</td></tr><tr><td>Φ φ</td><td>f</td></tr>
<tr><td>Χ χ</td><td>som tysk «ach» foran a, o, u; som norsk kj (i «kino») foran e og i</td></tr>
<tr><td>Ψ ψ</td><td>ps</td></tr><tr><td>Ω ω</td><td>o (som norsk å)</td></tr></table>
<h3>Bokstavkombinasjoner</h3>
<table><tr><td>αι</td><td>e</td></tr><tr><td>ει, οι, υι</td><td>i</td></tr>
<tr><td>ου</td><td>u (norsk o i «sko»)</td></tr>
<tr><td>αυ, ευ</td><td>av, ev (foran stemte lyder og vokaler) / af, ef (foran ustemte: κ, π, τ, χ, φ, θ, σ, ξ, ψ)</td></tr>
<tr><td>μπ</td><td>b (inni ord ofte mb)</td></tr>
<tr><td>ντ</td><td>d (inni ord ofte nd)</td></tr>
<tr><td>γκ, γγ</td><td>g (inni ord ofte ng)</td></tr>
<tr><td>τσ, τζ</td><td>ts, dz</td></tr></table>
<h3>Aksent og tegn</h3>
<p>Aksenten (΄) viser hvilken stavelse som har trykk. Den skrives på alle ord med mer enn én stavelse, og den kan endre betydningen: <b>πότε</b> = når?, <b>ποτέ</b> = aldri; <b>πού</b> = hvor?, <b>που</b> = som.</p>
<p>Gresk bruker <b>;</b> som spørsmålstegn: <b>Τι κάνεις;</b> = Hvordan har du det?</p>
<p>Og husk: <b>ναι</b> (uttales «ne») betyr <b>ja</b>. Nei heter <b>όχι</b>.</p>`,
ex:`
καλημέρα | god morgen [kaliméra]
ευχαριστώ | takk [efharistó]
παρακαλώ | vær så snill / vær så god [parakaló]
θάλασσα | hav [thálassa]
δρόμος | vei [dhrómos], δ som i engelsk «this»
γιαγιά | bestemor [jajá]
μπαμπάς | pappa [babás]
ντομάτα | tomat [domáta]
αυτοκίνητο | bil [aftokínito]
αύριο | i morgen [ávrio]
`, q:`
Hvilket ord betyr «aldri»? | ποτέ | πότε; πόσο | | Aksenten endrer betydningen: πότε = når?, ποτέ = aldri.
Hvordan uttales «ου»? | som norsk o i «sko» | som norsk u i «hus»; som norsk å i «på» | | ου uttales alltid som norsk o i «sko».
Hvordan uttales «μπ» i «μπαμπάς»? | b | mp; p | | μπ i begynnelsen av ord = b.
Hvilket tegn er spørsmålstegn på gresk? | ; | ?; : | | Gresk bruker ; som spørsmålstegn: Τι κάνεις;
Hvordan uttales «αι» i «και»? | e | ai; i | | αι uttales e: και = «ke».
Hvilke bokstaver uttales alle som i? | η, ι, υ | η, ε, α; ο, ω, υ | | η, ι og υ (og ει, οι) uttales alle i.
Hvordan uttales «αυ» i «αύριο»? | av | au; af | | αυ = av foran stemte lyder og vokaler (αύριο), af foran ustemte (αυτό).
Hvor brukes ς? | bare i slutten av ord | bare i begynnelsen av ord; hvor som helst i ordet | | σ i begynnelsen og inni ord, ς i slutten: σας.
Hva betyr «ναι»? | ja | nei; kanskje | | Ναι (uttales «ne») betyr ja! Nei heter όχι.
Hvilken stavelse har trykk i «θάλασσα»? | den første | den andre; den siste | | Aksenten (΄) står over vokalen i stavelsen med trykk: θά-λασ-σα.
`},

{id:'artikler', lvl:'A2', no:'Kjønn, artikler og kasus', el:'Γένος, άρθρο και πτώση', html:`
<p>Gresk har tre kjønn, som norsk: <b>hankjønn</b>, <b>hunkjønn</b> og <b>intetkjønn</b>. Artikkelen står <i>foran</i> ordet (ikke som endelse slik som i norsk «huset»).</p>
<p>Gresk har også <b>kasus</b>: ordet endrer form etter hvilken rolle det har i setningen.</p>
<ul><li><b>Nominativ</b>: subjektet (den som gjør noe).</li>
<li><b>Akkusativ</b>: objektet, og etter nesten alle preposisjoner.</li>
<li><b>Genitiv</b>: eierskap (som norsk «Nikos' hus»).</li></ul>
<h3>Bestemt artikkel</h3>
<table><tr><th></th><th>hankj.</th><th>hunkj.</th><th>intetkj.</th></tr>
<tr><td>nom. entall</td><td>ο</td><td>η</td><td>το</td></tr>
<tr><td>gen. entall</td><td>του</td><td>της</td><td>του</td></tr>
<tr><td>akk. entall</td><td>τον</td><td>τη(ν)</td><td>το</td></tr>
<tr><td>nom. flertall</td><td>οι</td><td>οι</td><td>τα</td></tr>
<tr><td>gen. flertall</td><td>των</td><td>των</td><td>των</td></tr>
<tr><td>akk. flertall</td><td>τους</td><td>τις</td><td>τα</td></tr></table>
<p><b>τη / την</b>: -ν beholdes foran vokal og foran κ, π, τ, ξ, ψ, μπ, ντ, γκ, τσ, τζ: <b>την Ελένη</b>, <b>την πόρτα</b>, men <b>τη Μαρία</b>. Hankjønn <b>τον</b> skrives alltid med -ν.</p>
<h3>Ubestemt artikkel</h3>
<table><tr><th></th><th>hankj.</th><th>hunkj.</th><th>intetkj.</th></tr>
<tr><td>nom.</td><td>ένας</td><td>μια / μία</td><td>ένα</td></tr>
<tr><td>gen.</td><td>ενός</td><td>μιας</td><td>ενός</td></tr>
<tr><td>akk.</td><td>έναν</td><td>μια / μία</td><td>ένα</td></tr></table>
<p>Gresk bruker bestemt artikkel oftere enn norsk, også foran navn: <b>Ο Νίκος είναι εδώ.</b> = Nikos er her.</p>`,
ex:`
Ο καφές είναι ζεστός. | Kaffen er varm.
Η Μαρία πίνει τσάι. | Maria drikker te.
Το παιδί παίζει. | Barnet leker.
Βλέπω τον Νίκο. | Jeg ser Nikos.
Έχω ένα σπίτι και ένα αυτοκίνητο. | Jeg har et hus og en bil.
Θέλω έναν καφέ και μια μπίρα. | Jeg vil ha en kaffe og en øl.
`, q:`
___ σπίτι μου είναι μικρό. | Το | Ο; Η | Huset mitt er lite. | σπίτι er intetkjønn → το.
___ μητέρα μου είναι δασκάλα. | Η | Ο; Το | Moren min er lærer. | μητέρα er hunkjønn → η.
___ καφές είναι ζεστός. | Ο | Η; Το | Kaffen er varm. | καφές er hankjønn → ο.
Βλέπω ___ φίλο μου. | τον | ο; το | Jeg ser vennen min. | Objekt → akkusativ. Hankjønn akkusativ: τον.
Ξέρεις ___ Ελένη; | την | η; τον | Kjenner du Eleni? | Objekt, hunkjønn akkusativ: τη(ν). Foran vokal skrives -ν.
Έχω ___ ανιψιό. | έναν | ένας; ένα | Jeg har en nevø. | Ubestemt artikkel, hankjønn akkusativ: έναν.
Θέλω ___ μπίρα. | μια | ένας; ένα | Jeg vil ha en øl. | μπίρα er hunkjønn → μια.
___ παιδιά παίζουν στον κήπο. | Τα | Οι; Τους | Barna leker i hagen. | Flertall av το παιδί: τα παιδιά.
___ φοιτητές διαβάζουν. | Οι | Τα; Τους | Studentene leser. | Subjekt i flertall, hankjønn: οι.
Ο Νίκος βλέπει ___ φίλους του. | τους | οι; τα | Nikos ser vennene sine. | Objekt i flertall, hankjønn: τους.
`},

{id:'substantiv', lvl:'A2', no:'Substantiv i entall og flertall', el:'Ουσιαστικά', html:`
<p>Endelsen forteller ofte hvilket kjønn ordet har, og hvordan det bøyes i flertall.</p>
<table><tr><th>Entall</th><th>Flertall</th><th>Eksempel</th></tr>
<tr><td colspan="3"><b>Hankjønn</b></td></tr>
<tr><td>-ος</td><td>-οι</td><td>ο δρόμος – οι δρόμοι</td></tr>
<tr><td>-ας</td><td>-ες</td><td>ο πατέρας – οι πατέρες</td></tr>
<tr><td>-ης</td><td>-ες</td><td>ο μαθητής – οι μαθητές</td></tr>
<tr><td>-ές, -άς, -ούς</td><td>-έδες, -άδες, -ούδες</td><td>ο καφές – οι καφέδες, ο παππούς – οι παππούδες</td></tr>
<tr><td colspan="3"><b>Hunkjønn</b></td></tr>
<tr><td>-α</td><td>-ες</td><td>η ώρα – οι ώρες</td></tr>
<tr><td>-η</td><td>-ες</td><td>η αδερφή – οι αδερφές</td></tr>
<tr><td>-η</td><td>-εις</td><td>η πόλη – οι πόλεις</td></tr>
<tr><td>-ά</td><td>-άδες</td><td>η γιαγιά – οι γιαγιάδες</td></tr>
<tr><td>-ος</td><td>-οι</td><td>η οδός – οι οδοί (noen få hunkjønnsord på -ος)</td></tr>
<tr><td colspan="3"><b>Intetkjønn</b></td></tr>
<tr><td>-ο</td><td>-α</td><td>το βιβλίο – τα βιβλία</td></tr>
<tr><td>-ι</td><td>-ια</td><td>το παιδί – τα παιδιά, το τραπέζι – τα τραπέζια</td></tr>
<tr><td>-μα</td><td>-ματα</td><td>το μάθημα – τα μαθήματα</td></tr>
<tr><td>-ος</td><td>-η</td><td>το δάσος – τα δάση</td></tr></table>
<h3>Akkusativ</h3>
<p>Hankjønnsord mister <b>-ς</b> i akkusativ entall: <b>τον δρόμο, τον πατέρα, τον μαθητή</b>. Hunkjønn og intetkjønn har samme form i nominativ og akkusativ entall.</p>
<p>I akkusativ flertall får hankjønnsord på -ος endelsen <b>-ους</b>: <b>τους δρόμους</b>. Ord på -ας og -ης beholder -ες: <b>τους πατέρες</b>.</p>`,
ex:`
ένας φίλος – δύο φίλοι | en venn – to venner
μια ώρα – τρεις ώρες | en time – tre timer
ένα βιβλίο – πολλά βιβλία | en bok – mange bøker
ένα παιδί – δύο παιδιά | et barn – to barn
μια πόλη – δύο πόλεις | en by – to byer
ένα μάθημα – πέντε μαθήματα | en leksjon – fem leksjoner
`, q:`
Ένα βιβλίο, δύο ___. | βιβλία | βιβλίοι; βιβλίες | En bok, to bøker. | -ο → -α.
Ένας δρόμος, πολλοί ___. | δρόμοι | δρόμα; δρόμες | En vei, mange veier. | -ος → -οι.
Μια ώρα, τρεις ___. | ώρες | ώροι; ώρα | En time, tre timer. | -α → -ες.
Ένα παιδί, πολλά ___. | παιδιά | παιδοί; παιδές | Et barn, mange barn. | -ι → -ιά.
Μια πόλη, δύο ___. | πόλεις | πόλες; πόλοι | En by, to byer. | Mange hunkjønnsord på -η får -εις i flertall.
Ένα μάθημα, πέντε ___. | μαθήματα | μαθήμες; μάθημα | En leksjon, fem leksjoner. | -μα → -ματα.
Ένας μαθητής, δέκα ___. | μαθητές | μαθητοί; μαθητάδες | En elev, ti elever. | -ης → -ες.
Ένας παππούς, δύο ___. | παππούδες | παππούς; παππούοι | En bestefar, to bestefedre. | -ούς → -ούδες.
Βλέπω τον ___. (ο δρόμος) | δρόμο | δρόμος; δρόμου | Jeg ser veien. | Hankjønn mister -ς i akkusativ.
Ξέρω τους ___. (οι φοιτητές) | φοιτητές | φοιτητούς; φοιτητή | Jeg kjenner studentene. | Ord på -ης: akkusativ flertall = -ες.
Αγαπάω τους ___ μου. (οι φίλοι) | φίλους | φίλοι; φίλο | Jeg er glad i vennene mine. | -ος → akkusativ flertall -ους.
`},

{id:'genitiv', lvl:'A2', no:'Genitiv – eierskap', el:'Η γενική', html:`
<p>Genitiv brukes som norsk s-genitiv eller «til»: <b>το σπίτι του Νίκου</b> = Nikos' hus / huset til Nikos. Legg merke til rekkefølgen: det man eier, kommer først.</p>
<table><tr><th>Nominativ</th><th>Genitiv entall</th><th>Genitiv flertall</th></tr>
<tr><td>ο δρόμος</td><td>του δρόμου</td><td>των δρόμων</td></tr>
<tr><td>ο πατέρας</td><td>του πατέρα</td><td>των πατέρων</td></tr>
<tr><td>ο μαθητής</td><td>του μαθητή</td><td>των μαθητών</td></tr>
<tr><td>η ώρα</td><td>της ώρας</td><td>των ωρών</td></tr>
<tr><td>η αδερφή</td><td>της αδερφής</td><td>των αδερφών</td></tr>
<tr><td>η πόλη</td><td>της πόλης</td><td>των πόλεων</td></tr>
<tr><td>το βιβλίο</td><td>του βιβλίου</td><td>των βιβλίων</td></tr>
<tr><td>το παιδί</td><td>του παιδιού</td><td>των παιδιών</td></tr>
<tr><td>το μάθημα</td><td>του μαθήματος</td><td>των μαθημάτων</td></tr></table>
<p>Genitiv flertall ender alltid på <b>-ων</b>.</p>
<p>Navn: <b>ο Νίκος → του Νίκου</b>, <b>ο Κώστας → του Κώστα</b>, <b>η Μαρία → της Μαρίας</b>, <b>η Ελένη → της Ελένης</b>.</p>
<h3>Min, din, hans …</h3>
<p>Eiendomsord er korte genitivformer som står <i>etter</i> substantivet (som norsk «huset mitt»):</p>
<table><tr><td>μου</td><td>min/mitt/mine</td><td>μας</td><td>vår/vårt/våre</td></tr>
<tr><td>σου</td><td>din/ditt/dine</td><td>σας</td><td>deres (dere)</td></tr>
<tr><td>του / της / του</td><td>hans / hennes / dens</td><td>τους</td><td>deres (de)</td></tr></table>
<p><b>το σπίτι μου</b> = huset mitt, <b>η μητέρα της</b> = moren hennes. Har ordet trykk på tredje siste stavelse, får det en ekstra aksent: <b>το όνομά μου</b>.</p>`,
ex:`
Το σπίτι του Νίκου είναι μεγάλο. | Nikos' hus er stort.
Το αυτοκίνητο της Μαρίας είναι καινούργιο. | Marias bil er ny.
Η πόρτα του σπιτιού είναι ανοιχτή. | Døra til huset er åpen.
Τα βιβλία των παιδιών είναι εδώ. | Barnas bøker er her.
Πού είναι το κινητό μου; | Hvor er mobilen min?
Πώς είναι το όνομά σου; | Hva er navnet ditt?
`, q:`
Το σπίτι ___ Νίκου είναι μεγάλο. | του | της; τον | Nikos' hus er stort. | Genitiv hankjønn: του.
Το αυτοκίνητο ___ Μαρίας είναι κόκκινο. | της | του; τη | Marias bil er rød. | Genitiv hunkjønn: της.
Η μητέρα του ___ είναι γιατρός. (ο Κώστας) | Κώστα | Κώστας; Κώστου | Kostas' mor er lege. | Navn på -ας: genitiv på -α.
Ποιο είναι το όνομα του ___; (το παιδί) | παιδιού | παιδί; παιδιών | Hva heter barnet? | Intetkjønn på -ι: genitiv -ιού.
Μένω στο κέντρο της ___. (η πόλη) | πόλης | πόλη; πόλεις | Jeg bor i sentrum av byen. | Hunkjønn på -η: genitiv -ης.
Η πόρτα του ___ είναι ανοιχτή. (το σπίτι) | σπιτιού | σπίτι; σπιτιών | Døra til huset er åpen. | σπίτι → του σπιτιού.
Τα βιβλία των ___ είναι στο τραπέζι. (οι μαθητές) | μαθητών | μαθητές; μαθητή | Elevenes bøker ligger på bordet. | Genitiv flertall ender alltid på -ων.
Πού είναι το κινητό ___; (mitt) | μου | εγώ; εμένα | Hvor er mobilen min? | Eiendom: kort genitivform etter substantivet.
Η αδερφή ___ μένει στο Όσλο. (hans) | του | της; τον | Søsteren hans bor i Oslo. | του = hans, της = hennes.
Αυτή είναι η τσάντα ___; (din) | σου | σε; εσύ | Er dette vesken din? | σου = din.
Το γραφείο του ___ είναι στον πρώτο όροφο. (ο διευθυντής) | διευθυντή | διευθυντής; διευθυντών | Direktørens kontor ligger i første etasje. | Hankjønn på -ης: genitiv -η.
`},

{id:'adjektiv', lvl:'A2', no:'Adjektiver', el:'Επίθετα', html:`
<p>Adjektivet bøyes i samme kjønn, tall og kasus som substantivet det beskriver.</p>
<table><tr><th></th><th>hankj.</th><th>hunkj.</th><th>intetkj.</th></tr>
<tr><td>-ος, -η, -ο</td><td>καλός</td><td>καλή</td><td>καλό</td></tr>
<tr><td>-ος, -α, -ο</td><td>ωραίος</td><td>ωραία</td><td>ωραίο</td></tr>
<tr><td>-ύς, -ιά, -ύ</td><td>βαρύς</td><td>βαριά</td><td>βαρύ</td></tr>
<tr><td>uregelmessig</td><td>πολύς</td><td>πολλή</td><td>πολύ</td></tr></table>
<p>-ος, -α, -ο brukes særlig når det står en vokal foran endelsen (ωραίος, νέος, παλιός) og i noen andre ord (κρύος, σκούρος).</p>
<h3>Flertall</h3>
<table><tr><th>entall</th><th>flertall</th></tr>
<tr><td>ο καλός φίλος</td><td>οι καλοί φίλοι</td></tr>
<tr><td>η καλή φίλη</td><td>οι καλές φίλες</td></tr>
<tr><td>το καλό παιδί</td><td>τα καλά παιδιά</td></tr></table>
<p>Noen farger bøyes ikke: <b>μπλε, καφέ, γκρι, ροζ, μωβ</b>.</p>
<p>Adjektivet kan stå foran substantivet (<b>ο μεγάλος σκύλος</b> = den store hunden) eller etter verbet είμαι (<b>Ο σκύλος είναι μεγάλος.</b> = Hunden er stor).</p>`,
ex:`
Ο Νίκος είναι ψηλός. | Nikos er høy.
Η Μαρία είναι ψηλή. | Maria er høy.
Το σπίτι είναι μεγάλο. | Huset er stort.
Έχω ένα καινούργιο αυτοκίνητο. | Jeg har en ny bil.
Τα παιδιά είναι χαρούμενα. | Barna er glade.
Οι φίλες μου είναι πολύ ωραίες. | Venninnene mine er veldig pene.
`, q:`
Η Μαρία είναι πολύ ___. (καλός) | καλή | καλός; καλό | Maria er veldig snill. | Hunkjønn: καλή.
Έχω ένα ___ αυτοκίνητο. (καινούργιος) | καινούργιο | καινούργιος; καινούργια | Jeg har en ny bil. | αυτοκίνητο er intetkjønn → -ο.
Ο καφές είναι ___. (κρύος) | κρύος | κρύα; κρύο | Kaffen er kald. | καφές er hankjønn → κρύος.
Τα παιδιά είναι ___. (χαρούμενος) | χαρούμενα | χαρούμενοι; χαρούμενες | Barna er glade. | Intetkjønn flertall → -α.
Οι φίλες μου είναι πολύ ___. (ωραίος) | ωραίες | ωραίοι; ωραία | Venninnene mine er veldig pene. | Hunkjønn flertall → -ες.
Θέλω ένα ___ ποτήρι νερό. (κρύος) | κρύο | κρύος; κρύα | Jeg vil ha et glass kaldt vann. | ποτήρι er intetkjønn → κρύο.
Η βαλίτσα είναι πολύ ___. (βαρύς) | βαριά | βαρύς; βαρύ | Kofferten er veldig tung. | -ύς, -ιά, -ύ: hunkjønn βαριά.
Έχουμε ___ δουλειά σήμερα. (πολύς) | πολλή | πολύς; πολλοί | Vi har mye arbeid i dag. | δουλειά er hunkjønn → πολλή.
Μου αρέσουν τα ___ παπούτσια σου. (μαύρος) | μαύρα | μαύροι; μαύρες | Jeg liker de svarte skoene dine. | παπούτσια er intetkjønn flertall → -α.
Θέλω το ___ φόρεμα. (μπλε) | μπλε | μπλα; μπλο | Jeg vil ha den blå kjolen. | μπλε bøyes ikke.
`},

{id:'pronomen', lvl:'A2', no:'Personlige pronomen', el:'Προσωπικές αντωνυμίες', html:`
<p>Gresk har <b>sterke</b> og <b>svake</b> (korte) pronomen.</p>
<table><tr><th></th><th>subjekt</th><th>sterk objektform</th><th>svak akkusativ</th><th>svak genitiv</th></tr>
<tr><td>jeg</td><td>εγώ</td><td>εμένα</td><td>με</td><td>μου</td></tr>
<tr><td>du</td><td>εσύ</td><td>εσένα</td><td>σε</td><td>σου</td></tr>
<tr><td>han</td><td>αυτός</td><td>αυτόν</td><td>τον</td><td>του</td></tr>
<tr><td>hun</td><td>αυτή</td><td>αυτή(ν)</td><td>τη(ν)</td><td>της</td></tr>
<tr><td>den/det (intetkj.)</td><td>αυτό</td><td>αυτό</td><td>το</td><td>του</td></tr>
<tr><td>vi</td><td>εμείς</td><td>εμάς</td><td>μας</td><td>μας</td></tr>
<tr><td>dere</td><td>εσείς</td><td>εσάς</td><td>σας</td><td>σας</td></tr>
<tr><td>de</td><td>αυτοί, αυτές, αυτά</td><td>αυτούς, αυτές, αυτά</td><td>τους, τις, τα</td><td>τους</td></tr></table>
<ul><li>Subjektet sløyfes oftest, fordi verbendelsen viser personen: <b>Μιλάω ελληνικά.</b> = Jeg snakker gresk.</li>
<li><b>Svak akkusativ</b> = direkte objekt: <b>Τον βλέπω.</b> = Jeg ser ham.</li>
<li><b>Svak genitiv</b> = «til meg/deg …»: <b>Σου δίνω το βιβλίο.</b> = Jeg gir deg boka.</li>
<li><b>Sterk form</b> etter preposisjoner og for å framheve: <b>για σένα</b> = til deg, <b>με μένα</b> = med meg.</li></ul>
<h3>Plassering</h3>
<p>Svake pronomen står <b>foran</b> verbet, også etter δεν, θα og να: <b>Δεν τον ξέρω. Θα σε δω. Θέλω να το δω.</b></p>
<p>Etter imperativ står de <b>etter</b> verbet: <b>Πες μου! Δώσε μου το.</b></p>
<p>Med to pronomen kommer genitiv før akkusativ: <b>Μου το έδωσε.</b> = Han ga meg det.</p>`,
ex:`
Ξέρεις τον Νίκο; – Ναι, τον ξέρω. | Kjenner du Nikos? – Ja, jeg kjenner ham.
Σου αρέσει; | Liker du det?
Θα σε πάρω τηλέφωνο. | Jeg ringer deg.
Δώσε μου το νερό, σε παρακαλώ. | Gi meg vannet, er du snill.
Αυτό είναι για σένα. | Dette er til deg.
Μου το είπε χθες. | Han sa det til meg i går.
`, q:`
Ξέρεις τη Μαρία; – Ναι, ___ ξέρω. | την | τον; της | Kjenner du Maria? – Ja, jeg kjenner henne. | Direkte objekt, hunkjønn: τη(ν). Foran ξ beholdes -ν.
Πού είναι ο Νίκος; ___ βλέπεις; | Τον | Το; Του | Hvor er Nikos? Ser du ham? | Direkte objekt, hankjønn: τον.
Θα ___ πάρω τηλέφωνο αύριο. (deg) | σε | σου; εσύ | Jeg ringer deg i morgen. | παίρνω (κάποιον) τηλέφωνο tar akkusativ: σε.
___ δίνω το βιβλίο. (til deg) | Σου | Σε; Εσύ | Jeg gir deg boka. | «Til deg» = svak genitiv: σου.
Δώσε ___ το αλάτι, σε παρακαλώ. | μου | με; εγώ | Gi meg saltet, er du snill. | «Til meg» = μου. Etter imperativ står pronomenet etter verbet.
Αυτό το δώρο είναι για ___. (deg) | σένα | σου; εσύ | Denne gaven er til deg. | Etter preposisjon: sterk form (εσένα/σένα).
Θέλεις να ___ βοηθήσω; (deg) | σε | σου; εσένα | Vil du at jeg skal hjelpe deg? | βοηθάω tar akkusativ: σε.
Τα κλειδιά; Δεν ___ βρίσκω! | τα | τις; τους | Nøklene? Jeg finner dem ikke! | τα κλειδιά er intetkjønn flertall → τα.
Είπες στη Μαρία; – Ναι, ___ το είπα. | της | την; τη | Har du sagt det til Maria? – Ja, jeg har sagt det til henne. | «Til henne» = genitiv της; «det» = akkusativ το.
Δεν ___ ξέρω. (ham) | τον | του; αυτός | Jeg kjenner ham ikke. | Direkte objekt: τον, foran verbet.
Εγώ μιλάω ελληνικά, ___ μιλάς νορβηγικά. | εσύ | εσένα; σε | Jeg snakker gresk, du snakker norsk. | Subjekt (framhevet): εσύ.
`},

{id:'presens', lvl:'A2', no:'Verb i presens', el:'Ενεστώτας', html:`
<p>Greske verb oppgis i 1. person entall: <b>γράφω</b> = (jeg) skriver. Endelsen viser hvem som gjør noe, derfor sløyfes subjektet ofte.</p>
<table><tr><th></th><th>A: γράφω</th><th>B1: μιλάω</th><th>B2: μπορώ</th></tr>
<tr><td>jeg</td><td>γράφω</td><td>μιλάω (μιλώ)</td><td>μπορώ</td></tr>
<tr><td>du</td><td>γράφεις</td><td>μιλάς</td><td>μπορείς</td></tr>
<tr><td>han/hun/den</td><td>γράφει</td><td>μιλάει (μιλά)</td><td>μπορεί</td></tr>
<tr><td>vi</td><td>γράφουμε</td><td>μιλάμε</td><td>μπορούμε</td></tr>
<tr><td>dere</td><td>γράφετε</td><td>μιλάτε</td><td>μπορείτε</td></tr>
<tr><td>de</td><td>γράφουν(ε)</td><td>μιλάνε (μιλούν)</td><td>μπορούν(ε)</td></tr></table>
<p>Gruppe A har trykk <i>før</i> endelsen. B-verbene har trykk <i>på</i> endelsen.</p>
<h3>Viktige uregelmessige verb</h3>
<table><tr><th></th><th>είμαι (være)</th><th>λέω (si)</th><th>τρώω (spise)</th><th>πάω (gå, dra)</th></tr>
<tr><td>jeg</td><td>είμαι</td><td>λέω</td><td>τρώω</td><td>πάω</td></tr>
<tr><td>du</td><td>είσαι</td><td>λες</td><td>τρως</td><td>πας</td></tr>
<tr><td>han/hun</td><td>είναι</td><td>λέει</td><td>τρώει</td><td>πάει</td></tr>
<tr><td>vi</td><td>είμαστε</td><td>λέμε</td><td>τρώμε</td><td>πάμε</td></tr>
<tr><td>dere</td><td>είστε</td><td>λέτε</td><td>τρώτε</td><td>πάτε</td></tr>
<tr><td>de</td><td>είναι</td><td>λένε</td><td>τρώνε</td><td>πάνε</td></tr></table>
<p>Nektelse: <b>δεν</b> foran verbet: <b>Δεν μιλάω γαλλικά.</b> Spørsmål har samme ordstilling som en vanlig setning; bare tonefallet og <b>;</b> viser at det er et spørsmål: <b>Μιλάς ελληνικά;</b></p>
<p>Presens dekker både «jeg skriver» og «jeg holder på å skrive».</p>`,
ex:`
Μιλάω λίγα ελληνικά. | Jeg snakker litt gresk.
Πού μένεις; | Hvor bor du?
Μπορείτε να με βοηθήσετε; | Kan du hjelpe meg? (høflig)
Τρώμε στις οκτώ. | Vi spiser klokka åtte.
Δεν ξέρω. | Jeg vet ikke.
Τι λες; | Hva sier du?
`, q:`
Εσύ ___ πολύ καλά ελληνικά. (μιλάω) | μιλάς | μιλάει; μιλάμε | Du snakker veldig godt gresk. | εσύ → -ς: μιλάς.
Εμείς ___ στο Όσλο. (μένω) | μένουμε | μένετε; μένουν | Vi bor i Oslo. | εμείς → -ουμε.
Τι ___ εσύ αύριο; (κάνω) | κάνεις | κάνει; κάνουμε | Hva gjør du i morgen? | εσύ → -εις.
Ο Νίκος ___ πολλά βιβλία. (διαβάζω) | διαβάζει | διαβάζεις; διαβάζουν | Nikos leser mange bøker. | han → -ει.
Τα παιδιά ___ στον κήπο. (παίζω) | παίζουν | παίζει; παίζετε | Barna leker i hagen. | de → -ουν.
Εσείς ___ καφέ; (θέλω) | θέλετε | θέλουμε; θέλεις | Vil dere ha kaffe? | εσείς → -ετε.
Εγώ δεν ___ να έρθω σήμερα. (μπορώ) | μπορώ | μπορείς; μπορούν | Jeg kan ikke komme i dag. | εγώ → μπορώ.
Τι ___ εσύ; (λέω) | λες | λέει; λέμε | Hva sier du? | λέω er uregelmessig: λες.
Εμείς ___ στις οκτώ. (τρώω) | τρώμε | τρώτε; τρώνε | Vi spiser klokka åtte. | τρώω: τρώμε.
Πού ___ εσείς; (πάω) | πάτε | πάμε; πάνε | Hvor skal dere? | πάω: πάτε.
Οι φίλοι μου ___ Έλληνες. (είμαι) | είναι | είμαστε; είστε | Vennene mine er grekere. | de → είναι.
Εσύ ___ από τη Νορβηγία; (είμαι) | είσαι | είναι; είμαι | Er du fra Norge? | εσύ → είσαι.
`},

{id:'medio', lvl:'A2', no:'Verb på -ομαι og -άμαι', el:'Ρήματα σε -ομαι', html:`
<p>Mange vanlige verb ender på <b>-ομαι</b> eller <b>-άμαι</b>. Noen er refleksive (som norsk «seg»), noen er passive, og noen har bare denne formen.</p>
<table><tr><th></th><th>έρχομαι (komme)</th><th>κοιμάμαι (sove)</th></tr>
<tr><td>jeg</td><td>έρχομαι</td><td>κοιμάμαι</td></tr>
<tr><td>du</td><td>έρχεσαι</td><td>κοιμάσαι</td></tr>
<tr><td>han/hun</td><td>έρχεται</td><td>κοιμάται</td></tr>
<tr><td>vi</td><td>ερχόμαστε</td><td>κοιμόμαστε</td></tr>
<tr><td>dere</td><td>έρχεστε</td><td>κοιμάστε</td></tr>
<tr><td>de</td><td>έρχονται</td><td>κοιμούνται</td></tr></table>
<ul><li>Refleksive: <b>ντύνομαι</b> = kle på seg, <b>πλένομαι</b> = vaske seg, <b>σηκώνομαι</b> = stå opp.</li>
<li>Passive: <b>Το βιβλίο διαβάζεται εύκολα.</b> = Boka leses lett.</li>
<li>Bare denne formen: <b>έρχομαι, χρειάζομαι, θυμάμαι, φοβάμαι, κάθομαι, σκέφτομαι, εργάζομαι</b>.</li></ul>
<p>Som -άμαι bøyes: <b>θυμάμαι, φοβάμαι, λυπάμαι, κοιμάμαι</b>.</p>
<p><b>λέγομαι</b> betyr «å hete»: <b>Πώς λέγεσαι;</b> = Hva heter du?</p>`,
ex:`
Από πού έρχεσαι; | Hvor kommer du fra?
Δεν θυμάμαι. | Jeg husker ikke.
Χρειάζομαι βοήθεια. | Jeg trenger hjelp.
Φοβάσαι τα σκυλιά; | Er du redd for hunder?
Πώς αισθάνεστε; | Hvordan føler du deg? (høflig)
Τα παιδιά κοιμούνται. | Barna sover.
`, q:`
Από πού ___ εσύ; (έρχομαι) | έρχεσαι | έρχομαι; έρχεται | Hvor kommer du fra? | εσύ → -εσαι.
Εμείς ___ στις έντεκα. (κοιμάμαι) | κοιμόμαστε | κοιμάστε; κοιμούνται | Vi legger oss klokka elleve. | εμείς → κοιμόμαστε.
Εγώ δεν ___ το όνομά του. (θυμάμαι) | θυμάμαι | θυμάται; θυμόμαστε | Jeg husker ikke navnet hans. | εγώ → θυμάμαι.
Η Μαρία ___ τα σκυλιά. (φοβάμαι) | φοβάται | φοβάσαι; φοβούνται | Maria er redd for hunder. | hun → φοβάται.
Τι ___ εσείς; (χρειάζομαι) | χρειάζεστε | χρειαζόμαστε; χρειάζονται | Hva trenger dere? | εσείς → -εστε.
Τα παιδιά ___ μόνα τους. (ντύνομαι) | ντύνονται | ντύνεται; ντυνόμαστε | Barna kler på seg selv. | de → -ονται.
Πού ___ εμείς; (κάθομαι) | καθόμαστε | κάθονται; κάθεστε | Hvor setter vi oss? | εμείς → -όμαστε.
Πώς ___ σήμερα; (αισθάνομαι, du) | αισθάνεσαι | αισθάνομαι; αισθάνεται | Hvordan føler du deg i dag? | εσύ → -εσαι.
Η ταβέρνα ___ «Η θάλασσα». (λέγομαι) | λέγεται | λέγομαι; λέγονται | Tavernaen heter «Havet». | λέγομαι = å hete. Den → λέγεται.
`},

{id:'aorist', lvl:'A2', no:'Fortid (aorist) – regelmessige verb', el:'Αόριστος', html:`
<p><b>Aorist</b> er den vanligste fortidsformen. Den brukes om en <i>avsluttet</i> handling, slik som norsk preteritum: <b>Χθες έγραψα ένα γράμμα.</b> = I går skrev jeg et brev.</p>
<h3>Slik lages den</h3>
<p>Aoriststamme + endelsene <b>-α, -ες, -ε, -αμε, -ατε, -αν</b>. Trykket flyttes til tredje siste stavelse. Blir verbet da for kort, får det en <b>έ-</b> foran (augment), men den forsvinner når trykket flytter seg igjen:</p>
<table><tr><th></th><th>γράφω</th><th>μιλάω</th></tr>
<tr><td>jeg</td><td>έγραψα</td><td>μίλησα</td></tr>
<tr><td>du</td><td>έγραψες</td><td>μίλησες</td></tr>
<tr><td>han/hun</td><td>έγραψε</td><td>μίλησε</td></tr>
<tr><td>vi</td><td>γράψαμε</td><td>μιλήσαμε</td></tr>
<tr><td>dere</td><td>γράψατε</td><td>μιλήσατε</td></tr>
<tr><td>de</td><td>έγραψαν</td><td>μίλησαν</td></tr></table>
<h3>Stammen endres</h3>
<table><tr><th>presens</th><th>aorist</th><th>eksempel</th></tr>
<tr><td>-π-, -β-, -φ-, -ευ-</td><td>-ψ-</td><td>γράφω → έγραψα, δουλεύω → δούλεψα</td></tr>
<tr><td>-κ-, -γ-, -χ-, -χν-</td><td>-ξ-</td><td>ανοίγω → άνοιξα, ψάχνω → έψαξα</td></tr>
<tr><td>-ζ- (de fleste), -ών-</td><td>-σ-</td><td>αγοράζω → αγόρασα, πληρώνω → πλήρωσα</td></tr>
<tr><td>-ζ- (noen)</td><td>-ξ-</td><td>παίζω → έπαιξα, κοιτάζω → κοίταξα</td></tr>
<tr><td>-άω / -ώ</td><td>-ησ-</td><td>μιλάω → μίλησα, τηλεφωνώ → τηλεφώνησα</td></tr>
<tr><td>-άω (noen)</td><td>-ασ- / -εσ-</td><td>ξεχνάω → ξέχασα, γελάω → γέλασα, μπορώ → μπόρεσα</td></tr></table>`,
ex:`
Χθες δούλεψα πολύ. | I går jobbet jeg mye.
Αγόρασα ένα καινούργιο κινητό. | Jeg kjøpte en ny mobil.
Πέρσι ταξιδέψαμε στην Κρήτη. | I fjor reiste vi til Kreta.
Μίλησες με τη Μαρία; | Snakket du med Maria?
Τα παιδιά έπαιξαν όλη μέρα. | Barna lekte hele dagen.
Ξέχασα το όνομά του. | Jeg har glemt navnet hans.
`, q:`
Χθες ___ ένα γράμμα. (γράφω, jeg) | έγραψα | γράφω; θα γράψω | I går skrev jeg et brev. | χθες → aorist. γράφω → έγραψα.
Πέρσι ___ ελληνικά στην Αθήνα. (σπουδάζω, jeg) | σπούδασα | σπουδάζω; θα σπουδάσω | I fjor studerte jeg gresk i Aten. | -ζ- → -σ-: σπούδασα.
Χθες το βράδυ ___ με τη μητέρα μου στο τηλέφωνο. (μιλάω, jeg) | μίλησα | μιλάω; θα μιλήσω | I går kveld snakket jeg med moren min i telefonen. | -άω → -ησα.
Πόσο ___ το φόρεμα που αγόρασες; (κοστίζω) | κόστισε | κόστισα; κοστίζουμε | Hva kostet kjolen du kjøpte? | Kjolen = 3. person: κόστισε.
Εμείς ___ πολύ στο πάρτι χθες. (χορεύω) | χορέψαμε | χόρεψα; χορεύουμε | Vi danset mye på festen i går. | -ευ- → -ψ-. Vi: χορέψαμε (ingen augment).
Τι ώρα ___ σήμερα το πρωί; (ξυπνάω, du) | ξύπνησες | ξυπνάς; ξύπνησε | Når våknet du i morges? | du → ξύπνησες.
Πού ___ χθες τα κλειδιά; (αφήνω, du) | άφησες | αφήνεις; άφησα | Hvor la du nøklene i går? | du → άφησες.
Χθες ___ όλο το σπίτι. (καθαρίζω, vi) | καθαρίσαμε | καθαρίζουμε; καθάρισα | I går vasket vi hele huset. | vi → καθαρίσαμε.
Χθες τα παιδιά ___ στην παραλία όλη μέρα. (παίζω) | έπαιξαν | παίζουν; έπαιξε | I går lekte barna på stranden hele dagen. | παίζω → έπαιξα; de → έπαιξαν.
Ποιος ___ την πόρτα πριν από λίγο; (ανοίγω) | άνοιξε | ανοίγει; άνοιξα | Hvem åpnet døra for litt siden? | -γ- → -ξ-: άνοιξε.
`},

{id:'aorist2', lvl:'A2', no:'Uregelmessig fortid', el:'Ανώμαλοι αόριστοι', html:`
<p>De vanligste verbene har uregelmessig aorist. De må læres utenat, men endelsene er de vanlige (<b>-α, -ες, -ε, -αμε, -ατε, -αν</b>).</p>
<table><tr><th>presens</th><th>aorist</th><th>norsk</th></tr>
<tr><td>πηγαίνω / πάω</td><td>πήγα</td><td>gikk, dro</td></tr>
<tr><td>έρχομαι</td><td>ήρθα</td><td>kom</td></tr>
<tr><td>βλέπω</td><td>είδα</td><td>så</td></tr>
<tr><td>λέω</td><td>είπα</td><td>sa</td></tr>
<tr><td>τρώω</td><td>έφαγα</td><td>spiste</td></tr>
<tr><td>πίνω</td><td>ήπια</td><td>drakk</td></tr>
<tr><td>βρίσκω</td><td>βρήκα</td><td>fant</td></tr>
<tr><td>βγαίνω</td><td>βγήκα</td><td>gikk ut</td></tr>
<tr><td>μπαίνω</td><td>μπήκα</td><td>gikk inn</td></tr>
<tr><td>ανεβαίνω</td><td>ανέβηκα</td><td>gikk opp</td></tr>
<tr><td>κατεβαίνω</td><td>κατέβηκα</td><td>gikk ned</td></tr>
<tr><td>παίρνω</td><td>πήρα</td><td>tok</td></tr>
<tr><td>δίνω</td><td>έδωσα</td><td>ga</td></tr>
<tr><td>μαθαίνω</td><td>έμαθα</td><td>lærte</td></tr>
<tr><td>καταλαβαίνω</td><td>κατάλαβα</td><td>forsto</td></tr>
<tr><td>φεύγω</td><td>έφυγα</td><td>dro</td></tr>
<tr><td>μένω</td><td>έμεινα</td><td>bodde, ble</td></tr>
<tr><td>φέρνω</td><td>έφερα</td><td>tok med</td></tr>
<tr><td>βάζω</td><td>έβαλα</td><td>satte, la</td></tr>
<tr><td>στέλνω</td><td>έστειλα</td><td>sendte</td></tr></table>
<h3>είμαι og έχω</h3>
<p>Disse har bare én fortidsform:</p>
<table><tr><th></th><th>είμαι</th><th>έχω</th></tr>
<tr><td>jeg</td><td>ήμουν</td><td>είχα</td></tr><tr><td>du</td><td>ήσουν</td><td>είχες</td></tr>
<tr><td>han/hun</td><td>ήταν</td><td>είχε</td></tr><tr><td>vi</td><td>ήμασταν</td><td>είχαμε</td></tr>
<tr><td>dere</td><td>ήσασταν</td><td>είχατε</td></tr><tr><td>de</td><td>ήταν</td><td>είχαν</td></tr></table>`,
ex:`
Χθες πήγαμε στη θάλασσα. | I går dro vi til sjøen.
Είδες τη Μαρία; | Så du Maria?
Τι είπες; | Hva sa du?
Φάγαμε σε μια ταβέρνα. | Vi spiste på en taverna.
Πότε ήρθες; | Når kom du?
Πού ήσουν χθες; | Hvor var du i går?
`, q:`
Χθες ___ στη θάλασσα. (πάω, vi) | πήγαμε | πάμε; θα πάμε | I går dro vi til sjøen. | πάω → πήγα; vi → πήγαμε.
Χθες το βράδυ ___ μια ωραία ταινία. (βλέπω, jeg) | είδα | βλέπω; θα δω | I går kveld så jeg en fin film. | βλέπω → είδα.
Τι ___ στο εστιατόριο χθες; (τρώω, du) | έφαγες | τρως; θα φας | Hva spiste du på restauranten i går? | τρώω → έφαγα; du → έφαγες.
Πριν από λίγο ο Γιάννης ___ ότι θα αργήσει. (λέω) | είπε | λέει; θα πει | For litt siden sa Giannis at han ville bli forsinket. | λέω → είπα; han → είπε.
Πότε ___ στην Ελλάδα; Πέρσι; (έρχομαι, du) | ήρθες | έρχεσαι; θα έρθεις | Når kom du til Hellas? I fjor? | έρχομαι → ήρθα; du → ήρθες.
Χθες ___ πολύ κρασί. (πίνω, vi) | ήπιαμε | πίνουμε; θα πιούμε | I går drakk vi mye vin. | πίνω → ήπια; vi → ήπιαμε.
Χθες ___ τα κλειδιά μου στον καναπέ. (βρίσκω, jeg) | βρήκα | βρίσκω; θα βρω | I går fant jeg nøklene mine i sofaen. | βρίσκω → βρήκα.
Πέρσι η Άννα ___ πολλά ελληνικά. (μαθαίνω) | έμαθε | μαθαίνει; θα μάθει | I fjor lærte Anna mye gresk. | μαθαίνω → έμαθα; hun → έμαθε.
Χθες ___ από το σπίτι στις οκτώ. (φεύγω, jeg) | έφυγα | φεύγω; θα φύγω | I går dro jeg hjemmefra klokka åtte. | φεύγω → έφυγα.
Πού ___ χθες το βράδυ; (είμαι, du) | ήσουν | είσαι; θα είσαι | Hvor var du i går kveld? | είμαι → ήμουν; du → ήσουν.
Χθες ___ το λεωφορείο για το κέντρο. (παίρνω, vi) | πήραμε | παίρνουμε; θα πάρουμε | I går tok vi bussen til sentrum. | παίρνω → πήρα; vi → πήραμε.
Πέρσι μου ___ ένα ωραίο δώρο για τα γενέθλιά μου. (δίνω, de) | έδωσαν | δίνουν; θα δώσουν | I fjor ga de meg en fin gave til bursdagen min. | δίνω → έδωσα; de → έδωσαν.
`},

{id:'futurum', lvl:'A2', no:'Framtid med θα', el:'Μέλλοντας', html:`
<p>Framtid lages med <b>θα</b> + verbet. Gresk skiller mellom to typer:</p>
<ul><li><b>θα + aoriststammen</b> (enkel framtid) – én avsluttet handling: <b>Αύριο θα γράψω ένα γράμμα.</b> = I morgen skal jeg skrive et brev.</li>
<li><b>θα + presensstammen</b> (vedvarende framtid) – noe som gjentar seg eller varer: <b>Θα γράφω κάθε μέρα.</b> = Jeg skal skrive hver dag.</li></ul>
<table><tr><th></th><th>γράφω</th><th>μιλάω</th><th>πάω</th></tr>
<tr><td>jeg</td><td>θα γράψω</td><td>θα μιλήσω</td><td>θα πάω</td></tr>
<tr><td>du</td><td>θα γράψεις</td><td>θα μιλήσεις</td><td>θα πας</td></tr>
<tr><td>han/hun</td><td>θα γράψει</td><td>θα μιλήσει</td><td>θα πάει</td></tr>
<tr><td>vi</td><td>θα γράψουμε</td><td>θα μιλήσουμε</td><td>θα πάμε</td></tr>
<tr><td>dere</td><td>θα γράψετε</td><td>θα μιλήσετε</td><td>θα πάτε</td></tr>
<tr><td>de</td><td>θα γράψουν</td><td>θα μιλήσουν</td><td>θα πάνε</td></tr></table>
<p>Uregelmessige verb bruker aoriststammen uten augment: <b>είδα → θα δω, είπα → θα πω, έφαγα → θα φάω, ήπια → θα πιω, ήρθα → θα έρθω, βρήκα → θα βρω, πήρα → θα πάρω, έμαθα → θα μάθω</b>. είμαι og έχω: <b>θα είμαι, θα έχω</b>.</p>
<p>På norsk bruker vi «skal», «kommer til å» eller bare presens: «I morgen reiser jeg.»</p>`,
ex:`
Αύριο θα πάμε στη θάλασσα. | I morgen skal vi til sjøen.
Θα σε πάρω τηλέφωνο. | Jeg ringer deg.
Θα βρέξει το απόγευμα. | Det kommer til å regne i ettermiddag.
Τι θα φας; | Hva skal du spise?
Θα έρθεις στο πάρτι; | Kommer du på festen?
Από αύριο θα τρέχω κάθε πρωί. | Fra i morgen skal jeg løpe hver morgen.
`, q:`
Αύριο ___ στο σινεμά. (πάω, vi) | θα πάμε | πήγαμε; πηγαίναμε | I morgen skal vi på kino. | αύριο → framtid.
Του χρόνου ___ ένα ταξίδι στην Κρήτη. (κάνω, jeg) | θα κάνω | έκανα; έκανε | Neste år skal jeg reise til Kreta. | του χρόνου → framtid.
Αύριο ___ στη γιαγιά μου. (τηλεφωνώ, jeg, én gang) | θα τηλεφωνήσω | θα τηλεφωνώ; τηλεφώνησα | I morgen skal jeg ringe bestemoren min. | Én gang → aoriststammen: θα τηλεφωνήσω.
Από τώρα και πέρα ___ κάθε μέρα. (διαβάζω, jeg) | θα διαβάζω | θα διαβάσω; διάβασα | Fra nå av skal jeg lese hver dag. | κάθε μέρα = gjentatt → presensstammen: θα διαβάζω.
Του χρόνου ___ στη Νορβηγία; (έρχομαι, du) | θα έρθεις | ήρθες; ήρθα | Kommer du til Norge neste år? | έρχομαι → θα έρθω; du → θα έρθεις.
Αύριο ___ στην Αθήνα. (βρέχει) | θα βρέξει | έβρεξε; έβρεχε | I morgen kommer det til å regne i Aten. | αύριο → θα βρέξει.
Τι ___ το επόμενο Σάββατο; (κάνω, dere) | θα κάνετε | κάνατε; κάναμε | Hva skal dere gjøre neste lørdag? | το επόμενο Σάββατο → framtid.
Θα σου ___ αύριο. (γράφω, én gang) | γράψω | έγραψα; γράψαμε | Jeg skriver til deg i morgen. | θα + aoriststamme uten augment: θα γράψω.
Θα ___ στις επτά. (φεύγω, vi) | φύγουμε | φύγαμε; έφυγα | Vi drar klokka sju. | φεύγω → θα φύγω; vi → θα φύγουμε.
Απόψε θα ___ σπίτι. (είμαι, jeg) | είμαι | ήμουν; ήταν | I kveld er jeg hjemme. | θα είμαι.
`},

{id:'na', lvl:'A2', no:'Να-setninger (konjunktiv)', el:'Υποτακτική με να', html:`
<p>Gresk har ingen infinitiv («å gjøre»). I stedet brukes <b>να</b> + verbet bøyd i riktig person:</p>
<p><b>Θέλω να φύγω.</b> = Jeg vil dra (ordrett: «jeg vil at jeg drar»).<br>
<b>Θέλεις να φύγεις;</b> = Vil du dra?</p>
<p>Etter να bruker man de samme formene som etter θα:</p>
<ul><li><b>να + aoriststammen</b> – én gang / et mål: <b>Θέλω να μάθω ελληνικά.</b> = Jeg vil lære gresk.</li>
<li><b>να + presensstammen</b> – vane eller noe som varer: <b>Μου αρέσει να διαβάζω.</b> = Jeg liker å lese.</li></ul>
<p>Vanlige verb som følges av να: <b>θέλω, μπορώ, πρέπει, ξέρω, αρχίζω, σταματάω, ξεχνάω, ελπίζω, μου αρέσει</b>.</p>
<p>Når subjektet er en annen person, blir det norsk «at»-setning: <b>Θέλω να έρθεις.</b> = Jeg vil at du skal komme.</p>
<p>Nektelse: <b>να μην</b>: <b>Προσπάθησε να μην αργήσεις.</b> = Prøv å ikke komme for sent.</p>`,
ex:`
Θέλω να πάω στην Κρήτη. | Jeg vil reise til Kreta.
Μπορείς να με βοηθήσεις; | Kan du hjelpe meg?
Πρέπει να φύγουμε. | Vi må dra.
Μου αρέσει να μαγειρεύω. | Jeg liker å lage mat.
Θέλω να έρθεις μαζί μου. | Jeg vil at du skal bli med meg.
Ξέρεις να κολυμπάς; | Kan du svømme?
`, q:`
Θέλω ___ ελληνικά. (μαθαίνω, jeg) | να μάθω | μάθω; να έμαθα | Jeg vil lære gresk. | θέλω + να + verb: να μάθω.
Μπορείς να με ___; (βοηθάω, du) | βοηθήσεις | βοηθήσω; βοήθησες | Kan du hjelpe meg? | Samme person som μπορείς: να βοηθήσεις.
Πρέπει ___ στις εννιά. (φεύγω, vi) | να φύγουμε | φύγουμε; να φύγαμε | Vi må dra klokka ni. | πρέπει + να: να φύγουμε.
Θέλεις να ___ για καφέ; (πάω, vi) | πάμε | πήγαμε; πήγες | Har du lyst til å ta en kaffe? | να + aoriststamme, ikke fortid: να πάμε.
Μου αρέσει ___ βιβλία. (διαβάζω, vane) | να διαβάζω | να διαβάσω; διάβασα | Jeg liker å lese bøker. | Vane → presensstammen: να διαβάζω.
Ελπίζω να ___ σύντομα. (έρχομαι, du) | έρθεις | ήρθες; ήρθα | Jeg håper du kommer snart. | να + aoriststamme: να έρθεις.
Θέλω να ___ μαζί μου. (έρχομαι, du) | έρθεις | έρθω; ήρθες | Jeg vil at du skal bli med meg. | Annen person → να έρθεις = at du kommer.
Σταμάτησα ___ πριν από δύο χρόνια. (καπνίζω) | να καπνίζω | να καπνίσω; κάπνισα | Jeg sluttet å røyke for to år siden. | σταματάω να + presensstammen.
Μην ξεχάσεις ___ ψωμί! (αγοράζω, du) | να αγοράσεις | να αγοράσω; αγόρασες | Ikke glem å kjøpe brød! | Du skal kjøpe: να αγοράσεις.
`},

{id:'imperativ', lvl:'A2', no:'Imperativ', el:'Προστακτική', html:`
<p>Imperativ (befaling) har en form for <b>du</b> og en for <b>dere/høflig</b>.</p>
<table><tr><th></th><th>du</th><th>dere / høflig</th></tr>
<tr><td>γράφω</td><td>γράψε</td><td>γράψτε</td></tr>
<tr><td>διαβάζω</td><td>διάβασε</td><td>διαβάστε</td></tr>
<tr><td>μιλάω</td><td>μίλησε</td><td>μιλήστε</td></tr>
<tr><td>περιμένω</td><td>περίμενε</td><td>περιμένετε</td></tr></table>
<p>Formene over er laget av aoriststammen (én gang). Fra presensstammen får man en vedvarende imperativ: <b>γράφε</b> = skriv (hele tiden), <b>μίλα</b> = snakk.</p>
<h3>Uregelmessige</h3>
<table><tr><th></th><th>du</th><th>dere / høflig</th></tr>
<tr><td>έρχομαι</td><td>έλα</td><td>ελάτε</td></tr>
<tr><td>λέω</td><td>πες</td><td>πείτε</td></tr>
<tr><td>βλέπω</td><td>δες</td><td>δείτε</td></tr>
<tr><td>τρώω</td><td>φάε</td><td>φάτε</td></tr>
<tr><td>πίνω</td><td>πιες</td><td>πιείτε</td></tr>
<tr><td>παίρνω</td><td>πάρε</td><td>πάρτε</td></tr>
<tr><td>δίνω</td><td>δώσε</td><td>δώστε</td></tr>
<tr><td>φέρνω</td><td>φέρε</td><td>φέρτε</td></tr>
<tr><td>κάθομαι</td><td>κάτσε / κάθισε</td><td>καθίστε</td></tr>
<tr><td>πηγαίνω</td><td>πήγαινε</td><td>πηγαίνετε</td></tr>
<tr><td>βγαίνω / μπαίνω</td><td>βγες / μπες</td><td>βγείτε / μπείτε</td></tr>
<tr><td>αφήνω</td><td>άσε / άφησε</td><td>αφήστε</td></tr></table>
<h3>Nektet imperativ</h3>
<p>Nektet befaling har ingen egen imperativform. Man bruker <b>μη(ν)</b> + verbet: <b>Μην ανησυχείς!</b> = Ikke bekymre deg! <b>Μη φύγεις!</b> = Ikke gå!</p>
<p>Svake pronomen står etter imperativ: <b>Πες μου.</b> = Si det til meg. <b>Δώσε μου το.</b> = Gi meg det.</p>`,
ex:`
Έλα εδώ! | Kom hit!
Πες μου την αλήθεια. | Si meg sannheten.
Περιμένετε λίγο, παρακαλώ. | Vent litt. (høflig)
Φάε! Είναι πολύ νόστιμο. | Spis! Det er veldig godt.
Μην ανησυχείς! | Ikke bekymre deg!
Καθίστε, παρακαλώ. | Vær så god og sitt ned. (høflig)
`, q:`
___ μου το αλάτι, σε παρακαλώ. (δίνω, du) | Δώσε | Δώστε; Δίνω | Gi meg saltet, er du snill. | σε παρακαλώ viser at det er «du»: δώσε.
___ μέσα, παιδιά! (έρχομαι) | Ελάτε | Έλα; Έρχεστε | Kom inn, barn! | Flere personer → ελάτε.
___ μου την αλήθεια! (λέω, du) | Πες | Πείτε; Λες | Si meg sannheten! | λέω → πες (du).
Κύριε Παπαδόπουλε, ___, παρακαλώ. (κάθομαι) | καθίστε | κάτσε; κάθεστε | Herr Papadopoulos, vær så god og sitt ned. | Høflig → καθίστε.
Μην ___! (ανησυχώ, du) | ανησυχείς | ανησύχα; ανησυχώ | Ikke bekymre deg! | Etter μην brukes ikke imperativ, men den vanlige verbformen.
Μην ___ την πόρτα! (ανοίγω, du) | ανοίξεις | άνοιξε; ανοίγω | Ikke åpne døra! | Etter μην: να-form (ανοίξεις), ikke imperativ.
___ το λεωφορείο, είναι πιο γρήγορο. (παίρνω, du) | Πάρε | Πάρτε; Παίρνω | Ta bussen, det går fortere. | παίρνω → πάρε (du).
Παιδιά, ___! Το φαγητό είναι έτοιμο. (τρώω) | φάτε | φάε; τρως | Spis, barn! Maten er klar. | Flere personer → φάτε.
___ ευθεία και στρίψτε δεξιά. (πηγαίνω, høflig) | Πηγαίνετε | Πήγαινε; Πάμε | Gå rett fram og ta til høyre. | Høflig, som στρίψτε → πηγαίνετε.
`},

{id:'aresei', lvl:'A2', no:'«Μου αρέσει» – å like og å savne', el:'Μου αρέσει', html:`
<p>«Jeg liker kaffe» heter <b>Μου αρέσει ο καφές</b>, ordrett «kaffen behager meg». Det man liker, er subjektet. Personen som liker, står i genitiv (μου, σου, του …).</p>
<table><tr><td>Μου αρέσει η μουσική.</td><td>Jeg liker musikk.</td></tr>
<tr><td>Μου αρέσουν τα ζώα.</td><td>Jeg liker dyr. (flertall → αρέσουν)</td></tr>
<tr><td>Σου αρέσει να χορεύεις;</td><td>Liker du å danse?</td></tr>
<tr><td>Στη Μαρία αρέσει το κρασί.</td><td>Maria liker vin. (σε + navn)</td></tr>
<tr><td>Δεν μου αρέσει.</td><td>Jeg liker det ikke.</td></tr></table>
<p>Fortid: <b>μου άρεσε</b> (entall), <b>μου άρεσαν</b> (flertall).</p>
<h3>Μου λείπεις – jeg savner deg</h3>
<p><b>λείπω</b> = å mangle, å være borte. Det fungerer på samme måte: <b>Μου λείπεις.</b> = Jeg savner deg (ordrett: «du mangler meg»). <b>Μου λείπει η Ελλάδα.</b> = Jeg savner Hellas.</p>
<p>Også <b>πονάει</b>: <b>Πονάει το κεφάλι μου.</b> = Jeg har vondt i hodet (ordrett: «hodet mitt gjør vondt»).</p>`,
ex:`
Μου αρέσει πολύ η Ελλάδα. | Jeg liker Hellas veldig godt.
Σου αρέσουν τα γλυκά; | Liker du søtsaker?
Δεν μας αρέσει το κρύο. | Vi liker ikke kulde.
Πώς σου φάνηκε η ταινία; – Μου άρεσε πολύ. | Hva syntes du om filmen? – Jeg likte den veldig godt.
Μου λείπεις πολύ. | Jeg savner deg veldig.
Μου λείπουν οι φίλοι μου. | Jeg savner vennene mine.
`, q:`
Μου ___ πολύ η μουσική. | αρέσει | αρέσουν; αρέσω | Jeg liker musikk veldig godt. | η μουσική er entall → αρέσει.
Σου ___ τα γλυκά; | αρέσουν | αρέσει; αρέσεις | Liker du søtsaker? | τα γλυκά er flertall → αρέσουν.
Στη Μαρία δεν ___ ο καφές. | αρέσει | αρέσουν; αρέσω | Maria liker ikke kaffe. | ο καφές er entall → αρέσει.
___ αρέσει να ταξιδεύουμε. (oss) | Μας | Εμείς; Σας | Vi liker å reise. | Personen står i genitiv: μας.
Χθες είδα την ταινία και μου ___ πολύ. | άρεσε | αρέσει; άρεσαν | I går så jeg filmen, og jeg likte den veldig godt. | Fortid, entall → άρεσε.
Μου ___ πολύ! (du – jeg savner deg) | λείπεις | λείπει; λείπω | Jeg savner deg så mye! | «Du mangler meg» → λείπεις.
Στον Νίκο ___ οι ταινίες δράσης. | αρέσουν | αρέσει; αρέσω | Nikos liker actionfilmer. | οι ταινίες er flertall → αρέσουν.
Μου ___ η Ελλάδα. (savne) | λείπει | λείπεις; λείπουν | Jeg savner Hellas. | η Ελλάδα er entall → λείπει.
___ αρέσει το σπίτι σου. (meg) | Μου | Με; Εγώ | Jeg liker huset ditt. | Genitiv: μου.
`},

{id:'imperfektum', lvl:'B1', no:'Imperfektum – vedvarende fortid', el:'Παρατατικός', html:`
<p><b>Imperfektum</b> brukes om noe som <i>pleide</i> å skje, eller som <i>holdt på</i> da noe annet skjedde. Aorist er en enkelt, avsluttet handling.</p>
<ul><li>Vane: <b>Όταν ήμουν παιδί, έπαιζα στον δρόμο.</b> = Da jeg var barn, lekte jeg (pleide jeg å leke) i gata.</li>
<li>Bakgrunn: <b>Διάβαζα όταν χτύπησε το τηλέφωνο.</b> = Jeg holdt på å lese da telefonen ringte.</li></ul>
<table><tr><th></th><th>γράφω</th><th>μιλάω</th></tr>
<tr><td>jeg</td><td>έγραφα</td><td>μιλούσα</td></tr>
<tr><td>du</td><td>έγραφες</td><td>μιλούσες</td></tr>
<tr><td>han/hun</td><td>έγραφε</td><td>μιλούσε</td></tr>
<tr><td>vi</td><td>γράφαμε</td><td>μιλούσαμε</td></tr>
<tr><td>dere</td><td>γράφατε</td><td>μιλούσατε</td></tr>
<tr><td>de</td><td>έγραφαν</td><td>μιλούσαν</td></tr></table>
<p>Gruppe A bruker <b>presensstammen</b> med aoristendelser (og augment ved behov). B-verb får <b>-ούσα</b>.</p>
<p>Vanlige uregelmessige: <b>πάω → πήγαινα, λέω → έλεγα, τρώω → έτρωγα, ακούω → άκουγα, ξέρω → ήξερα, θέλω → ήθελα</b>. For <b>κάνω</b> er imperfektum og aorist like: <b>έκανα</b>.</p>
<p>På norsk blir det ofte «pleide å» eller «holdt på å».</p>`,
ex:`
Όταν ήμουν μικρή, έμενα στο Μπέργκεν. | Da jeg var liten, bodde jeg i Bergen.
Κάθε καλοκαίρι πηγαίναμε στο χωριό. | Hver sommer dro vi til landsbyen.
Έβλεπα τηλεόραση όταν ήρθες. | Jeg så på TV da du kom.
Ενώ μαγείρευε, άκουγε μουσική. | Mens hun lagde mat, hørte hun på musikk.
Δεν ήξερα ότι μιλάς ελληνικά. | Jeg visste ikke at du snakker gresk.
Τι έκανες όταν σε πήρα τηλέφωνο; | Hva holdt du på med da jeg ringte deg?
`, q:`
Όταν ήμουν παιδί, ___ κάθε καλοκαίρι στο χωριό. (πηγαίνω, vi) | πηγαίναμε | πήγαμε; πάμε | Da jeg var barn, dro vi til landsbyen hver sommer. | Vane i fortiden → imperfektum.
Πριν ___ πολύ, αλλά τώρα δεν καπνίζω. (καπνίζω, jeg) | κάπνιζα | κάπνισα; καπνίζω | Før røykte jeg mye, men nå røyker jeg ikke. | Vane som varte → imperfektum: κάπνιζα.
___ τηλεόραση όταν χτύπησε το τηλέφωνο. (βλέπω, jeg) | Έβλεπα | Είδα; Βλέπω | Jeg så på TV da telefonen ringte. | Bakgrunnshandling → imperfektum.
Όταν ήμασταν μικροί, η γιαγιά μας ___ πάντα παραμύθια. (λέω) | έλεγε | είπε; λέει | Da vi var små, fortalte bestemor alltid eventyr. | Vane i fortiden → έλεγε.
Ενώ ___, άρχισε να βρέχει. (περπατάω, vi) | περπατούσαμε | περπατήσαμε; περπατάμε | Mens vi gikk, begynte det å regne. | ενώ + bakgrunn → imperfektum.
Παλιά ___ στην Αθήνα. (μένω, de) | έμεναν | έμειναν; μένουν | Før bodde de i Aten. | Varig tilstand i fortiden → imperfektum.
Τότε, κάθε πρωί ___ καφέ με τη μητέρα μου. (πίνω, jeg) | έπινα | ήπια; πίνω | På den tiden drakk jeg kaffe med moren min hver morgen. | Vane → imperfektum: έπινα.
Τι ___ όταν σε πήρα τηλέφωνο; (κάνω, du) | έκανες | κάνεις; έκανα | Hva holdt du på med da jeg ringte deg? | Du → έκανες.
Δεν ___ ότι είσαι εδώ! (ξέρω, jeg) | ήξερα | ξέρεις; ήξερες | Jeg visste ikke at du var her! | ξέρω har bare imperfektum i fortid: ήξερα.
`},

{id:'komparativ', lvl:'B1', no:'Komparativ og superlativ', el:'Παραθετικά', html:`
<h3>Komparativ (større, finere)</h3>
<p>To måter, begge er riktige:</p>
<ul><li><b>πιο</b> + adjektiv: <b>πιο μεγάλος</b> = større</li>
<li>endelsen <b>-ότερος, -η, -ο</b>: <b>μεγαλύτερος</b>, <b>ψηλότερος</b>, <b>ωραιότερος</b></li></ul>
<p>Men aldri begge samtidig: <s>πιο καλύτερος</s> er feil.</p>
<p>«Enn» = <b>από</b> + akkusativ: <b>Ο Νίκος είναι πιο ψηλός από τον Γιώργο.</b> Foran et helt ledd brukes <b>από ό,τι</b>: <b>Είναι πιο ζεστά εδώ από ό,τι στη Νορβηγία.</b></p>
<h3>Uregelmessige</h3>
<table><tr><td>καλός</td><td>καλύτερος</td><td>bedre</td></tr>
<tr><td>κακός</td><td>χειρότερος</td><td>verre</td></tr>
<tr><td>πολύς</td><td>περισσότερος</td><td>mer, flere</td></tr>
<tr><td>λίγος</td><td>λιγότερος</td><td>mindre, færre</td></tr>
<tr><td>μεγάλος</td><td>μεγαλύτερος</td><td>større, eldre</td></tr></table>
<h3>Superlativ (størst, finest)</h3>
<p>Bestemt artikkel + komparativ: <b>ο πιο μεγάλος</b> = <b>ο μεγαλύτερος</b> = den største.</p>
<h3>Adverb</h3>
<p><b>καλά → καλύτερα</b> (bedre), <b>πολύ → περισσότερο</b> (mer), <b>λίγο → λιγότερο</b> (mindre).</p>`,
ex:`
Η Αθήνα είναι μεγαλύτερη από τη Θεσσαλονίκη. | Aten er større enn Thessaloniki.
Ο Νίκος είναι πιο ψηλός από τον αδερφό του. | Nikos er høyere enn broren sin.
Αυτό το κρασί είναι καλύτερο. | Denne vinen er bedre.
Ο Όλυμπος είναι το πιο ψηλό βουνό της Ελλάδας. | Olympos er det høyeste fjellet i Hellas.
Σήμερα νιώθω καλύτερα. | I dag føler jeg meg bedre.
Θέλω περισσότερο χρόνο. | Jeg vil ha mer tid.
`, q:`
Η Αθήνα είναι ___ από τη Θεσσαλονίκη. (μεγάλος) | μεγαλύτερη | μεγαλύτερος; πιο μεγάλος | Aten er større enn Thessaloniki. | η Αθήνα er hunkjønn → μεγαλύτερη.
Ο Νίκος είναι πιο ψηλός ___ τον Γιώργο. | από | με; σε | Nikos er høyere enn Giorgos. | «enn» = από.
Αυτό το κρασί είναι ___ από εκείνο. (καλός) | καλύτερο | πιο καλύτερο; καλότερο | Denne vinen er bedre enn den andre. | καλός → καλύτερος. Aldri «πιο καλύτερο».
Σήμερα νιώθω ___ από χθες. (καλά) | καλύτερα | καλύτερος; πιο καλός | I dag føler jeg meg bedre enn i går. | Adverb: καλά → καλύτερα.
Ποιο είναι το ___ βουνό της Ελλάδας; (ψηλός) | πιο ψηλό | πιο ψηλός; ψηλότερος | Hva er det høyeste fjellet i Hellas? | το βουνό er intetkjønn → το πιο ψηλό.
Η Νορβηγία έχει ___ κατοίκους από την Ελλάδα. (λίγος) | λιγότερους | λιγότεροι; πιο λίγοι | Norge har færre innbyggere enn Hellas. | Objekt, hankjønn flertall akkusativ → λιγότερους.
Ο χειμώνας στη Νορβηγία είναι ___ από ό,τι στην Ελλάδα. (κρύος) | πιο κρύος | πιο κρύα; πιο κρύο | Vinteren i Norge er kaldere enn i Hellas. | ο χειμώνας er hankjønn → πιο κρύος.
Αυτή είναι η ___ μέρα της ζωής μου! (καλός) | καλύτερη | πιο καλύτερη; καλύτερος | Dette er den beste dagen i livet mitt! | η μέρα er hunkjønn → η καλύτερη.
Θέλω ___ ψωμί, παρακαλώ. (πολύς) | περισσότερο | πιο πολύς; πιο πολλή | Jeg vil gjerne ha mer brød. | το ψωμί er intetkjønn → περισσότερο.
`},

{id:'preposisjoner', lvl:'B1', no:'Preposisjoner', el:'Προθέσεις', html:`
<p>Nesten alle preposisjoner tar <b>akkusativ</b>.</p>
<h3>σε + artikkel</h3>
<p><b>σε</b> (i, på, til) smelter sammen med bestemt artikkel:</p>
<table><tr><td>σε + τον</td><td>στον</td><td>σε + τους</td><td>στους</td></tr>
<tr><td>σε + τη(ν)</td><td>στη(ν)</td><td>σε + τις</td><td>στις</td></tr>
<tr><td>σε + το</td><td>στο</td><td>σε + τα</td><td>στα</td></tr></table>
<p><b>Μένω στην Αθήνα</b> (bor i), <b>Πάω στο σχολείο</b> (går til), <b>στο τραπέζι</b> (på bordet), <b>στις οκτώ</b> (klokka åtte).</p>
<h3>De vanligste</h3>
<table><tr><td>από</td><td>fra, av, siden; «enn»</td><td>Είμαι από τη Νορβηγία.</td></tr>
<tr><td>με</td><td>med</td><td>με τον φίλο μου, με το λεωφορείο</td></tr>
<tr><td>για</td><td>for, om, (reise) til</td><td>ένα δώρο για σένα, φεύγω για την Κρήτη</td></tr>
<tr><td>χωρίς</td><td>uten</td><td>καφές χωρίς ζάχαρη</td></tr>
<tr><td>μέχρι</td><td>til, inntil</td><td>μέχρι τις πέντε</td></tr>
<tr><td>προς</td><td>mot</td><td>προς το κέντρο</td></tr></table>
<h3>Sammensatte (stedsangivelser)</h3>
<table><tr><td>πάνω σε / πάνω από</td><td>på / over</td></tr>
<tr><td>κάτω από</td><td>under</td></tr>
<tr><td>δίπλα σε</td><td>ved siden av</td></tr>
<tr><td>μέσα σε</td><td>inni</td></tr>
<tr><td>έξω από</td><td>utenfor</td></tr>
<tr><td>μπροστά σε / μπροστά από</td><td>foran</td></tr>
<tr><td>πίσω από</td><td>bak</td></tr>
<tr><td>κοντά σε</td><td>nær</td></tr>
<tr><td>μακριά από</td><td>langt fra</td></tr>
<tr><td>απέναντι από</td><td>rett overfor</td></tr></table>`,
ex:`
Μένω στο Όσλο. | Jeg bor i Oslo.
Πάμε στη δουλειά με το μετρό. | Vi tar T-banen til jobben.
Ο σταθμός είναι κοντά στο ξενοδοχείο. | Stasjonen ligger nær hotellet.
Η γάτα είναι κάτω από το τραπέζι. | Katten er under bordet.
Το μουσείο είναι ανοιχτό μέχρι τις πέντε. | Museet er åpent til klokka fem.
Αυτό το δώρο είναι για σένα. | Denne gaven er til deg.
`, q:`
Μένω ___ Αθήνα. | στην | στο; στον | Jeg bor i Aten. | η Αθήνα er hunkjønn → σε + την = στην.
Πάω ___ σχολείο. | στο | στη; στον | Jeg går på skolen. | το σχολείο → σε + το = στο.
Είμαι ___ τη Νορβηγία. | από | σε; με | Jeg er fra Norge. | «fra» = από.
Πάμε στη δουλειά ___ το λεωφορείο. | με | από; σε | Vi tar bussen til jobben. | «med» (transportmiddel) = με.
Αυτό το δώρο είναι ___ σένα. | για | σε; στο | Denne gaven er til deg. | «til (for)» = για.
Θέλω έναν καφέ ___ ζάχαρη. | χωρίς | από; σε | Jeg vil ha en kaffe uten sukker. | «uten» = χωρίς.
Η τράπεζα είναι απέναντι ___ το ξενοδοχείο. | από | σε; με | Banken ligger rett overfor hotellet. | απέναντι από = rett overfor.
Το κλειδί είναι πάνω ___ τραπέζι. | στο | στον; με | Nøkkelen ligger på bordet. | πάνω σε + το τραπέζι → πάνω στο.
Η γάτα κοιμάται κάτω ___ το κρεβάτι. | από | σε; με | Katten sover under senga. | κάτω από = under.
Το μουσείο είναι ανοιχτό ___ τις πέντε. | μέχρι | με; για | Museet er åpent til klokka fem. | «til (tid)» = μέχρι.
Θα έρθω ___ οκτώ. | στις | στους; στα | Jeg kommer klokka åtte. | Klokkeslett er hunkjønn (η ώρα) → στις.
Αύριο φεύγουμε ___ Κρήτη. | για την | στον; με τον | I morgen reiser vi til Kreta. | φεύγω για = reise til.
`},

{id:'perfektum', lvl:'B1', no:'Perfektum og pluskvamperfektum', el:'Παρακείμενος και υπερσυντέλικος', html:`
<p><b>Perfektum</b> = <b>έχω</b> + en fast form som ender på <b>-ει</b> (laget av aoriststammen): <b>έχω γράψει</b> = jeg har skrevet.</p>
<p><b>Pluskvamperfektum</b> = <b>είχα</b> + samme form: <b>είχα γράψει</b> = jeg hadde skrevet.</p>
<table><tr><th>presens</th><th>perfektum</th></tr>
<tr><td>γράφω</td><td>έχω γράψει</td></tr>
<tr><td>μιλάω</td><td>έχω μιλήσει</td></tr>
<tr><td>τρώω</td><td>έχω φάει</td></tr>
<tr><td>πίνω</td><td>έχω πιει</td></tr>
<tr><td>βλέπω</td><td>έχω δει</td></tr>
<tr><td>λέω</td><td>έχω πει</td></tr>
<tr><td>πάω</td><td>έχω πάει</td></tr>
<tr><td>έρχομαι</td><td>έχω έρθει</td></tr>
<tr><td>βρίσκω</td><td>έχω βρει</td></tr>
<tr><td>μαθαίνω</td><td>έχω μάθει</td></tr></table>
<h3>Viktig forskjell fra norsk</h3>
<p>Gresk bruker <b>aorist</b> mye oftere enn norsk bruker perfektum. «Har du spist?» heter som regel <b>Έφαγες;</b>, og «Jeg har glemt det» heter <b>Το ξέχασα.</b></p>
<p>Perfektum brukes særlig om <i>erfaring</i> (noen gang / aldri) og om noe som <i>ennå ikke</i> har skjedd: <b>Έχεις πάει ποτέ στην Κρήτη;</b> = Har du noen gang vært på Kreta? <b>Δεν έχω τελειώσει ακόμα.</b> = Jeg er ikke ferdig ennå.</p>`,
ex:`
Έχεις πάει ποτέ στη Νορβηγία; | Har du noen gang vært i Norge?
Δεν έχω δει αυτή την ταινία. | Jeg har ikke sett denne filmen.
Έχουμε φάει ήδη. | Vi har allerede spist.
Όταν έφτασα, είχαν φύγει. | Da jeg kom fram, hadde de dratt.
Έφαγες; – Ναι, έφαγα. | Har du spist? – Ja, det har jeg.
`, q:`
Έχεις ___ μουσακά; (τρώω) | φάει | φάω; έφαγες | Har du spist moussaka? | έχω + φάει.
Δεν έχω ___ αυτή την ταινία. (βλέπω) | δει | δω; είδα | Jeg har ikke sett denne filmen. | έχω + δει.
Έχετε ___ ποτέ στη Νορβηγία; (έρχομαι) | έρθει | έρθετε; ήρθατε | Har dere noen gang vært i Norge? | έχω + έρθει.
Ο Νίκος έχει ___ πολλά βιβλία. (διαβάζω) | διαβάσει | διάβασε; διαβάζει | Nikos har lest mange bøker. | έχω + aoriststamme + -ει: διαβάσει.
Όταν φτάσαμε, η ταινία είχε ήδη ___. (αρχίζω) | αρχίσει | άρχισε; αρχίζει | Da vi kom fram, hadde filmen allerede begynt. | είχε + αρχίσει.
Είχα ___ τα κλειδιά μου στο σπίτι. (ξεχνάω) | ξεχάσει | ξέχασα; ξεχνάω | Jeg hadde glemt nøklene mine hjemme. | είχα + ξεχάσει.
Έχουμε ___ τρεις φορές στην Ελλάδα. (πάω) | πάει | πάμε; πήγαμε | Vi har vært i Hellas tre ganger. | έχω + πάει.
Δεν έχω ___ ακόμα. (τελειώνω) | τελειώσει | τελείωσα; τελειώνω | Jeg er ikke ferdig ennå. | έχω + τελειώσει.
Έχεις ___ με τη Μαρία; (μιλάω) | μιλήσει | μίλησες; μιλάς | Har du snakket med Maria? | έχω + μιλήσει.
`},

{id:'mediopassiv', lvl:'B1', no:'Fortid og framtid av -ομαι-verb', el:'Αόριστος σε -ηκα', html:`
<p>Verb på -ομαι/-άμαι får aorist på <b>-ηκα</b>, oftest <b>-θηκα</b> eller <b>-στηκα</b>:</p>
<table><tr><th>presens</th><th>aorist</th><th>θα / να</th></tr>
<tr><td>σηκώνομαι</td><td>σηκώθηκα</td><td>θα σηκωθώ</td></tr>
<tr><td>κοιμάμαι</td><td>κοιμήθηκα</td><td>θα κοιμηθώ</td></tr>
<tr><td>θυμάμαι</td><td>θυμήθηκα</td><td>θα θυμηθώ</td></tr>
<tr><td>φοβάμαι</td><td>φοβήθηκα</td><td>θα φοβηθώ</td></tr>
<tr><td>χρειάζομαι</td><td>χρειάστηκα</td><td>θα χρειαστώ</td></tr>
<tr><td>κουράζομαι</td><td>κουράστηκα</td><td>θα κουραστώ</td></tr>
<tr><td>σκέφτομαι</td><td>σκέφτηκα</td><td>θα σκεφτώ</td></tr>
<tr><td>γεννιέμαι</td><td>γεννήθηκα</td><td>θα γεννηθώ</td></tr></table>
<p>Uregelmessige: <b>έρχομαι → ήρθα, γίνομαι → έγινα, κάθομαι → κάθισα, χαίρομαι → χάρηκα</b>.</p>
<table><tr><th></th><th>aorist</th><th>θα / να</th></tr>
<tr><td>jeg</td><td>σηκώθηκα</td><td>θα σηκωθώ</td></tr>
<tr><td>du</td><td>σηκώθηκες</td><td>θα σηκωθείς</td></tr>
<tr><td>han/hun</td><td>σηκώθηκε</td><td>θα σηκωθεί</td></tr>
<tr><td>vi</td><td>σηκωθήκαμε</td><td>θα σηκωθούμε</td></tr>
<tr><td>dere</td><td>σηκωθήκατε</td><td>θα σηκωθείτε</td></tr>
<tr><td>de</td><td>σηκώθηκαν</td><td>θα σηκωθούν</td></tr></table>
<p>NB: <b>Γεννήθηκα το 1990</b> = Jeg er født i 1990 (gresk bruker fortid).</p>`,
ex:`
Σηκώθηκα στις επτά. | Jeg sto opp klokka sju.
Κοιμήθηκες καλά; | Sov du godt?
Δεν θυμήθηκα να του τηλεφωνήσω. | Jeg husket ikke å ringe ham.
Χάρηκα πολύ! | Det var hyggelig å treffe deg!
Τι έγινε; | Hva skjedde?
Αύριο θα σηκωθούμε νωρίς. | I morgen skal vi stå opp tidlig.
`, q:`
Χθες ___ στις έξι. (σηκώνομαι, jeg) | σηκώθηκα | σηκώνομαι; θα σηκωθώ | I går sto jeg opp klokka seks. | χθες → aorist: σηκώθηκα.
Πώς ___ χθες το βράδυ; (κοιμάμαι, du) | κοιμήθηκες | κοιμάσαι; θα κοιμηθείς | Hvordan sov du i natt? | Fortid, du → κοιμήθηκες.
Αύριο θα ___ νωρίς. (σηκώνομαι, vi) | σηκωθούμε | σηκωθήκαμε; σηκώθηκα | I morgen skal vi stå opp tidlig. | θα + σηκωθούμε.
Δεν ___ το όνομά του εκείνη τη στιγμή. (θυμάμαι, jeg) | θυμήθηκα | θυμάμαι; θα θυμηθώ | Jeg kom ikke på navnet hans i det øyeblikket. | Fortid → θυμήθηκα.
Χθες η Μαρία ___ πολύ στο σινεμά. (φοβάμαι) | φοβήθηκε | φοβάται; φοβήθηκα | I går ble Maria veldig redd på kino. | Fortid, hun → φοβήθηκε.
Τι ___; Γιατί φωνάζεις; (γίνομαι) | έγινε | έγινα; θα γίνω | Hva skjedde? Hvorfor roper du? | γίνομαι → έγινε (det skjedde).
___ πολύ που σε είδα! (χαίρομαι, jeg) | Χάρηκα | Χάρηκες; Θα χαρώ | Så hyggelig å se deg! | χαίρομαι → χάρηκα.
Χθες ___ στον καναπέ και είδα τηλεόραση. (κάθομαι, jeg) | κάθισα | κάθομαι; θα καθίσω | I går satt jeg i sofaen og så på TV. | κάθομαι → κάθισα.
Πότε ___; (γεννιέμαι, du) | γεννήθηκες | γεννιέσαι; γεννήθηκα | Når er du født? | Gresk bruker fortid: γεννήθηκες.
Χθες ___ πολύ στη δουλειά. (κουράζομαι, jeg) | κουράστηκα | κουράζομαι; κουράστηκε | I går ble jeg veldig sliten på jobben. | Fortid, jeg → κουράστηκα.
Άσε με να το ___ λίγο. (σκέφτομαι, jeg) | σκεφτώ | σκέφτηκα; σκέφτομαι | La meg tenke litt på det. | να + σκεφτώ.
`},

{id:'relativ', lvl:'B1', no:'Spørreord og relativsetninger', el:'Ερωτηματικά και αναφορικά', html:`
<h3>Spørreord</h3>
<table><tr><td>ποιος, ποια, ποιο</td><td>hvem, hvilken (bøyes)</td></tr>
<tr><td>τι</td><td>hva, hvilken</td></tr>
<tr><td>πού</td><td>hvor</td></tr><tr><td>πότε</td><td>når</td></tr>
<tr><td>πώς</td><td>hvordan</td></tr><tr><td>γιατί</td><td>hvorfor</td></tr>
<tr><td>πόσος, πόση, πόσο</td><td>hvor mye/mange (bøyes)</td></tr></table>
<p>Spørreordene beholder aksenten også i indirekte spørsmål: <b>Δεν ξέρω πού είναι.</b> = Jeg vet ikke hvor det er.</p>
<h3>Relativ: που = som</h3>
<p><b>που</b> (uten aksent!) er det vanlige ordet for «som»/«der»: <b>Ο φίλος που μένει στην Αθήνα.</b> = Vennen som bor i Aten. Det bøyes aldri.</p>
<p>I formell stil brukes <b>ο οποίος, η οποία, το οποίο</b>, som bøyes etter ordet det viser til: <b>Η φίλη μου, η οποία μένει στην Αθήνα, …</b> Etter preposisjon: <b>το σπίτι στο οποίο μένω</b> = huset som jeg bor i.</p>
<h3>ότι = at</h3>
<p><b>ότι</b> (eller <b>πως</b> uten aksent) innleder «at»-setninger: <b>Νομίζω ότι έχεις δίκιο.</b> = Jeg tror at du har rett.</p>`,
ex:`
Ο άντρας που μιλάει είναι ο πατέρας μου. | Mannen som snakker, er faren min.
Το βιβλίο που διαβάζω είναι πολύ ωραίο. | Boka jeg leser, er veldig fin.
Ρώτησα πού είναι η στάση. | Jeg spurte hvor holdeplassen er.
Δεν ξέρω γιατί δεν ήρθε. | Jeg vet ikke hvorfor han ikke kom.
Μου είπε ότι θα αργήσει. | Hun sa til meg at hun ville bli forsinket.
Η πόλη στην οποία γεννήθηκα είναι μικρή. | Byen jeg er født i, er liten.
`, q:`
Ο φίλος ___ μένει στην Αθήνα λέγεται Νίκος. | που | πού; ποιος | Vennen som bor i Aten, heter Nikos. | «som» = που (uten aksent).
___ είναι η τουαλέτα; | Πού | Που; Ποιος | Hvor er toalettet? | «hvor» = πού (med aksent).
___ ώρα είναι; | Τι | Πού; Ποιος | Hva er klokka? | Τι ώρα = hva er klokka.
Το βιβλίο ___ μου έδωσες είναι πολύ ωραίο. | που | πού; πότε | Boka du ga meg, er veldig fin. | Relativ «som» = που.
___ δεν ήρθες χθες; | Γιατί | Ποιος; Πόσο | Hvorfor kom du ikke i går? | «hvorfor» = γιατί.
___ είναι αυτή η κοπέλα; | Ποια | Ποιος; Ποιο | Hvem er den jenta? | κοπέλα er hunkjønn → ποια.
Δεν ξέρω ___ θα έρθει ο Νίκος. | πότε | ποιος; ποια | Jeg vet ikke når Nikos kommer. | «når» = πότε.
Νομίζω ___ έχεις δίκιο. | ότι | που; τι | Jeg tror du har rett. | «at» = ότι.
Η γυναίκα, ___ μιλάει με τον Νίκο, είναι η αδερφή μου. | η οποία | ο οποίος; το οποίο | Kvinnen som snakker med Nikos, er søsteren min. | γυναίκα er hunkjønn → η οποία.
Το σπίτι στο ___ μένω είναι παλιό. | οποίο | οποία; οποίος | Huset jeg bor i, er gammelt. | σπίτι er intetkjønn → στο οποίο.
Ρώτησα ___ είναι η στάση. | πού | που; ποιος | Jeg spurte hvor holdeplassen er. | Indirekte spørsmål beholder aksenten: πού.
`},

{id:'betingelse', lvl:'B1', no:'Hvis-setninger (αν)', el:'Υποθετικοί λόγοι', html:`
<h3>1. Mulig betingelse</h3>
<p><b>Αν</b> + samme verbform som etter να (eller presens), <b>θα</b> + framtid:</p>
<p><b>Αν βρέξει, θα μείνουμε σπίτι.</b> = Hvis det regner, blir vi hjemme.<br>
<b>Αν έχεις χρόνο, έλα.</b> = Hvis du har tid, så kom.</p>
<p>NB: aldri <s>αν θα</s> i hvis-leddet.</p>
<h3>2. Uvirkelig (nå)</h3>
<p><b>Αν</b> + imperfektum, <b>θα</b> + imperfektum:</p>
<p><b>Αν είχα λεφτά, θα αγόραζα ένα σπίτι.</b> = Hvis jeg hadde penger, ville jeg kjøpt et hus.</p>
<h3>3. Uvirkelig (fortid)</h3>
<p><b>Αν</b> + pluskvamperfektum, <b>θα</b> + pluskvamperfektum:</p>
<p><b>Αν το είχα ξέρει, θα είχα έρθει.</b> = Hvis jeg hadde visst det, ville jeg ha kommet.</p>
<h3>Høflig ønske</h3>
<p><b>θα ήθελα</b> = jeg vil gjerne / jeg skulle gjerne hatt: <b>Θα ήθελα έναν καφέ.</b><br>
<b>θα μπορούσες</b> = kunne du: <b>Θα μπορούσες να με βοηθήσεις;</b></p>`,
ex:`
Αν θέλεις, μπορούμε να πάμε μαζί. | Hvis du vil, kan vi gå sammen.
Αν βρέξει, δεν θα πάμε στην παραλία. | Hvis det regner, drar vi ikke til stranden.
Αν ήμουν πλούσιος, θα ταξίδευα σε όλο τον κόσμο. | Hvis jeg var rik, ville jeg reist jorda rundt.
Αν είχες έρθει, θα είχες δει τη Μαρία. | Hvis du hadde kommet, ville du ha sett Maria.
Θα ήθελα ένα ποτήρι νερό, παρακαλώ. | Jeg vil gjerne ha et glass vann, takk.
Θα μπορούσατε να μιλάτε πιο αργά; | Kunne du snakke litt saktere? (høflig)
`, q:`
Αν ___ αύριο, θα μείνουμε σπίτι. (βρέχει) | βρέξει | έβρεξε; θα βρέξει | Hvis det regner i morgen, blir vi hjemme. | Mulig betingelse: αν + βρέξει (aldri «αν θα»).
Αν έχεις χρόνο, ___ να με δεις. (έρχομαι, du) | έλα | ελάτε; ήρθες | Hvis du har tid, så kom og besøk meg. | Imperativ, du → έλα.
Αν ___ πολλά λεφτά, θα αγόραζα ένα σπίτι στην Κρήτη. (έχω) | είχα | έχω; θα έχω | Hvis jeg hadde mye penger, ville jeg kjøpt et hus på Kreta. | Uvirkelig → αν + imperfektum.
Αν ήμουν εσύ, δεν θα ___. (πηγαίνω) | πήγαινα | πάω; πήγα | Hvis jeg var deg, ville jeg ikke dratt. | Uvirkelig → θα + imperfektum.
___ έναν καφέ, παρακαλώ. (θέλω, jeg, høflig) | Θα ήθελα | Θα θέλω; Θέλεις | Jeg vil gjerne ha en kaffe, takk. | Høflig: θα ήθελα.
Αν το ___, θα σου το έλεγα. (ξέρω) | ήξερα | ξέρω; θα ξέρω | Hvis jeg visste det, ville jeg sagt det til deg. | Uvirkelig → αν + imperfektum: ήξερα.
Αν δεν ___ τόσο αργά, θα είχαμε προλάβει το τρένο. (ξυπνάω, vi) | είχαμε ξυπνήσει | ξυπνήσουμε; ξυπνάμε | Hvis vi ikke hadde våknet så sent, hadde vi rukket toget. | Uvirkelig fortid → αν + pluskvamperfektum.
Αν ___ τη Μαρία, πες της ότι τη χαιρετάω. (βλέπω, du) | δεις | δω; θα δεις | Hvis du ser Maria, si at jeg hilser. | Mulig betingelse, du → αν δεις.
Θα ___ ευχαρίστως, αλλά δεν μπορώ. (έρχομαι, jeg) | ερχόμουν | έρθω; ήρθα | Jeg skulle gjerne kommet, men jeg kan ikke. | Uvirkelig → θα + imperfektum: θα ερχόμουν.
`},

{id:'gerundium', lvl:'B1', no:'Gerundium (-οντας / -ώντας)', el:'Μετοχή σε -οντας', html:`
<p>Gerundium uttrykker noe som skjer <i>samtidig</i> eller <i>måten</i> noe skjer på. Det bøyes aldri, og subjektet er det samme som i resten av setningen.</p>
<table><tr><th>verb</th><th>gerundium</th></tr>
<tr><td>γράφω</td><td>γράφοντας</td></tr>
<tr><td>κάνω</td><td>κάνοντας</td></tr>
<tr><td>μιλάω</td><td>μιλώντας</td></tr>
<tr><td>περπατάω</td><td>περπατώντας</td></tr>
<tr><td>οδηγώ</td><td>οδηγώντας</td></tr>
<tr><td>τρώω</td><td>τρώγοντας</td></tr>
<tr><td>λέω</td><td>λέγοντας</td></tr>
<tr><td>ακούω</td><td>ακούγοντας</td></tr>
<tr><td>πηγαίνω / πάω</td><td>πηγαίνοντας</td></tr></table>
<p>Gruppe A: <b>-οντας</b> (trykk før endelsen). B-verb: <b>-ώντας</b>.</p>
<p>På norsk blir det ofte «mens …», «ved å …» eller «-ende»: <b>Ήρθε τρέχοντας.</b> = Hun kom løpende.</p>`,
ex:`
Περπατώντας στο πάρκο, είδα τη Μαρία. | Mens jeg gikk i parken, så jeg Maria.
Μαθαίνω ελληνικά βλέποντας ταινίες. | Jeg lærer gresk ved å se filmer.
Μιλώντας με Έλληνες, μαθαίνεις γρήγορα. | Ved å snakke med grekere lærer man fort.
Τρώγοντας έρχεται η όρεξη. | Appetitten kommer mens man spiser. (ordtak)
Ήρθε τρέχοντας. | Hun kom løpende.
`, q:`
___ στον δρόμο, είδα τη Μαρία. (περπατάω) | Περπατώντας | Περπατάω; Περπατήσαμε | Mens jeg gikk på gata, så jeg Maria. | B-verb → -ώντας.
Μαθαίνω ελληνικά ___ τραγούδια. (ακούω) | ακούγοντας | ακούω; άκουσα | Jeg lærer gresk ved å høre på sanger. | ακούω → ακούγοντας.
Έφυγε ___ «αντίο». (λέω) | λέγοντας | λέει; είπε | Han gikk sin vei og sa «adjø». | λέω → λέγοντας.
___ τον καφέ μου, διαβάζω την εφημερίδα. (πίνω) | Πίνοντας | Πίνω; Ήπια | Mens jeg drikker kaffen min, leser jeg avisen. | A-verb → -οντας.
Μιλούσε στο τηλέφωνο ___. (οδηγώ) | οδηγώντας | οδηγεί; οδήγησε | Han snakket i telefonen mens han kjørte. | B-verb → -ώντας.
Ήρθε ___. (τρέχω) | τρέχοντας | έτρεξε; τρέχει | Hun kom løpende. | τρέχω → τρέχοντας.
`}
];
