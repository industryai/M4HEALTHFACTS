import type { LexiconEntry } from "./types";

const raw: Omit<LexiconEntry, "slug">[] = [
  { term: "Ausdauertraining", definition: "Körperliche Aktivität über einen längeren Zeitraum, die vor allem Herz und Kreislauf beansprucht, zum Beispiel zügiges Gehen, Radfahren oder Schwimmen.", relatedArticle: "bewegung-im-alltag" },
  { term: "Bewegung", definition: "Körperliche Aktivität im Alltag, bei der der Körper in Bewegung kommt – etwa beim Gehen, Radfahren, Sport oder bei Haus- und Gartenarbeit.", relatedArticle: "bewegung-im-alltag" },
  { term: "Abwehrkräfte", definition: "Bezeichnung für die körpereigenen Schutz- und Abwehrmechanismen gegen Krankheitserreger.", relatedArticle: "abwehrkraefte-staerken" },
  { term: "Antioxidantien", definition: "Stoffe, die bestimmte chemische Reaktionen (Oxidation) hemmen können. Sie kommen u. a. in pflanzlichen Lebensmitteln vor.", relatedArticle: "astaxanthin" },
  { term: "Ballaststoffe", definition: "Weitgehend unverdauliche Nahrungsbestandteile, die unter anderem die Darmtätigkeit beeinflussen und in Vollkorn, Gemüse, Obst und Hülsenfrüchten vorkommen.", relatedArticle: "ballaststoffe-verdauung" },
  { term: "Blutdruck", definition: "Der Druck, den das Blut auf die Gefäßwände ausübt. Er wird in systolischen und diastolischen Werten angegeben.", relatedArticle: "blutdruck-verstehen" },
  { term: "Calcium", definition: "Mineralstoff, der u. a. am Aufbau von Knochen und Zähnen beteiligt ist.", relatedArticle: "calcium-knochen-muskeln" },
  { term: "Cholesterin", definition: "Fettähnliche Substanz, die der Körper unter anderem für Zellmembranen und Hormone benötigt und in Lipoproteinen transportiert.", relatedArticle: "cholesterin-blutfette" },
  { term: "Diastolischer Wert", definition: "Der untere Blutdruckwert, gemessen während der Entspannungsphase des Herzens.", relatedArticle: "blutdruck-verstehen" },
  { term: "Eisen", definition: "Spurenelement, das u. a. für den Sauerstofftransport im Blut benötigt wird.", relatedArticle: "eisen-bedarf-mangel-lebensmittel" },
  { term: "Elektrolyte", definition: "Mineralstoffe wie Natrium, Kalium oder Magnesium, die in Körperflüssigkeiten gelöst sind.", relatedArticle: "magnesium-im-alltag" },
  { term: "Freie Zucker", definition: "Zucker, die Lebensmitteln zugesetzt werden oder natürlicherweise in Honig, Sirup und Fruchtsäften vorkommen.", relatedArticle: "freie-zucker-ernaehrung" },
  { term: "Fettlösliche Vitamine", definition: "Vitamine A, D, E und K, die zusammen mit Fett aufgenommen und im Körper gespeichert werden können.", relatedArticle: "vitamin-d-grundlagen" },
  { term: "Früherkennung", definition: "Untersuchungen, die Krankheiten oder Vorstufen in einem frühen Stadium erkennen sollen.", relatedArticle: "gesundheitsvorsorge-check-up" },
  { term: "Glykämischer Index", definition: "Maß dafür, wie stark ein kohlenhydrathaltiges Lebensmittel den Blutzucker ansteigen lässt.", relatedArticle: "freie-zucker-ernaehrung" },
  { term: "Ingwer", definition: "Rhizom einer Gewürzpflanze (Zingiber officinale), das als Lebensmittel und in konzentrierten Präparaten verwendet wird.", relatedArticle: "ingwer-wirkung-anwendung" },
  { term: "Kamille", definition: "Heilpflanze, deren Blüten traditionell unter anderem als Tee verwendet werden; klinische Belege für viele Anwendungen sind begrenzt.", relatedArticle: "kamille-tee-wirkung" },
  { term: "Pfefferminzöl", definition: "Ätherisches Öl aus Pfefferminze; bestimmte magensaftresistente Kapseln wurden bei Reizdarmsymptomen untersucht.", relatedArticle: "pfefferminzoel-reizdarm" },
  { term: "Säuglingsbotulismus", definition: "Seltene, potenziell schwere Erkrankung bei Säuglingen durch das vom Bakterium Clostridium botulinum gebildete Toxin; Honig ist für Kinder unter zwölf Monaten ungeeignet.", relatedArticle: "honig-husten-hausmittel" },
  { term: "Cortisol", definition: "Glukokortikoid aus der Nebennierenrinde, das unter anderem Stoffwechsel und Stressanpassung beeinflusst.", relatedArticle: "stress-cortisol-verstehen" },
  { term: "Insomnie", definition: "Schlafstörung mit Ein- oder Durchschlafproblemen beziehungsweise frühem Erwachen und Beeinträchtigung am Tag.", relatedArticle: "insomnie-schlafstoerungen" },
  { term: "Kognitive Verhaltenstherapie für Insomnie (KVT-I)", definition: "Schlafbezogene psychotherapeutische Behandlung, die laut deutscher S3-Leitlinie als erste Behandlungsoption empfohlen wird.", relatedArticle: "insomnie-schlafstoerungen" },
  { term: "Melatonin", definition: "Hormon, das den Tag-Nacht-Rhythmus mitsteuert und vor allem bei Dunkelheit ausgeschüttet wird.", relatedArticle: "melatonin-schlafmittel" },
  { term: "Schlafapnoe", definition: "Schlafbezogene Atmungsstörung mit wiederholten Verengungen oder Verschlüssen der oberen Atemwege.", relatedArticle: "schlafapnoe-erkennen" },
  { term: "Insulinresistenz", definition: "Verminderte Empfindlichkeit von Körperzellen gegenüber Insulin; sie kann an der Entstehung von Typ-2-Diabetes beteiligt sein.", relatedArticle: "blutzucker-insulinresistenz" },
  { term: "Atherosklerose", definition: "Langfristiger Prozess, bei dem sich Plaques in Arterien bilden und die Durchblutung beeinträchtigen können.", relatedArticle: "gefaessgesundheit-atherosklerose" },
  { term: "Hausmittel", definition: "Überlieferte, meist einfache Anwendungen aus dem Haushalt. Ihre Wirksamkeit ist je nach Anwendung unterschiedlich gut untersucht.", relatedArticle: "hausmittel-erkaeltung-was-hilft" },
  { term: "Immunsystem", definition: "Das körpereigene Abwehrsystem gegen Krankheitserreger und fremde Stoffe.", relatedArticle: "abwehrkraefte-staerken" },
  { term: "Jod", definition: "Spurenelement, das für die Bildung von Schilddrüsenhormonen benötigt wird.", relatedArticle: "jod-schilddruese-bedarf" },
  { term: "Krafttraining", definition: "Trainingsform, bei der die Muskulatur durch Widerstände gezielt beansprucht und gekräftigt wird.", relatedArticle: "krafttraining-gesundheit-grundlagen" },
  { term: "Kalorie", definition: "Maßeinheit für Energie, im Alltag meist als Kilokalorie (kcal) für den Energiegehalt von Lebensmitteln verwendet.", relatedArticle: "freie-zucker-ernaehrung" },
  { term: "Lymphe", definition: "Gewebsflüssigkeit, die über das Lymphsystem transportiert wird und an der Immunabwehr beteiligt ist.", relatedArticle: "abwehrkraefte-staerken" },
  { term: "Magnesium", definition: "Mineralstoff, der an vielen Stoffwechselprozessen sowie an Nerven- und Muskelfunktion beteiligt ist.", relatedArticle: "magnesium-im-alltag" },
  { term: "Mikrobiom", definition: "Gemeinschaft der Mikroorganismen und ihrer genetischen Eigenschaften in einem Lebensraum, zum Beispiel im menschlichen Darm.", relatedArticle: "darmmikrobiom-ernaehrung" },
  { term: "Nahrungsergänzungsmittel", definition: "Lebensmittel, die die allgemeine Ernährung ergänzen sollen und beispielsweise Vitamine, Mineralstoffe oder Pflanzenextrakte in konzentrierter Form enthalten.", relatedArticle: "nahrungsergaenzungsmittel-sinnvoll" },
  { term: "Nährstoffdichte", definition: "Verhältnis von Nährstoffen zum Energiegehalt eines Lebensmittels.", relatedArticle: "lebensmittel-organe-ernaehrung" },
  { term: "Omega-3-Fettsäuren", definition: "Mehrfach ungesättigte Fettsäuren. ALA kommt z. B. in Leinöl und Walnüssen vor; EPA und DHA vor allem in fettem Fisch und Algenöl.", relatedArticle: "omega-3-fettsaeuren" },
  { term: "OPC", definition: "Abkürzung für oligomere Proanthocyanidine – pflanzliche Polyphenole, die unter anderem in Traubenkernen vorkommen.", relatedArticle: "opc-traubenkernextrakt" },
  { term: "Coenzym Q10", definition: "Körpereigene Substanz, die in den Mitochondrien an der Energiegewinnung beteiligt ist.", relatedArticle: "coenzym-q10" },
  { term: "Prävention", definition: "Maßnahmen zur Vorbeugung von Krankheiten.", relatedArticle: "gesundheitsvorsorge-check-up" },
  { term: "Proteine", definition: "Eiweiße aus Aminosäuren, die unter anderem als Baustoffe und Enzyme wichtige Aufgaben im Körper übernehmen.", relatedArticle: "protein-eiweiss-ernaehrung" },
  { term: "Quark", definition: "Frischkäse aus Milch, der vergleichsweise viel Eiweiß enthält.", relatedArticle: "protein-eiweiss-ernaehrung" },
  { term: "REM-Schlaf", definition: "Schlafphase mit schnellen Augenbewegungen, in der häufig lebhaft geträumt wird.", relatedArticle: "besser-schlafen-schlafhygiene" },
  { term: "Schlafhygiene", definition: "Gewohnheiten und Rahmenbedingungen, die einen erholsamen Schlaf begünstigen können.", relatedArticle: "besser-schlafen-schlafhygiene" },
  { term: "Spurenelemente", definition: "Mineralstoffe, die der Körper nur in sehr kleinen Mengen benötigt, etwa Eisen, Zink oder Jod.", relatedArticle: "nahrungsergaenzungsmittel-sinnvoll" },
  { term: "Stoffwechsel", definition: "Gesamtheit der chemischen Vorgänge im Körper zur Aufnahme, Umwandlung und Ausscheidung von Stoffen.", relatedArticle: "fettleber-masld" },
  { term: "Systolischer Wert", definition: "Der obere Blutdruckwert, gemessen, wenn das Herz Blut in die Gefäße pumpt.", relatedArticle: "blutdruck-verstehen" },
  { term: "Tagesrhythmus", definition: "Innerer, etwa 24-stündiger Rhythmus, der u. a. Schlaf und Wachsein steuert.", relatedArticle: "besser-schlafen-schlafhygiene" },
  { term: "UVB-Strahlung", definition: "Anteil des Sonnenlichts, der in der Haut die Bildung von Vitamin D anstoßen kann.", relatedArticle: "vitamin-d-grundlagen" },
  { term: "Vitamin D", definition: "Fettlösliches Vitamin, das der Körper mithilfe von Sonnenlicht in der Haut bilden kann.", relatedArticle: "vitamin-d-grundlagen" },
  { term: "Wechselwirkung", definition: "Gegenseitige Beeinflussung von Medikamenten, Nahrungsergänzungsmitteln oder Lebensmitteln.", relatedArticle: "nahrungsergaenzungsmittel-sinnvoll" },
  { term: "Zink", definition: "Spurenelement, das an zahlreichen Enzymen im Körper beteiligt ist.", relatedArticle: "zink-funktion-bedarf-supplemente" },
  { term: "Aminosäuren", definition: "Organische Verbindungen, aus denen Proteine aufgebaut sind. Einige Aminosäuren sind essenziell und müssen über die Nahrung aufgenommen werden.", relatedArticle: "protein-eiweiss-ernaehrung" },
  { term: "Anämie", definition: "Medizinischer Begriff für Blutarmut. Dabei ist die Hämoglobinkonzentration oder die Zahl der roten Blutkörperchen vermindert; Ursachen können unter anderem Eisen-, Vitamin-B12- oder Folatmangel sein.", relatedArticle: "staendige-muedigkeit-erschoepfung" },
  { term: "Bauchspeicheldrüse", definition: "Organ im Oberbauch, das Verdauungsenzyme bildet und Hormone wie Insulin und Glukagon zur Regulation des Blutzuckers abgibt.", relatedArticle: "diabetes-typ-2" },
  { term: "Blutzucker", definition: "Konzentration von Glukose im Blut. Sie wird unter anderem durch Insulin und Glukagon reguliert.", relatedArticle: "blutzucker-insulinresistenz" },
  { term: "Darmflora", definition: "Alltagsbegriff für die Gesamtheit der Mikroorganismen im Darm. Fachlich wird meist von Darmmikrobiota gesprochen.", relatedArticle: "darmmikrobiom-ernaehrung" },
  { term: "Diabetes mellitus Typ 2", definition: "Chronische Stoffwechselerkrankung, bei der die Wirkung von Insulin vermindert ist und der Blutzucker dauerhaft erhöht sein kann.", relatedArticle: "diabetes-typ-2" },
  { term: "Enzyme", definition: "Biologische Katalysatoren, meist Eiweiße, die chemische Reaktionen im Körper beschleunigen, ohne dabei dauerhaft verbraucht zu werden.", relatedArticle: "darmmikrobiom-ernaehrung" },
  { term: "Folsäure", definition: "Synthetische Form des Vitamins Folat, die unter anderem in angereicherten Lebensmitteln und Nahrungsergänzungsmitteln vorkommt. Folat wird für Zellteilung und Blutbildung benötigt.", relatedArticle: "folat-folsaeure-unterschied" },
  { term: "Glukose", definition: "Einfachzucker (Traubenzucker), der für viele Körperzellen eine wichtige Energiequelle ist und im Blut als Blutzucker gemessen wird.", relatedArticle: "blutzucker-insulinresistenz" },
  { term: "Hämoglobin", definition: "Roter Blutfarbstoff in den roten Blutkörperchen. Er bindet Sauerstoff in der Lunge und ermöglicht dessen Transport zu den Geweben.", relatedArticle: "staendige-muedigkeit-erschoepfung" },
  { term: "Herzfrequenz", definition: "Anzahl der Herzschläge pro Minute. Sie verändert sich unter anderem durch körperliche Aktivität, Schlaf, Stress, Alter und Gesundheitszustand.", relatedArticle: "bewegung-im-alltag" },
  { term: "Hypertonie", definition: "Medizinischer Begriff für dauerhaft erhöhten Blutdruck. Die Diagnose wird anhand standardisierter wiederholter Messungen und des medizinischen Gesamtkontexts gestellt.", relatedArticle: "blutdruck-verstehen" },
  { term: "Kalium", definition: "Mengenelement und Elektrolyt, das unter anderem für die elektrische Erregbarkeit von Nerven- und Muskelzellen sowie die normale Herzfunktion wichtig ist.", relatedArticle: "kalium-blutdruck-muskeln" },
  { term: "Leber", definition: "Zentrales Stoffwechselorgan. Sie verarbeitet Nährstoffe, bildet Galle, speichert bestimmte Stoffe und baut zahlreiche körpereigene und körperfremde Substanzen um.", relatedArticle: "fettleber-masld" },
  { term: "LDL-Cholesterin", definition: "Cholesterin, das in LDL-Partikeln transportiert wird. Erhöhte LDL-Werte gelten als wichtiger beeinflussbarer Risikofaktor für atherosklerotische Herz-Kreislauf-Erkrankungen.", relatedArticle: "cholesterin-blutfette" },
  { term: "Mikronährstoffe", definition: "Sammelbegriff für Vitamine und Mineralstoffe, die der Körper im Vergleich zu energieliefernden Nährstoffen in kleineren Mengen benötigt.", relatedArticle: "nahrungsergaenzungsmittel-sinnvoll" },
  { term: "Natrium", definition: "Mengenelement und wichtigstes positiv geladenes Ion außerhalb der Körperzellen. Es trägt unter anderem zur Regulation des Flüssigkeitshaushalts und der Nervenfunktion bei.", relatedArticle: "natrium-salz-blutdruck" },
  { term: "Osteoporose", definition: "Skelett-Erkrankung, bei der Knochenmasse und Knochenfestigkeit vermindert sein können. Dadurch steigt das Risiko für Knochenbrüche.", relatedArticle: "vitamin-d-grundlagen" },
  { term: "Präbiotika", definition: "Bestandteile, häufig bestimmte Ballaststoffe, die von Mikroorganismen im Darm gezielt genutzt werden und dadurch die Zusammensetzung oder Aktivität der Darmmikrobiota beeinflussen können.", relatedArticle: "darmmikrobiom-ernaehrung" },
  { term: "Probiotika", definition: "Lebende Mikroorganismen, die bei ausreichender Menge und für bestimmte Stämme und Anwendungsgebiete einen gesundheitlichen Nutzen haben können. Wirkungen sind nicht pauschal auf alle Produkte übertragbar.", relatedArticle: "darmmikrobiom-ernaehrung" },
  { term: "Selen", definition: "Essentielles Spurenelement, das Bestandteil bestimmter Enzyme und Proteine ist und unter anderem an Schilddrüsenstoffwechsel und Schutz vor oxidativen Schäden beteiligt ist.", relatedArticle: "selen-funktion-bedarf-lebensmittel" },
  { term: "Triglyceride", definition: "Auch Neutralfette genannt. Sie dienen als Energiespeicher und werden im Blut zusammen mit anderen Blutfetten transportiert.", relatedArticle: "cholesterin-blutfette" },
  { term: "Vitamin B12", definition: "Wasserlösliches Vitamin, das unter anderem für Blutbildung und normale Funktion des Nervensystems benötigt wird. Es kommt natürlicherweise vor allem in tierischen Lebensmitteln vor.", relatedArticle: "vitamin-b12-funktion-versorgung-mangel" },
  { term: "Vitamin C", definition: "Wasserlösliches Vitamin, das unter anderem zur normalen Kollagenbildung, zur Funktion des Immunsystems und zum Schutz der Zellen vor oxidativem Stress beiträgt.", relatedArticle: "vitamin-c-funktion-lebensmittel" },
  { term: "Vitamin K", definition: "Gruppe fettlöslicher Vitamine, die unter anderem für die normale Blutgerinnung und den Knochenstoffwechsel benötigt werden.", relatedArticle: "vitamin-k-blutgerinnung-knochen" },
  { term: "Zöliakie", definition: "Chronische immunvermittelte Erkrankung, bei der Gluten eine Entzündung und Schädigung der Dünndarmschleimhaut auslöst.", relatedArticle: "zoeliakie-verstehen" },  { term: "Vitamin A", definition: "Vitamin A ist wichtig für den Sehprozess und die normale Funktion von Haut und Schleimhäuten.", relatedArticle: "vitamin-a-sehen-immunsystem" },
  { term: "Vitamin E", definition: "Vitamin E schützt Zellmembranen vor oxidativen Schäden.", relatedArticle: "vitamin-e-antioxidans-versorgung" },
  { term: "Phosphor", definition: "Phosphat ist Bestandteil von Knochen und Zähnen sowie von ATP und DNA.", relatedArticle: "phosphor-knochen-energiestoffwechsel" },
,
{"term":"Chrom","definition":"Spurenelement, das mit dem Kohlenhydrat- und Fettstoffwechsel in Verbindung gebracht wird; seine essenzielle Bedeutung beim Menschen wird wissenschaftlich diskutiert.","relatedArticle":"chrom-funktion-bedarf-lebensmittel"},
{"term":"Kupfer","definition":"Essentielles Spurenelement und Bestandteil verschiedener Enzyme; es ist unter anderem am Eisenstoffwechsel beteiligt.","relatedArticle":"kupfer-funktion-bedarf-lebensmittel"},
{"term":"Mangan","definition":"Spurenelement und Cofaktor verschiedener Enzyme, das unter anderem am Stoffwechsel sowie an der Knochen- und Knorpelbildung beteiligt ist.","relatedArticle":"mangan-funktion-bedarf-lebensmittel"},
{"term":"Molybdän","definition":"Essentielles Spurenelement und Bestandteil eines Cofaktors mehrerer Enzyme des Stoffwechsels.","relatedArticle":"molybdaen-funktion-bedarf-lebensmittel"},
{"term":"Vitamin B1","definition":"Vitamin B1, auch Thiamin genannt, ist ein wasserlösliches Vitamin. Es unterstützt den Energiestoffwechsel und die normale Funktion von Nerven und Herz. Der Körper kann Thiamin nur begrenzt speichern und ist deshalb auf eine regelmäßige Zufuhr angewiesen.","relatedArticle":"vitamin-b1-thiamin-funktion-bedarf"},
{"term":"Vitamin B2","definition":"Vitamin B2, auch Riboflavin genannt, ist ein wasserlösliches Vitamin und Bestandteil wichtiger Coenzyme. Es ist an der Energiegewinnung und am Stoffwechsel von Fetten, Kohlenhydraten und Proteinen beteiligt.","relatedArticle":"vitamin-b2-riboflavin-funktion-bedarf"},
{"term":"Vitamin B3","definition":"Niacin ist die Sammelbezeichnung für Nicotinsäure und Nicotinamid. Das wasserlösliche Vitamin ist Bestandteil der Coenzyme NAD und NADP, die für zahlreiche Stoffwechselreaktionen benötigt werden.","relatedArticle":"vitamin-b3-niacin-funktion-bedarf"},
{"term":"Vitamin B5","definition":"Pantothensäure ist ein wasserlösliches Vitamin und Bestandteil des Coenzyms A. Dieses Molekül ist zentral für den Stoffwechsel von Fettsäuren und Kohlenhydraten sowie für zahlreiche Aufbau- und Abbauprozesse.","relatedArticle":"vitamin-b5-pantothensaeure-funktion"},
{"term":"Vitamin B6","definition":"Vitamin B6 umfasst mehrere verwandte Verbindungen, darunter Pyridoxin. Es ist als Coenzym an zahlreichen Stoffwechselprozessen beteiligt, insbesondere am Aminosäurestoffwechsel sowie an der Bildung bestimmter Botenstoffe und des Hämoglobins.","relatedArticle":"vitamin-b6-pyridoxin-funktion-bedarf"},
{"term":"Biotin","definition":"Biotin, auch Vitamin B7 genannt, ist ein wasserlösliches Vitamin und Cofaktor mehrerer Carboxylasen. Diese Enzyme sind unter anderem am Fett-, Kohlenhydrat- und Aminosäurestoffwechsel beteiligt.","relatedArticle":"biotin-vitamin-b7-funktion-bedarf"},
{"term":"Cholin","definition":"Essenzieller Nährstoff, der Bestandteil von Zellmembranen ist und unter anderem für Leberfunktion, Fettstoffwechsel und die Bildung von Acetylcholin benötigt wird.","relatedArticle":"cholin"},
{"term":"Vitamin K2","definition":"Gruppe fettlöslicher Menachinone, die zu den Vitamin-K-Verbindungen gehören und an der Aktivierung bestimmter Proteine beteiligt sind.","relatedArticle":"vitamin-k2"},
  { term: "Sitzverhalten", definition: "Zeit, die im Sitzen oder Liegen mit sehr geringem Energieverbrauch verbracht wird; lange ununterbrochene Phasen sollten regelmäßig durch Bewegung unterbrochen werden.", relatedArticle: "sitzverhalten-gesundheit-reduzieren" },
  { term: "Bewegungspause", definition: "Kurze Phase körperlicher Aktivität, die längere sitzende oder bewegungsarme Abschnitte unterbricht.", relatedArticle: "sitzverhalten-gesundheit-reduzieren" },
  { term: "Kardiovaskuläres Risiko", definition: "Wahrscheinlichkeit, innerhalb eines bestimmten Zeitraums eine Herz-Kreislauf-Erkrankung wie Herzinfarkt oder Schlaganfall zu erleiden; sie hängt von mehreren individuellen Faktoren ab.", relatedArticle: "herz-kreislauf-risiko-verstehen" },
  { term: "Risikofaktor", definition: "Merkmal oder Verhalten, das mit einer erhöhten Wahrscheinlichkeit für eine Erkrankung verbunden ist; mehrere Faktoren werden bei der Risikoeinschätzung gemeinsam betrachtet.", relatedArticle: "herz-kreislauf-risiko-verstehen" },
  { term: "STIKO", definition: "Ständige Impfkommission am Robert Koch-Institut. Sie entwickelt wissenschaftlich begründete Empfehlungen zu Schutzimpfungen in Deutschland.", relatedArticle: "impfstatus-erwachsene-stiko" },
  { term: "Auffrischimpfung", definition: "Weitere Impfdosis, die je nach Impfstoff und Empfehlung in einem bestimmten Abstand verabreicht wird, um den Impfschutz aufrechtzuerhalten oder zu verbessern.", relatedArticle: "impfstatus-erwachsene-stiko" },
  { term: "Krebsfrüherkennung", definition: "Untersuchung von Menschen ohne bekannte Beschwerden mit dem Ziel, bestimmte Krebserkrankungen oder Vorstufen frühzeitig zu entdecken.", relatedArticle: "krebsfrueherkennung-nutzen-grenzen" },
  { term: "Überdiagnose", definition: "Entdeckung einer Erkrankung oder Gewebeveränderung, die ohne Screening zu Lebzeiten möglicherweise nie Beschwerden verursacht hätte.", relatedArticle: "krebsfrueherkennung-nutzen-grenzen" },

  { term: "TSH", definition: "Thyreoidea-stimulierendes Hormon aus der Hirnanhangdrüse, das die Hormonproduktion der Schilddrüse reguliert.", relatedArticle: "schilddruesenfunktion-werte-stoerungen" },
  { term: "Hypothyreose", definition: "Schilddrüsenunterfunktion, bei der zu wenige Schilddrüsenhormone zur Verfügung stehen.", relatedArticle: "schilddruesenfunktion-werte-stoerungen" },
  { term: "Hyperthyreose", definition: "Schilddrüsenüberfunktion mit einer erhöhten Wirkung beziehungsweise Verfügbarkeit von Schilddrüsenhormonen.", relatedArticle: "schilddruesenfunktion-werte-stoerungen" },
  { term: "Hashimoto-Thyreoiditis", definition: "Autoimmun bedingte Entzündung der Schilddrüse, die häufig zu einer Schilddrüsenunterfunktion führt.", relatedArticle: "schilddruesenfunktion-werte-stoerungen" },
  { term: "eGFR", definition: "Geschätzte glomeruläre Filtrationsrate; Laborwert zur Beurteilung, wie gut die Nieren das Blut filtern.", relatedArticle: "chronische-nierenkrankheit-erkennen" },
  { term: "Kreatinin", definition: "Abbauprodukt des Muskelstoffwechsels, dessen Konzentration im Blut unter anderem zur Abschätzung der Nierenfunktion dient.", relatedArticle: "chronische-nierenkrankheit-erkennen" },
  { term: "Albuminurie", definition: "Vermehrte Ausscheidung des Bluteiweißes Albumin über den Urin; kann ein Hinweis auf eine Nierenschädigung sein.", relatedArticle: "chronische-nierenkrankheit-erkennen" },
];

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function firstLetter(term: string): string {
  const c = term.charAt(0).toUpperCase();
  return ({ Ä: "A", Ö: "O", Ü: "U" } as Record<string, string>)[c] ?? c;
}

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const lexicon: LexiconEntry[] = raw
  .map((e) => ({ ...e, slug: slugify(e.term) }))
  .sort((a, b) => a.term.localeCompare(b.term, "de"));