// Banco de preguntas normalizado y clasificado por módulo, sistema y tema.
let questions = [
  {
    "numb": 1,
    "id": 1,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Hiperplasia prostática benigna",
    "question": "Viñeta 1 <br> Paciente de 68 años, con AP de HTA en tratamiento con Enalapril 10 mg cada 12 horas, dislipemia sin tratamiento farmacológico, sedentario, obeso. <br> En seguimiento con urólogo de forma irregular por Hiperplasia Prostática Benigna (HPB), diagnosticada hace 2 años. <br> Con respecto a la HPB, señale la opción correcta:",
    "options": [
      "A. Es una patología poco frecuente en mayores de 60 años.",
      "B. El agrandamiento macroscópico de la glándula es un criterio requerido para el diagnóstico.",
      "C. Es una neoplasia benigna de la glándula prostática de causa desconocida.",
      "D. Más del 80% de los pacientes con HPB desarrollarán síntomas."
    ],
    "answer": [
      "C. Es una neoplasia benigna de la glándula prostática de causa desconocida."
    ],
    "comment": "La HPB es una proliferación benigna de los elementos epiteliales y estromales de la próstata (zona de transición), cuya causa exacta no se conoce; se asocia al envejecimiento y a la acción de andrógenos (dihidrotestosterona). La opción A es incorrecta: es muy frecuente, su prevalencia histológica aumenta con la edad y es alta en los varones mayores de 60 años. La opción B es incorrecta: el diagnóstico es clínico (síntomas del tracto urinario inferior, tacto rectal, ecografía, PSA) y no exige un agrandamiento macroscópico, ya que los síntomas dependen de la obstrucción y de la dinámica del cuello vesical, no solo del tamaño. La opción D es incorrecta: la mayoría de los hombres tiene HPB histológica, pero solo una parte (alrededor de la mitad) desarrolla síntomas."
  },
  {
    "numb": 2,
    "id": 2,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Hiperplasia prostática benigna",
    "question": "Viñeta 1 <br> Paciente de 68 años, con AP de HTA en tratamiento con Enalapril 10 mg cada 12 horas, dislipemia sin tratamiento farmacológico, sedentario, obeso. <br> En seguimiento con urólogo de forma irregular por Hiperplasia Prostática Benigna (HPB), diagnosticada hace 2 años. <br>Señale la opción correcta acerca de la presentación clínica del paciente con HPB",
    "options": [
      "A. Dificultad para iniciar la micción.",
      "B. Edemas de los miembros inferiores.",
      "C. Hematuria macroscópica.",
      "D. Orinas espumosas."
    ],
    "answer": [
      "A. Dificultad para iniciar la micción."
    ],
    "comment": "La HPB produce síntomas del tracto urinario inferior de tipo obstructivo: dificultad para iniciar la micción (latencia o \"hesitancy\"), chorro débil o entrecortado, goteo posmiccional, sensación de vaciado incompleto; y de tipo irritativo: polaquiuria, urgencia y nicturia. Los edemas de miembros inferiores (B) y las orinas espumosas (D, sugieren proteinuria) orientan a patología renal o cardíaca, no a HPB. La hematuria macroscópica (C) puede ocurrir en la HPB, pero no es una manifestación típica o frecuente y obliga a descartar otras causas (litiasis, tumor vesical o renal, infección)."
  },
  {
    "numb": 3,
    "id": 3,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Hiperplasia prostática benigna",
    "question": "Viñeta 1 <br> Paciente de 68 años, con AP de HTA en tratamiento con Enalapril 10 mg cada 12 horas, dislipemia sin tratamiento farmacológico, sedentario, obeso. <br> En seguimiento con urólogo de forma irregular por Hiperplasia Prostática Benigna (HPB), diagnosticada hace 2 años. <br>Con respecto al Antigeno Prostático Específico (PSA), señale la opción correcta:",
    "options": [
      "A. Es específico de la presencia de cáncer de próstata.",
      "B. Un valor elevado de PSA, por encima de 4 ng/ml confirma el cancer de próstata.",
      "C. La Hiperplasia prostática Benigna no cursa con PSA elevado.",
      "D. Los niveles séricos de PSA no se alteran por el Tacto Rectal, pero si pueden alterarse ante un masaje prostático o una prostatitis."
    ],
    "answer": [
      "D. Los niveles séricos de PSA no se alteran por el Tacto Rectal, pero si pueden alterarse ante un masaje prostático o una prostatitis."
    ],
    "comment": "El PSA es específico del órgano (próstata) pero no del cáncer: se eleva también en la HPB, la prostatitis, la retención urinaria, la manipulación (masaje prostático, sondaje, biopsia) y con la eyaculación reciente. El tacto rectal habitual no modifica de forma clínicamente relevante el PSA, por lo que puede extraerse sin esperar. La opción A es incorrecta (no es específico de cáncer). La opción B es incorrecta: un valor >4 ng/ml no confirma cáncer, solo indica la necesidad de continuar el estudio; el diagnóstico es histológico (biopsia). La opción C es incorrecta: la HPB sí puede elevar el PSA."
  },
  {
    "numb": 4,
    "id": 4,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Hiperplasia prostática benigna",
    "question": "Viñeta 1 <br> Paciente de 68 años, con AP de HTA en tratamiento con Enalapril 10 mg cada 12 horas, dislipemia sin tratamiento farmacológico, sedentario, obeso. <br> En seguimiento con urólogo de forma irregular por Hiperplasia Prostática Benigna (HPB), diagnosticada hace 2 años. <br>¿Si nuestro paciente desarrollara síntomas obstructivos por su HPB, cual sería el tratamiento más adecuado?",
    "options": [
      "A. Iniciar con Salvia hispánica (chía) en infusiones por via oral, una vez al día.",
      "B. Iniciar alfabloqueantes, por ejemplo Tamsulosina, advirtiendo de los posibles efectos secundarios.",
      "C. Iniciar Furosemide 20 mg/día, teniendo en cuenta su efecto antihipertensivo.",
      "D. Iniciar Alfametildopa a dosis bajas por 3 meses y revalorar respuesta."
    ],
    "answer": [
      "B. Iniciar alfabloqueantes, por ejemplo Tamsulosina, advirtiendo de los posibles efectos secundarios."
    ],
    "comment": "Los alfabloqueantes (tamsulosina, alfuzosina, doxazosina, terazosina) son el tratamiento de primera línea de los síntomas obstructivos de la HPB: relajan el músculo liso prostático y del cuello vesical, mejoran el flujo y alivian los síntomas en pocos días. Hay que advertir sobre sus efectos adversos: hipotensión ortostática y mareos (importante en un paciente hipertenso que ya recibe antihipertensivos), astenia, eyaculación retrógrada y, en cirugía de cataratas, síndrome del iris flácido. La chía (A) no tiene evidencia. La furosemida (C) es un diurético que puede empeorar la urgencia y la polaquiuria. La alfametildopa (D) es un antihipertensivo de acción central sin indicación en la HPB."
  },
  {
    "numb": 5,
    "id": 5,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Hipertensión arterial e hipotensión ortostática",
    "question": "Viñeta 2 <br> Paciente de 81 años, sexo masculino. HTA de larga data, diagnosticada a los 54 años. Cifras máximas de 160 de PAS, refiere cifras habituales de 120/80 mmHg. Cumple dieta hiposódica y realiza caminatas de 45 minutos 3 veces por semana. Tiene indicado tratamiento farmacológico con Losartán 50 mg cada 12 hs e Hidroclorotiazida 25 mg 1 vez por día. Además utiliza Atorvastatina 10 mg indicada “hace unos años“, no recuerda resultados de perfil lipídico, y Terazosina 5 mg en la noche por síndrome prostático. Es un ex fumador, en abstinencia hace 25 años. No BC ni disnea de esfuerzo, nunca requirió terapia inhalatoria. Concurre a consulta programada, para control y repetición de su medicación habitual. Niega ángor, nunca IAM, no ACV ni claudicación intermitente dolorosa de MMH. Sin DD ni DPN. TU sin alteraciones. <br> Refiere que en los últimos meses ha sentido “mareos”, en ocasiones al levantarse en la noche para ir al baño o al ducharse. Duran “unos minutos” y se le pasa. En ocasiones permanece sentado y mejoran. No ha tenido caídas ni pérdida de conocimiento. <br> Del examen físico se destaca: <br> P 72 kg, T 1,80 mts, IMC 22. PA 110/70 mmHg tomada en ambos brazos. <br> Buen estado general, bien hidratado y perfundido. PNM sin alteraciones. <br> CV: RR de 82 cpm, RBG, sin soplos. Pulsos presentes y sincrónicos con central. PP: buena entrada de aire bilateral, sin estertores. <br> Con respecto a la HTA que presenta el paciente, marque la opción correcta:",
    "options": [
      "A. Es una HTA resistente debido a que utiliza 3 fármacos normotensores incluyendo un diurético tiazídico.",
      "B. Se trata de una HTA primaria, bien controlada si tenemos en cuenta las cifras de PA.",
      "C. Está mal controlada dado que sus cifras habituales no coinciden con el objetivo terapéutico.",
      "D. Se puede clasificar como HTA grado 3 dada su cifra máxima de PA."
    ],
    "answer": [
      "B. Se trata de una HTA primaria, bien controlada si tenemos en cuenta las cifras de PA."
    ],
    "comment": "Es una HTA primaria (sin causa secundaria evidente, diagnosticada a los 54 años). Sus cifras habituales (120/80) y la de la consulta (110/70) están en objetivo, e incluso por debajo de lo necesario para un adulto de 81 años, en quien la meta suele ser una PAS de aproximadamente 130 a 139 mmHg; por eso está bien controlada (y probablemente sobretratada). La opción A es incorrecta: la HTA resistente exige cifras fuera de objetivo a pesar de 3 fármacos a dosis plenas, incluido un diurético, y la terazosina es un alfabloqueante indicado por el síndrome prostático, no un antihipertensivo de base. La opción C es incorrecta (no está mal controlada). La opción D es incorrecta: una PAS de 160 corresponde a grado 2 (160-179), y el grado 3 es ≥180; además, la clasificación se hace con cifras de diagnóstico, no con un valor máximo aislado."
  },
  {
    "numb": 6,
    "id": 6,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Hipertensión arterial e hipotensión ortostática",
    "question": "Con respecto a la sintomatología que presenta el paciente (“mareos”) es correcto afirmar que:",
    "options": [
      "A. Seguramente no está relacionada con sus cifras de PA.",
      "B. Puede tratarse de episodios de hipotensión ortostática.",
      "C. Su diagnóstico positivo inicial es vértigo periférico benigno.",
      "D. Es una sintomatología inespecífica muy poco frecuente en adultos mayores."
    ],
    "answer": [
      "B. Puede tratarse de episodios de hipotensión ortostática."
    ],
    "comment": "Los mareos que aparecen al levantarse de noche o al ducharse (cambio de posición, vasodilatación por calor), duran minutos y mejoran sentado son muy sugestivos de hipotensión ortostática. Los factores que contribuyen en este paciente son: edad avanzada, cifras de PA bajas (110/70), un diurético tiazídico (depleción de volumen), un ARA II y la terazosina, un alfabloqueante que se toma por la noche y es un causante clásico de hipotensión postural. Por eso la opción A es incorrecta (probablemente sí se relaciona con la PA). La opción C es incorrecta: no hay desencadenantes de vértigo posicional, y no se puede afirmar este diagnóstico sin una maniobra positiva (Dix-Hallpike). La opción D es incorrecta: los mareos son un síntoma muy frecuente en los adultos mayores. Se debe confirmar midiendo la PA en decúbito y de pie (caída de PAS ≥20 o PAD ≥10 a los 1 a 3 minutos).",
    "vignetteContext": "Viñeta 2 <br> Paciente de 81 años, sexo masculino. HTA de larga data, diagnosticada a los 54 años. Cifras máximas de 160 de PAS, refiere cifras habituales de 120/80 mmHg. Cumple dieta hiposódica y realiza caminatas de 45 minutos 3 veces por semana. Tiene indicado tratamiento farmacológico con Losartán 50 mg cada 12 hs e Hidroclorotiazida 25 mg 1 vez por día. Además utiliza Atorvastatina 10 mg indicada “hace unos años“, no recuerda resultados de perfil lipídico, y Terazosina 5 mg en la noche por síndrome prostático. Es un ex fumador, en abstinencia hace 25 años. No BC ni disnea de esfuerzo, nunca requirió terapia inhalatoria. Concurre a consulta programada, para control y repetición de su medicación habitual. Niega ángor, nunca IAM, no ACV ni claudicación intermitente dolorosa de MMH. Sin DD ni DPN. TU sin alteraciones. <br> Refiere que en los últimos meses ha sentido “mareos”, en ocasiones al levantarse en la noche para ir al baño o al ducharse. Duran “unos minutos” y se le pasa. En ocasiones permanece sentado y mejoran. No ha tenido caídas ni pérdida de conocimiento. <br> Del examen físico se destaca: <br> P 72 kg, T 1,80 mts, IMC 22. PA 110/70 mmHg tomada en ambos brazos. <br> Buen estado general, bien hidratado y perfundido. PNM sin alteraciones. <br> CV: RR de 82 cpm, RBG, sin soplos. Pulsos presentes y sincrónicos con central. PP: buena entrada de aire bilateral, sin estertores."
  },
  {
    "numb": 7,
    "id": 7,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Hipertensión arterial e hipotensión ortostática",
    "question": "En cuanto al tratamiento farmacológico antihipertensivo del paciente, marque la opción correcta:",
    "options": [
      "A. Se mantiene el mismo tratamiento dado que se están cumpliendo los objetivos terapéuticos.",
      "B. Se suspende el tratamiento farmacológico antihipertensivo dado el riesgo que representa actualmente.",
      "C. Se mantienen las mismas dosis pero se las fracciona en 4 tomas diarias (cada 6 hs).",
      "D. Se suspende la hidroclorotiazida dado el riesgo de caída que tiene el paciente y se le solicita un automonitoreo de la PA."
    ],
    "answer": [
      "D. Se suspende la hidroclorotiazida dado el riesgo de caída que tiene el paciente y se le solicita un automonitoreo de la PA."
    ],
    "comment": "Con síntomas de hipotensión ortostática, PA de 110/70 y 81 años, el tratamiento está de más: corresponde desprescribir de forma gradual, retirando el fármaco que más contribuye (el diurético tiazídico, que además causa depleción de volumen e hiponatremia) y vigilar con automonitoreo domiciliario de la PA y control posterior. El objetivo es evitar las caídas y sus consecuencias (fracturas), que en el adulto mayor son más graves que un leve exceso de PA. La opción A es incorrecta porque cumplir objetivos no basta cuando hay efectos adversos (sobretratamiento). La opción B es incorrecta: suspender todo de golpe puede provocar un rebote y pérdida de la protección cardiovascular. La opción C es incorrecta: fraccionar en 4 tomas no tiene fundamento y empeora la adherencia. También conviene reevaluar la terazosina, que contribuye a los mareos.",
    "vignetteContext": "Viñeta 2 <br> Paciente de 81 años, sexo masculino. HTA de larga data, diagnosticada a los 54 años. Cifras máximas de 160 de PAS, refiere cifras habituales de 120/80 mmHg. Cumple dieta hiposódica y realiza caminatas de 45 minutos 3 veces por semana. Tiene indicado tratamiento farmacológico con Losartán 50 mg cada 12 hs e Hidroclorotiazida 25 mg 1 vez por día. Además utiliza Atorvastatina 10 mg indicada “hace unos años“, no recuerda resultados de perfil lipídico, y Terazosina 5 mg en la noche por síndrome prostático. Es un ex fumador, en abstinencia hace 25 años. No BC ni disnea de esfuerzo, nunca requirió terapia inhalatoria. Concurre a consulta programada, para control y repetición de su medicación habitual. Niega ángor, nunca IAM, no ACV ni claudicación intermitente dolorosa de MMH. Sin DD ni DPN. TU sin alteraciones. <br> Refiere que en los últimos meses ha sentido “mareos”, en ocasiones al levantarse en la noche para ir al baño o al ducharse. Duran “unos minutos” y se le pasa. En ocasiones permanece sentado y mejoran. No ha tenido caídas ni pérdida de conocimiento. <br> Del examen físico se destaca: <br> P 72 kg, T 1,80 mts, IMC 22. PA 110/70 mmHg tomada en ambos brazos. <br> Buen estado general, bien hidratado y perfundido. PNM sin alteraciones. <br> CV: RR de 82 cpm, RBG, sin soplos. Pulsos presentes y sincrónicos con central. PP: buena entrada de aire bilateral, sin estertores."
  },
  {
    "numb": 8,
    "id": 8,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Hipertensión arterial e hipotensión ortostática",
    "question": "Teniendo en cuenta el riesgo cardiovascular del paciente, marque la opción correcta:",
    "options": [
      "A. Actualmente el mayor beneficio está dado por mantener un buen control de sus cifras de presión arterial.",
      "B. Debe suspender todo tipo de actividad física dado el riesgo de presentar un evento CV.",
      "C. Se debería aumentar la dosis de Atorvastatina a 40 mg por día para evitar un nuevo evento cardiovascular.",
      "D. Tengo indicación de iniciar AAS 100 mg por día como medida de prevención primaria."
    ],
    "answer": [
      "A. Actualmente el mayor beneficio está dado por mantener un buen control de sus cifras de presión arterial."
    ],
    "comment": "El paciente no tiene enfermedad cardiovascular establecida (nunca IAM, ACV ni claudicación), es decir que está en prevención primaria. En un adulto mayor, el control de la presión arterial es la medida con mayor beneficio demostrado para reducir ACV, IC y eventos cardiovasculares, siempre cuidando de no sobretratar (ver preguntas previas). La opción B es incorrecta: la actividad física es una medida beneficiosa y debe mantenerse (caminatas), no hay indicación de suspenderla. La opción C es incorrecta: no hay evento previo (\"nuevo evento\") y en prevención primaria a los 81 años no se justifica intensificar la estatina. La opción D es incorrecta: el AAS no está indicado en prevención primaria en el adulto mayor porque el riesgo de sangrado supera al beneficio.",
    "vignetteContext": "Viñeta 2 <br> Paciente de 81 años, sexo masculino. HTA de larga data, diagnosticada a los 54 años. Cifras máximas de 160 de PAS, refiere cifras habituales de 120/80 mmHg. Cumple dieta hiposódica y realiza caminatas de 45 minutos 3 veces por semana. Tiene indicado tratamiento farmacológico con Losartán 50 mg cada 12 hs e Hidroclorotiazida 25 mg 1 vez por día. Además utiliza Atorvastatina 10 mg indicada “hace unos años“, no recuerda resultados de perfil lipídico, y Terazosina 5 mg en la noche por síndrome prostático. Es un ex fumador, en abstinencia hace 25 años. No BC ni disnea de esfuerzo, nunca requirió terapia inhalatoria. Concurre a consulta programada, para control y repetición de su medicación habitual. Niega ángor, nunca IAM, no ACV ni claudicación intermitente dolorosa de MMH. Sin DD ni DPN. TU sin alteraciones. <br> Refiere que en los últimos meses ha sentido “mareos”, en ocasiones al levantarse en la noche para ir al baño o al ducharse. Duran “unos minutos” y se le pasa. En ocasiones permanece sentado y mejoran. No ha tenido caídas ni pérdida de conocimiento. <br> Del examen físico se destaca: <br> P 72 kg, T 1,80 mts, IMC 22. PA 110/70 mmHg tomada en ambos brazos. <br> Buen estado general, bien hidratado y perfundido. PNM sin alteraciones. <br> CV: RR de 82 cpm, RBG, sin soplos. Pulsos presentes y sincrónicos con central. PP: buena entrada de aire bilateral, sin estertores."
  },
  {
    "numb": 9,
    "id": 9,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "Viñeta 3 <br> Hombre de 66 años, consulta en el servicio de salud en el que se atiende habitualmente. <br> Refiere malestar general desde hace menos de 3 días. Ayer agrega odinofagia y fiebre de 38,3°ax. Rinorrea mucosa desde el inicio del cuadro. No dificultad para respirar, leve astenia. Vive con un hermano de 70 años autoválido que no presenta síntomas. APP: Historia de intestino irritable de años de evolución en tratamiento con plan de alimentación que en el último periodo refiere mejoría de los síntomas. <br>Examen físico: <br> Temp 38.2°ax. Normocoloreado y bien perfundido, normotenso. Se limpia la nariz durante el examen. <br> BF: congestiva. <br> LG: Adenomegalias móviles pequeñas bilaterales. <br> PP: 14 rpm, MAV presente bilateralmente sin estertores. <br> No hay otros elementos a destacar. <br> Con respecto al diagnóstico:",
    "options": [
      "A. Se trata de una faringitis por la presencia de adenomegalias en cuello.",
      "B. Es Gripe.",
      "C. Se trata de un Resfrio común.",
      "D. Se debe esperar la evolución por si agrega elementos de afectación del aparato respiratorio inferior para el diagnóstico de NAC."
    ],
    "answer": [
      "C. Se trata de un Resfrio común."
    ],
    "comment": "El cuadro es una infección respiratoria aguda alta de probable etiología viral: rinorrea mucosa desde el inicio, odinofagia, faringe congestiva, malestar leve y astenia leve, sin compromiso de la vía aérea inferior (sin tos con estertores, FR 14, MAV presente). Se trata de un resfriado común. La gripe (B) se caracteriza por inicio brusco con fiebre alta, mialgias, cefalea y astenia marcada, y tos seca, y la rinorrea no suele ser el síntoma dominante. La opción A es incorrecta: las adenomegalias cervicales pequeñas y móviles son reactivas, y no definen una faringitis; además el predominio de rinorrea apunta a un resfriado. La opción D es incorrecta porque la NAC es otra entidad (compromiso del parénquima) y no se diagnostica por \"esperar\" una evolución hipotética."
  },
  {
    "numb": 10,
    "id": 10,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "Con respecto al tratamiento:",
    "options": [
      "A. De continuar con fiebre, se debe prescribir amoxicilina 500 c/8 horas por 5 días y evaluar evolución.",
      "B. No tiene tratamiento especifico para el agente etiológico.",
      "C. Los antihistamínicos pueden ayudar a mejorar los síntomas.",
      "D. Tiene indicación de reposo intradomiciliario por 72 hrs."
    ],
    "answer": [
      "B. No tiene tratamiento especifico para el agente etiológico."
    ],
    "comment": "El resfriado común es una infección viral autolimitada: no existe tratamiento antiviral específico y el manejo es sintomático (hidratación, antitérmicos y analgésicos, lavados nasales). Los antibióticos (A) no están indicados: no acortan el cuadro ni previenen complicaciones, y la fiebre aislada no es indicación. La opción C es incorrecta en este paciente: los antihistamínicos de primera generación tienen efecto anticolinérgico y pueden producir retención urinaria, confusión y somnolencia, por lo que se evitan en un adulto mayor y más aún con HPB; su beneficio en el resfriado es modesto. La opción D es incorrecta: no hay una indicación de reposo absoluto por un número fijo de horas; se recomienda reposo relativo según el malestar.",
    "vignetteContext": "Viñeta 3 <br> Hombre de 66 años, consulta en el servicio de salud en el que se atiende habitualmente. <br> Refiere malestar general desde hace menos de 3 días. Ayer agrega odinofagia y fiebre de 38,3°ax. Rinorrea mucosa desde el inicio del cuadro. No dificultad para respirar, leve astenia. Vive con un hermano de 70 años autoválido que no presenta síntomas. APP: Historia de intestino irritable de años de evolución en tratamiento con plan de alimentación que en el último periodo refiere mejoría de los síntomas. <br>Examen físico: <br> Temp 38.2°ax. Normocoloreado y bien perfundido, normotenso. Se limpia la nariz durante el examen. <br> BF: congestiva. <br> LG: Adenomegalias móviles pequeñas bilaterales. <br> PP: 14 rpm, MAV presente bilateralmente sin estertores. <br> No hay otros elementos a destacar."
  },
  {
    "numb": 11,
    "id": 11,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "Con respecto a la evolución:",
    "options": [
      "A. La complicación más frecuente es la faringoamigdalitis",
      "B. La mayoría de este tipo de infecciones son autolimitadas.",
      "C. La complicación más frecuente es la otitis media aguda.",
      "D. La duración promedio del cuadro es de 3 a 5 días."
    ],
    "answer": [
      "B. La mayoría de este tipo de infecciones son autolimitadas."
    ],
    "comment": "La gran mayoría de las infecciones respiratorias altas virales se resuelven espontáneamente, sin tratamiento específico. Su duración promedio es de 7 a 10 días (la tos puede persistir más), por lo que la opción D es incorrecta. Las complicaciones son poco frecuentes: sinusitis bacteriana, otitis media (sobre todo en niños) y agravamiento de enfermedades respiratorias crónicas; la faringoamigdalitis (A) no es una complicación sino otra forma de presentación de una infección de vía aérea superior. Por eso la opción segura y verdadera para esta pregunta es la B.",
    "vignetteContext": "Viñeta 3 <br> Hombre de 66 años, consulta en el servicio de salud en el que se atiende habitualmente. <br> Refiere malestar general desde hace menos de 3 días. Ayer agrega odinofagia y fiebre de 38,3°ax. Rinorrea mucosa desde el inicio del cuadro. No dificultad para respirar, leve astenia. Vive con un hermano de 70 años autoválido que no presenta síntomas. APP: Historia de intestino irritable de años de evolución en tratamiento con plan de alimentación que en el último periodo refiere mejoría de los síntomas. <br>Examen físico: <br> Temp 38.2°ax. Normocoloreado y bien perfundido, normotenso. Se limpia la nariz durante el examen. <br> BF: congestiva. <br> LG: Adenomegalias móviles pequeñas bilaterales. <br> PP: 14 rpm, MAV presente bilateralmente sin estertores. <br> No hay otros elementos a destacar."
  },
  {
    "numb": 12,
    "id": 12,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "Con respecto a la profilaxis:",
    "options": [
      "A. Es un paciente sin patología respiratoria previa por lo que no tiene indicado recibir vacuna antigripal.",
      "B. Se recomienda estar en espacios abiertos o ventilados, evitar contacto con personas con síntomas respiratorios, lavado de manos frecuente.",
      "C. Para proteger al hermano que no ha desarrollado síntomas, se recomendará el uso de antihistamínicos.",
      "D. Comer alimentos ricos en vitamina C en meses de frío puede evitar la aparición de este tipo de infecciones"
    ],
    "answer": [
      "B. Se recomienda estar en espacios abiertos o ventilados, evitar contacto con personas con síntomas respiratorios, lavado de manos frecuente."
    ],
    "comment": "La prevención de las infecciones respiratorias virales se basa en medidas de higiene y de reducción del contagio: lavado de manos, ventilación de los ambientes, evitar el contacto con personas sintomáticas, cubrirse al toser o estornudar y no compartir objetos. La opción A es incorrecta: la vacuna antigripal está indicada en todas las personas de 65 años o más (el paciente tiene 66), aunque no tengan patología previa. La opción C es incorrecta: los antihistamínicos no previenen el contagio. La opción D es incorrecta: la vitamina C no ha demostrado prevenir los resfriados en la población general.",
    "vignetteContext": "Viñeta 3 <br> Hombre de 66 años, consulta en el servicio de salud en el que se atiende habitualmente. <br> Refiere malestar general desde hace menos de 3 días. Ayer agrega odinofagia y fiebre de 38,3°ax. Rinorrea mucosa desde el inicio del cuadro. No dificultad para respirar, leve astenia. Vive con un hermano de 70 años autoválido que no presenta síntomas. APP: Historia de intestino irritable de años de evolución en tratamiento con plan de alimentación que en el último periodo refiere mejoría de los síntomas. <br>Examen físico: <br> Temp 38.2°ax. Normocoloreado y bien perfundido, normotenso. Se limpia la nariz durante el examen. <br> BF: congestiva. <br> LG: Adenomegalias móviles pequeñas bilaterales. <br> PP: 14 rpm, MAV presente bilateralmente sin estertores. <br> No hay otros elementos a destacar."
  },
  {
    "numb": 13,
    "id": 13,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "Viñeta 4 <br> Paciente de sexo masculino, de 72 años, con AP de HTA crónica en tratamiento con dieta hiposódica, tabaquista (IPA 40) en etapa de precontemplación, bronquitis crónica. El paciente está en seguimiento por disnea de esfuerzo. <br> Concurre a control con resultado de espirometría solicitada por su médico de referencia. <br> En referencia a la espirometría de este paciente:",
    "options": [
      "A. Muestra un resultado característico para la edad del paciente.",
      "B. Los resultados de este paciente son característicos de una patología restrictiva.",
      "C. Este paciente tiene una enfermedad obstructiva con respuesta a los broncodilatadores como se observa en el asma",
      "D. El paciente presenta una patología obstructiva sin respuesta significativa a los broncodilatadores."
    ],
    "answer": [
      "D. El paciente presenta una patología obstructiva sin respuesta significativa a los broncodilatadores."
    ],
    "comment": "La espirometría muestra una FVC normal (4,18 L pre-BD [83,9%] y 4,23 L pos-BD [85,1%], descartando un patrón restrictivo, B) con una relación FEV1/FVC claramente disminuida tanto pre-BD (57,41%) como pos-BD (63,82%, <70%), lo que confirma obstrucción persistente al flujo aéreo incompatible con valores normales para la edad (A). Aunque el FEV1 pasa de 2,40 L a 2,73 L (+14,0% y +330 ml, respuesta broncodilatadora parcial en el límite), persiste la limitación obstructiva pos-BD (FEV1/FVC 63,82%) y, en un tabaquista intenso (IPA 40) con bronquitis crónica y disnea de esfuerzo, configura EPOC y no asma (C).",
    "image": "https://raw.githubusercontent.com/Ezeote/medquizz/refs/heads/main/PRACTICAR/MFYC/2P2023/p13-2P2023.png"
  },
  {
    "numb": 14,
    "id": 14,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "Con respecto al diagnóstico clínico en este paciente:",
    "options": [
      "A. Se plantea un enfisema pulmonar.",
      "B. El planteo diagnóstico en este paciente es EPOC estadío II (moderada)",
      "C. La radiografía de tórax no tiene implicancia diagnóstica en este paciente",
      "D. La oximetría de pulso es necesaria para definir el diagnóstico, dada la edad del paciente"
    ],
    "answer": [
      "B. El planteo diagnóstico en este paciente es EPOC estadío II (moderada)"
    ],
    "comment": "En la espirometría de la viñeta se observa un cociente FEV1/FVC pos-BD de 63,82% (<70%, confirma EPOC) con un FEV1 pos-BD de 2,73 L (aproximadamente 67–70% del valor de referencia), valor comprendido entre el 50% y el 79%, lo que clasifica la limitación al flujo aéreo como EPOC estadío II / GOLD 2 (moderada). La opción A es incorrecta: enfisema es un concepto anatomopatológico/imagenológico, no el diagnóstico espirométrico clínico (el paciente además tiene fenotipo de bronquitis crónica). La opción D es incorrecta: la oximetría evalúa oxigenación/gravedad, pero no define el diagnóstico. La opción C es incorrecta: la radiografía de tórax sí tiene implicancia diagnóstica para descartar comorbilidades o diagnósticos diferenciales (neoplasia, insuficiencia cardíaca, neumonía).",
    "image": "https://raw.githubusercontent.com/Ezeote/medquizz/refs/heads/main/PRACTICAR/MFYC/2P2023/p13-2P2023.png",
    "vignetteContext": "Viñeta 4 <br> Paciente de sexo masculino, de 72 años, con AP de HTA crónica en tratamiento con dieta hiposódica, tabaquista (IPA 40) en etapa de precontemplación, bronquitis crónica. El paciente está en seguimiento por disnea de esfuerzo. <br> Concurre a control con resultado de espirometría solicitada por su médico de referencia."
  },
  {
    "numb": 15,
    "id": 15,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "En relación a la valoración de este paciente en las etapas iniciales del diagnóstico:",
    "options": [
      "A. La espirometría permite caracterizar el tipo de lesión, evaluar respuesta al tratamiento, pero no el pronóstico de la enfermedad.",
      "B. El ECG no estaría indicado ya que no presenta síntomas cardiovasculares",
      "C. El valor de FEV1 tiene una buena correlación con la morbimortalidad y la calidad de vida",
      "D. Debe valorarse realizar una gasometría en las etapas iniciales diagnósticas en este paciente dado su edad"
    ],
    "answer": [
      "C. El valor de FEV1 tiene una buena correlación con la morbimortalidad y la calidad de vida"
    ],
    "comment": "El VEF1 es el parámetro espirométrico que mejor se correlaciona con la gravedad, la calidad de vida, las exacerbaciones y la mortalidad en el EPOC; por eso es la base de la clasificación y del pronóstico. La opción A es incorrecta: la espirometría sí aporta información pronóstica (a través del VEF1). La opción B es incorrecta: en la valoración inicial de un EPOC, sobre todo en un hipertenso fumador de 72 años con disnea, el ECG es útil para descartar cardiopatía asociada (y la disnea puede ser de origen cardíaco). La opción D es incorrecta: la gasometría arterial no se solicita de rutina al inicio; se reserva para VEF1 muy bajo (<35-40%), saturación <92%, signos de insuficiencia respiratoria o cor pulmonale, o en las exacerbaciones.",
    "vignetteContext": "Viñeta 4 <br> Paciente de sexo masculino, de 72 años, con AP de HTA crónica en tratamiento con dieta hiposódica, tabaquista (IPA 40) en etapa de precontemplación, bronquitis crónica. El paciente está en seguimiento por disnea de esfuerzo. <br> Concurre a control con resultado de espirometría solicitada por su médico de referencia."
  },
  {
    "numb": 16,
    "id": 16,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "Con respecto al abordaje terapéutico en este paciente: ANULADA",
    "options": [
      "A. El abandono tabáquico no ha demostrado aumentar la expectativa de vida en pacientes añosos.",
      "B. Tanto los broncodilatadores adrenérgicos de acción corta y anticolinérgicos se deben utilizar de igual forma en todos los pacientes.",
      "C. En este paciente se recomienda el tratamiento con glucocorticoides inhalados.",
      "D. El tiotropio no mejora la calidad de vida y la sensación de disnea."
    ],
    "answer": [],
    "comment": "Pregunta ANULADA en el parcial: ninguna opción es claramente correcta. La opción A es falsa: dejar de fumar es la única intervención que enlentece el descenso del VEF1 y mejora la supervivencia, también en adultos mayores. La opción B es falsa: los broncodilatadores se individualizan según los síntomas, la gravedad y la tolerancia. La opción D es falsa: el tiotropio (LAMA) mejora la disnea, la calidad de vida, la función pulmonar y reduce las exacerbaciones. La opción C es discutible: los corticoides inhalados no son de elección en un EPOC moderado sin exacerbaciones frecuentes; se asocian a LABA/LAMA en pacientes con exacerbaciones repetidas o eosinofilia, y por eso la pregunta fue anulada.",
    "vignetteContext": "Viñeta 4 <br> Paciente de sexo masculino, de 72 años, con AP de HTA crónica en tratamiento con dieta hiposódica, tabaquista (IPA 40) en etapa de precontemplación, bronquitis crónica. El paciente está en seguimiento por disnea de esfuerzo. <br> Concurre a control con resultado de espirometría solicitada por su médico de referencia.",
    "isAnulada": true
  },
  {
    "numb": 17,
    "id": 17,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Tabaquismo y cesación tabáquica",
    "question": "Viñeta 5 <br> Juan 65 años, vive con esposa e hijos. AP de cardiopatía isquémica, revascularizado hace 6 años, HTA crónica con mal control. Consulta posterior a alta cardiológica hace 7 días, IAM sin elevación de ST, se realiza cateterismo con colocación de 2 stents liberadores de fármacos. Fumador intenso desde los 15 años, hasta este episodio fumaba entre 30 a 40 cigarros al día. Bronquitis crónica, refiere disnea de esfuerzo CF II-III. <br> Posterior al ingreso hospitalario refiere no querer retomar consumo de tabaco. Mantiene abstinencia, refiere síntomas de ansiedad principalmente en la mañana y tardecita. Extraña el primer cigarro de la mañana que fumaba junto a su esposa en el cuarto, antes de levantarse y luego de comer. <br> Con respecto al modelo de etapas de cambio de Prochaska y Diclemente y las consecuencias en el abordaje:",
    "options": [
      "A. Juan se encuentra en etapa de preparación, en esta consulta no abordará el riesgo de recaídas para no condicionar al paciente.",
      "B. Juan se encuentra en etapa de mantenimiento, tiene bajo riesgo de recaídas ya que refiere no querer retomar consumo.",
      "C. Juan se encuentra en etapa de mantenimiento, en esta consulta no realizará un abordaje ya que logró el objetivo de la cesación.",
      "D. Juan se encuentra en etapa de acción, el objetivo de este momento del proceso es evitar las recaídas."
    ],
    "answer": [
      "D. Juan se encuentra en etapa de acción, el objetivo de este momento del proceso es evitar las recaídas."
    ],
    "comment": "Juan dejó de fumar hace 7 días y mantiene la abstinencia: ya hizo el cambio de conducta, por lo que se encuentra en la etapa de acción (los primeros meses de abstinencia). El mantenimiento se considera luego de aproximadamente 6 meses sin consumo. En esta etapa el riesgo de recaída es máximo (síntomas de abstinencia, ansiedad, estímulos asociados como el primer cigarrillo de la mañana y después de comer), por lo que el abordaje apunta a prevenir la recaída: anticipar situaciones de riesgo, estrategias de afrontamiento, apoyo y valorar tratamiento farmacológico. Las opciones A y B/C son incorrectas por la etapa, y evitar el tema de las recaídas (A) o no abordar nada (C) es inadecuado."
  },
  {
    "numb": 18,
    "id": 18,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Tabaquismo y cesación tabáquica",
    "question": "Con respecto al tipo de dependencia en el consumo de tabaco de este paciente:",
    "options": [
      "A. El deseo de fumar con el mate de la mañana y después de las comidas orienta a una dependencia psicológica.",
      "B. El paciente presenta una alta dependencia psicológica, y baja dependencia física.",
      "C. El paciente presenta una baja dependencia psicológica y alta dependencia física.",
      "D. Preguntar la hora del día en la que el paciente fumaba el 1er cigarrillo no aportaría información útil en este momento."
    ],
    "answer": [
      "A. El deseo de fumar con el mate de la mañana y después de las comidas orienta a una dependencia psicológica."
    ],
    "comment": "El deseo de fumar ligado a rituales y situaciones concretas (el primer cigarrillo de la mañana con su esposa, después de comer) es una expresión de dependencia psicológica y conductual, condicionada por el hábito y el contexto. (La opción menciona el \"mate\", que no aparece en esta viñeta y parece un resto de otra versión de la pregunta, pero el concepto es el mismo.) Las opciones B y C son incorrectas: con un consumo de 30 a 40 cigarrillos por día desde los 15 años y fumando el primero antes de levantarse, la dependencia física también es alta; no se puede decir que sea baja. La opción D es incorrecta: el tiempo hasta el primer cigarrillo de la mañana es uno de los ítems más sensibles del test de Fagerström para medir dependencia física, y sigue siendo útil para orientar el tratamiento.",
    "vignetteContext": "Viñeta 5 <br> Juan 65 años, vive con esposa e hijos. AP de cardiopatía isquémica, revascularizado hace 6 años, HTA crónica con mal control. Consulta posterior a alta cardiológica hace 7 días, IAM sin elevación de ST, se realiza cateterismo con colocación de 2 stents liberadores de fármacos. Fumador intenso desde los 15 años, hasta este episodio fumaba entre 30 a 40 cigarros al día. Bronquitis crónica, refiere disnea de esfuerzo CF II-III. <br> Posterior al ingreso hospitalario refiere no querer retomar consumo de tabaco. Mantiene abstinencia, refiere síntomas de ansiedad principalmente en la mañana y tardecita. Extraña el primer cigarro de la mañana que fumaba junto a su esposa en el cuarto, antes de levantarse y luego de comer."
  },
  {
    "numb": 19,
    "id": 19,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Tabaquismo y cesación tabáquica",
    "question": "Con respecto al tratamiento farmacológico de este usuario:",
    "options": [
      "A. Iniciará en esta consulta terapia de sustitución nicotínica para disminuir los síntomas de abstinencia.",
      "B. Recomienda iniciar tratamiento con diazepam buscando evitar recaídas en el tabaquismo.",
      "C. Se debe valorar la posibilidad de tratamiento farmacológico con Bupropién por ejemplo, a fin de mejorar la tasa de abstinencia al año.",
      "D. No tiene indicación de tratamiento farmacológico ya que no hay evidencia que el tratamiento farmacológico mejore la tasa de cesación."
    ],
    "answer": [
      "C. Se debe valorar la posibilidad de tratamiento farmacológico con Bupropién por ejemplo, a fin de mejorar la tasa de abstinencia al año."
    ],
    "comment": "El tratamiento farmacológico (bupropión, vareniclina, terapia de reemplazo nicotínico) aumenta la tasa de abstinencia a un año en comparación con el placebo, por lo que debe valorarse en este paciente, con alta dependencia y síntomas de abstinencia. Se elige en este caso el bupropión (o la vareniclina) porque el paciente cursa un IAM reciente (7 días): los parches de nicotina se evitan o se usan con precaución en las primeras semanas tras un evento coronario agudo, por lo que la opción A no es la más adecuada. La opción B es incorrecta: las benzodiazepinas no previenen la recaída tabáquica. La opción D es incorrecta: hay evidencia sólida de que el tratamiento farmacológico mejora la cesación.",
    "vignetteContext": "Viñeta 5 <br> Juan 65 años, vive con esposa e hijos. AP de cardiopatía isquémica, revascularizado hace 6 años, HTA crónica con mal control. Consulta posterior a alta cardiológica hace 7 días, IAM sin elevación de ST, se realiza cateterismo con colocación de 2 stents liberadores de fármacos. Fumador intenso desde los 15 años, hasta este episodio fumaba entre 30 a 40 cigarros al día. Bronquitis crónica, refiere disnea de esfuerzo CF II-III. <br> Posterior al ingreso hospitalario refiere no querer retomar consumo de tabaco. Mantiene abstinencia, refiere síntomas de ansiedad principalmente en la mañana y tardecita. Extraña el primer cigarro de la mañana que fumaba junto a su esposa en el cuarto, antes de levantarse y luego de comer."
  },
  {
    "numb": 20,
    "id": 20,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Tabaquismo y cesación tabáquica",
    "question": "¿Cuál de estas afirmaciones es verdadera sobre las enfermedades tabaco dependientes en este paciente?",
    "options": [
      "A. Presenta Enfermedad Pulmonar Obstructiva Crónica (EPOC) y Cardiopatía isquémica.",
      "B. Es portador insuficiencia cardíaca y cardiopatía isquémica.",
      "C. La disnea de esfuerzo y su bronquitis crónica son elementos de sospecha de EPOC.",
      "D. En este paciente la EPOC es la principal enfermedad tabaco dependiente que identificada."
    ],
    "answer": [
      "C. La disnea de esfuerzo y su bronquitis crónica son elementos de sospecha de EPOC."
    ],
    "comment": "Juan tiene cardiopatía isquémica confirmada (IAM, stents, revascularización previa) y, por su tabaquismo intenso, bronquitis crónica y disnea de esfuerzo, existe sospecha de EPOC, que debe confirmarse con espirometría (VEF1/CVF <70% post broncodilatador). Por eso la opción A es incorrecta (afirma EPOC sin confirmación) y la D también (la enfermedad tabaco-dependiente principal ya identificada es la cardiopatía isquémica, no la EPOC, aún no confirmada). La opción B es incorrecta: no hay datos que indiquen insuficiencia cardíaca.",
    "vignetteContext": "Viñeta 5 <br> Juan 65 años, vive con esposa e hijos. AP de cardiopatía isquémica, revascularizado hace 6 años, HTA crónica con mal control. Consulta posterior a alta cardiológica hace 7 días, IAM sin elevación de ST, se realiza cateterismo con colocación de 2 stents liberadores de fármacos. Fumador intenso desde los 15 años, hasta este episodio fumaba entre 30 a 40 cigarros al día. Bronquitis crónica, refiere disnea de esfuerzo CF II-III. <br> Posterior al ingreso hospitalario refiere no querer retomar consumo de tabaco. Mantiene abstinencia, refiere síntomas de ansiedad principalmente en la mañana y tardecita. Extraña el primer cigarro de la mañana que fumaba junto a su esposa en el cuarto, antes de levantarse y luego de comer."
  },
  {
    "numb": 21,
    "id": 21,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Riesgo cardiovascular global y prevención",
    "question": "Viñeta 6 <br> Sofía, 58 años de edad, ingeniera informática, vive sola. Concurre a un control para el carné de salud. Está asintomática. De sus antecedentes se destaca, tabaquismo (IPA 12), sedentarismo y el AF de que su padre sufrió un primer IAM a los 50 años de edad. Del examen físico, IMC 29, PA 135/85 mmHg, perímetro abdominal 101 cm. Viene con paraclinica en la que se observa: glicemia 108 mg/dl, colesterol total 250, cLDL 160, TGL 200. Orina, creatininemia y VDRL sin alteraciones. <br> Ud. decide calcular el riesgo cardiovascular global (RCVG) de Sofía. ¿Cuál de las siguientes afirmaciones es correcta?",
    "options": [
      "A. El RCVG estima la probabilidad de que ella sufra un evento cardiovascular mayor en un período de tiempo dado.",
      "B. El RCVG predice la expectativa de vida del paciente en base a sus factores de riesgo cardiovascular.",
      "C. El RCVG es calculable a través de aplicaciones con base de datos de población Uruguaya.",
      "D. El RCVG en esta paciente es alto debido a su obesidad."
    ],
    "answer": [
      "A. El RCVG estima la probabilidad de que ella sufra un evento cardiovascular mayor en un período de tiempo dado."
    ],
    "comment": "El riesgo cardiovascular global es la probabilidad de presentar un evento cardiovascular (IAM, ACV, muerte cardiovascular) en un período determinado, habitualmente 10 años, en función de la combinación de varios factores de riesgo (edad, sexo, tabaquismo, presión arterial, colesterol, diabetes). La opción B es incorrecta: no predice la expectativa de vida. La opción C es incorrecta: en Uruguay se usan las tablas de la OMS/ISH para la región de las Américas, que no se construyeron con una base de datos de población uruguaya. La opción D es incorrecta: el riesgo global no depende de un único factor; la obesidad influye de forma indirecta (PA, lípidos, glicemia), pero no determina por sí sola que el riesgo sea alto."
  },
  {
    "numb": 22,
    "id": 22,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Riesgo cardiovascular global y prevención",
    "question": "En esta consulta, ¿Cuál debe ser su principal intervención para reducir el riesgo cardiovascular de Sofía?",
    "options": [
      "A. Indicar Ácido Acetil Salicílico 75 mg por día.",
      "B. Indicar atorvastatina 40 mg por día.",
      "C. Realizar un consejo breve para la cesación del tabaquismo.",
      "D. Realizar una interconsulta con nutricionista."
    ],
    "answer": [
      "C. Realizar un consejo breve para la cesación del tabaquismo."
    ],
    "comment": "En una paciente asintomática y en prevención primaria, la intervención con mayor impacto y que debe hacerse en toda consulta es el abordaje del tabaquismo con un consejo breve (preguntar, aconsejar, evaluar disposición, ayudar y acordar seguimiento), ya que es el factor de riesgo modificable más importante y la medida más costo-efectiva. La opción A es incorrecta: el AAS no está indicado en prevención primaria. La opción B es incorrecta: no está indicada la estatina como primera medida; se define según el RCVG calculado y primero se hacen medidas higiénico-dietéticas. La opción D es incorrecta: la interconsulta con nutrición puede ser complementaria, pero no es la principal medida.",
    "vignetteContext": "Viñeta 6 <br> Sofía, 58 años de edad, ingeniera informática, vive sola. Concurre a un control para el carné de salud. Está asintomática. De sus antecedentes se destaca, tabaquismo (IPA 12), sedentarismo y el AF de que su padre sufrió un primer IAM a los 50 años de edad. Del examen físico, IMC 29, PA 135/85 mmHg, perímetro abdominal 101 cm. Viene con paraclinica en la que se observa: glicemia 108 mg/dl, colesterol total 250, cLDL 160, TGL 200. Orina, creatininemia y VDRL sin alteraciones."
  },
  {
    "numb": 23,
    "id": 23,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Cardiopatía isquémica y angina estable",
    "question": "Luego de la consulta previa, que fue hace un mes, Sofía decidió comenzar a realizar caminatas diarias. En los últimos siete días, nota que al subir un repecho tiene una sensación molesta, opresiva, retroesternal, que aparece siempre con ese esfuerzo y cede completamente luego de 10 minutos de descansar; nunca tuvo sintomas en reposo; tampoco disnea, palpitaciones ni síncope. Hoy concurre a una consulta espontánea por este motivo, se encuentra asintomática y el EF no tiene cambios respecto al previo. <br> ¿Cuál es su planteo diagnóstico clínico en esta consulta?",
    "options": [
      "A. Síndrome coronario crónico a forma de un angor estable.",
      "B. Sindrome coronario agudo a forma de una angina inestable.",
      "C. Infarto agudo de miocardio.",
      "D. Vasoespasmo coronario."
    ],
    "answer": [
      "A. Síndrome coronario crónico a forma de un angor estable."
    ],
    "comment": "Se trata de un dolor torácico opresivo retroesternal que aparece siempre con el esfuerzo (subir un repecho), es predecible y reproducible, y cede con el reposo en unos minutos: es una angina típica de esfuerzo estable, es decir, un síndrome coronario crónico. Además, la paciente tiene varios factores de riesgo (tabaquismo, sedentarismo, obesidad, dislipemia, antecedente familiar de cardiopatía isquémica precoz). El síndrome coronario agudo / angina inestable (B) requiere dolor en reposo, de duración prolongada, con aumento de frecuencia, intensidad o disminución del umbral, y no los tiene. El IAM (C) implica dolor prolongado en reposo, y la vasoespasmática (D) suele darse en reposo, de predominio nocturno o matutino. Atención: la angina de reciente comienzo (menos de 1 a 2 meses) puede considerarse de mayor riesgo en algunos esquemas; la clave de la pregunta es la presentación típica y estable.",
    "vignetteContext": "Viñeta 6 <br> Sofía, 58 años de edad, ingeniera informática, vive sola. Concurre a un control para el carné de salud. Está asintomática. De sus antecedentes se destaca, tabaquismo (IPA 12), sedentarismo y el AF de que su padre sufrió un primer IAM a los 50 años de edad. Del examen físico, IMC 29, PA 135/85 mmHg, perímetro abdominal 101 cm. Viene con paraclinica en la que se observa: glicemia 108 mg/dl, colesterol total 250, cLDL 160, TGL 200. Orina, creatininemia y VDRL sin alteraciones."
  },
  {
    "numb": 24,
    "id": 24,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Cardiopatía isquémica y angina estable",
    "question": "En esta consulta, Ud. ¿Qué conducta adopta?",
    "options": [
      "A. Iniciar atorvastatina 40 mg día, ácido acetil salicílico 75 mg día, enalapril 20 mg día y bisoprolol 2.5 mg día, con control evolutivo en unos días.",
      "B. Solicitar un ecocardiograma de estrés con ejercicio dado que la prueba ergométrica graduada tiene más falsos positivos en las mujeres.",
      "C. Trasladar al departamento de emergencia para completar valoración de modo urgente.",
      "D. Interconsulta con cardiología en el Primer Nivel de Atención."
    ],
    "answer": [
      "C. Trasladar al departamento de emergencia para completar valoración de modo urgente."
    ],
    "comment": "",
    "vignetteContext": "Viñeta 6 <br> Sofía, 58 años de edad, ingeniera informática, vive sola. Concurre a un control para el carné de salud. Está asintomática. De sus antecedentes se destaca, tabaquismo (IPA 12), sedentarismo y el AF de que su padre sufrió un primer IAM a los 50 años de edad. Del examen físico, IMC 29, PA 135/85 mmHg, perímetro abdominal 101 cm. Viene con paraclinica en la que se observa: glicemia 108 mg/dl, colesterol total 250, cLDL 160, TGL 200. Orina, creatininemia y VDRL sin alteraciones."
  },
  {
    "numb": 25,
    "id": 25,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Infección del tracto urinario (Cistitis y pielonefritis)",
    "question": "Viñeta 7 <br> María, mujer cisgenero 86 años, jubilada. Soltera, no tuvo hijos. Vive en medio rural. Autoválida. Antecedentes personales de interés: Hipoacusia moderada, usa audifonos, HTA larga data, buen control de cifras. Tratamiento con IECA, Incontinencia urinaria de esfuerzo. <br> Tabaquista, un paquete de tabaco le dura una semana. <br> Consulta en policlínica por: Olor fuerte en la orina. <br> Presenta hace aproximadamente un mes olor fuerte en la orina, que nota algo más oscura que habitualmente. Al interrogatorio relata urgencia miccional, nicturia y una molestia suprapúbica EVA 2/10, de la misma evolución. Niega disuria, fiebre o chuchos de frio. No presenta flujo vaginal. Tránsito digestivo constipada habitual, no náuseas o vómitos. <br> Al examen físico se destaca: <br> Tax 36,2°C FC 76 cpm FR 18 rpm PA 130/70 - IMC 24 Buen aspecto general. El examen físico es normal. <br> Cuál sería su diagnóstico clínico presuntivo:",
    "options": [
      "A. Infección del Tracto Urinario, complicada.",
      "B. Cistitis.",
      "C. Hematuria.",
      "D. Clamidiasis"
    ],
    "answer": [
      "B. Cistitis."
    ],
    "comment": "El cuadro de urgencia miccional, nicturia, molestia suprapúbica leve y cambios en el olor y color de la orina, sin fiebre, sin dolor lumbar y con buen estado general, orienta a una infección urinaria baja: cistitis (en el adulto mayor los síntomas pueden ser más inespecíficos y la disuria puede faltar). No hay datos de infección complicada (A): no hay fiebre, escalofríos, dolor en fosa lumbar, compromiso del estado general, sepsis ni sonda. La hematuria (C) es un signo, no un diagnóstico, y la orina oscura no equivale a hematuria sin confirmarla. La clamidiasis (D) no se plantea: no hay factores de riesgo sexual ni flujo vaginal."
  },
  {
    "numb": 26,
    "id": 26,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Infección del tracto urinario (Cistitis y pielonefritis)",
    "question": "Viñeta 7 <br> María, mujer cisgenero 86 años, jubilada. Soltera, no tuvo hijos. Vive en medio rural. Autoválida. Antecedentes personales de interés: Hipoacusia moderada, usa audifonos, HTA larga data, buen control de cifras. Tratamiento con IECA, Incontinencia urinaria de esfuerzo. <br> Tabaquista, un paquete de tabaco le dura una semana. <br> Consulta en policlínica por: Olor fuerte en la orina. <br> Presenta hace aproximadamente un mes olor fuerte en la orina, que nota algo más oscura que habitualmente. Al interrogatorio relata urgencia miccional, nicturia y una molestia suprapúbica EVA 2/10, de la misma evolución. Niega disuria, fiebre o chuchos de frio. No presenta flujo vaginal. Tránsito digestivo constipada habitual, no náuseas o vómitos. <br> Al examen físico se destaca: <br> Tax 36,2°C FC 76 cpm FR 18 rpm PA 130/70 - IMC 24 Buen aspecto general. El examen físico es normal. <br>Qué factores de riesgo encuentra en María para el planteo de su diagnóstico presuntivo:",
    "options": [
      "A. Edad.",
      "B. Tabaquismo.",
      "C. Incontinencia urinaria.",
      "D. Parejas sexuales múltiples."
    ],
    "answer": [
      "A. Edad."
    ],
    "comment": "En las mujeres mayores, los principales factores de riesgo de infección urinaria son la edad avanzada (hipoestrogenismo posmenopáusico con alteración de la flora vaginal y de la mucosa urogenital, disfunción vesical, comorbilidades) y la incontinencia urinaria (humedad perineal, uso de protectores y contaminación, vaciado vesical incompleto). El tabaquismo (B) no es un factor de riesgo reconocido de cistitis, y las parejas sexuales múltiples (D) no se ajustan al caso (soltera de 86 años) y son un factor de riesgo en mujeres jóvenes sexualmente activas."
  },
  {
    "numb": 27,
    "id": 27,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Infección del tracto urinario (Cistitis y pielonefritis)",
    "question": "Viñeta 7 <br> María, mujer cisgenero 86 años, jubilada. Soltera, no tuvo hijos. Vive en medio rural. Autoválida. Antecedentes personales de interés: Hipoacusia moderada, usa audifonos, HTA larga data, buen control de cifras. Tratamiento con IECA, Incontinencia urinaria de esfuerzo. <br> Tabaquista, un paquete de tabaco le dura una semana. <br> Consulta en policlínica por: Olor fuerte en la orina. <br> Presenta hace aproximadamente un mes olor fuerte en la orina, que nota algo más oscura que habitualmente. Al interrogatorio relata urgencia miccional, nicturia y una molestia suprapúbica EVA 2/10, de la misma evolución. Niega disuria, fiebre o chuchos de frio. No presenta flujo vaginal. Tránsito digestivo constipada habitual, no náuseas o vómitos. <br> Al examen físico se destaca: <br> Tax 36,2°C FC 76 cpm FR 18 rpm PA 130/70 - IMC 24 Buen aspecto general. El examen físico es normal. <br>Para confirmar diagnóstico presuntivo e iniciar tratamiento, su conducta sería:",
    "options": [
      "A. Trasladar a la paciente, para completar valoración con estudio de imagen de urgencia.",
      "B. Urocultivo, esperando resultado del mismo para iniciar tratamiento farmacológico, de corresponder.",
      "C. Solicitar ingreso de la paciente; por los riesgos que presenta no es posible el tratamiento ambulatorio.",
      "D. Solicitar analitica de orina o tira reactiva y urocultivo; empezar tratamiento farmacológico empírico."
    ],
    "answer": [
      "D. Solicitar analitica de orina o tira reactiva y urocultivo; empezar tratamiento farmacológico empírico."
    ],
    "comment": "En una paciente sintomática con cistitis y buen estado general, se confirma con examen de orina o tira reactiva (leucocitos, nitritos) y se toma urocultivo (importante en el adulto mayor por la mayor frecuencia de resistencias), y se inicia tratamiento empírico ambulatorio sin esperar el cultivo, ajustándolo luego según el antibiograma. Esperar el resultado (B) retrasa innecesariamente el tratamiento de una paciente con síntomas. No hay criterios para estudio de imagen urgente (A) ni para internación (C): es autoválida, afebril, hemodinámicamente estable y tolera la vía oral."
  },
  {
    "numb": 28,
    "id": 28,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Infección del tracto urinario (Cistitis y pielonefritis)",
    "question": "Viñeta 7 <br> María, mujer cisgenero 86 años, jubilada. Soltera, no tuvo hijos. Vive en medio rural. Autoválida. Antecedentes personales de interés: Hipoacusia moderada, usa audifonos, HTA larga data, buen control de cifras. Tratamiento con IECA, Incontinencia urinaria de esfuerzo. <br> Tabaquista, un paquete de tabaco le dura una semana. <br> Consulta en policlínica por: Olor fuerte en la orina. <br> Presenta hace aproximadamente un mes olor fuerte en la orina, que nota algo más oscura que habitualmente. Al interrogatorio relata urgencia miccional, nicturia y una molestia suprapúbica EVA 2/10, de la misma evolución. Niega disuria, fiebre o chuchos de frio. No presenta flujo vaginal. Tránsito digestivo constipada habitual, no náuseas o vómitos. <br> Al examen físico se destaca: <br> Tax 36,2°C FC 76 cpm FR 18 rpm PA 130/70 - IMC 24 Buen aspecto general. El examen físico es normal. <br>Pensando en el tratamiento farmacológico con antibióticos:",
    "options": [
      "A. Nitrofurantoina 100 mg via oral cada 6 horas por 5 dias.",
      "B. Ceftriaxona 2 gramos intravenosos al día, por 5 días.",
      "C. Ciprofloxacina 500 mg vía oral cada 12 horas por 10 días.",
      "D. Doxiciclina 100 mg vía oral cada 12 horas por 14 días."
    ],
    "answer": [
      "A. Nitrofurantoina 100 mg via oral cada 6 horas por 5 dias."
    ],
    "comment": "En la cistitis aguda no complicada, el tratamiento empírico de primera línea por vía oral es la nitrofurantoína (100 mg cada 6 horas durante 5 días) o la fosfomicina en dosis única, porque alcanzan altas concentraciones urinarias, tienen baja resistencia y poco impacto en la flora intestinal (se verifica la función renal: se evita con depuración de creatinina muy baja). La ceftriaxona IV (B) y la hospitalización se reservan para infecciones complicadas o pielonefritis. La ciprofloxacina (C) y las quinolonas en general se reservan por su mayor riesgo de efectos adversos (tendinopatía, prolongación del QT, alteraciones neurológicas, sobre todo en el adulto mayor) y por la resistencia; además, 10 días es excesivo. La doxiciclina (D) no es un tratamiento de la cistitis (se usa en infecciones por clamidia)."
  },
  {
    "numb": 29,
    "id": 29,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Gastrointestinal",
    "TEMA": "Dispepsia y síndrome de intestino irritable",
    "question": "La dispepsia se ha definido como el dolor, la molestia o la incomodidad localizados en la parte central del hemiabdomen superior que habitualmente, aunque no siempre, están relacionados con la ingesta. En los términos molestia e incomodidad se integran síntomas como la saciedad precoz, la pesadez posprandial y la sensación urente epigástrica. En relación a conceptos generales sobre esta afectación muy frecuente en la población, señale la opción correcta:",
    "options": [
      "A. Los síntomas de dispepsia afectan al 20-40% de la población occidental, si bien sólo la mitad de las personas que los padecen llega a solicitar ayuda médica por este concepto.",
      "B. En la mayor parte de los estudios se han encontrado diferencias epidemiológicas en función del sexo, con un predominio de 2/1 a favor del sexo femenino.",
      "C. En las últimas décadas su prevalencia ha aumentado significativamente, lo que se explica por el aumento de la tasa de infección por Helicobacter pylori.",
      "D. La asociación con síntomas de otros trastornos digestivos como la Enfermedad por Reflujo Gastro Esofágico oscila en el entorno del 10%."
    ],
    "answer": [
      "A. Los síntomas de dispepsia afectan al 20-40% de la población occidental, si bien sólo la mitad de las personas que los padecen llega a solicitar ayuda médica por este concepto."
    ],
    "comment": "La dispepsia es muy frecuente: los síntomas afectan a entre el 20% y el 40% de la población occidental, aunque solo una parte de los afectados (según el texto del curso, aproximadamente la mitad) consulta al médico por este motivo. La opción B es incorrecta: la mayoría de los estudios no muestra un predominio tan marcado del sexo femenino (como mucho, una leve predominancia). La opción C es incorrecta: la prevalencia se ha mantenido estable, y la infección por H. pylori, de hecho, ha disminuido en las últimas décadas. La opción D es incorrecta: la superposición con la enfermedad por reflujo gastroesofágico y con otros trastornos funcionales digestivos (como el intestino irritable) es mucho mayor que el 10%."
  },
  {
    "numb": 30,
    "id": 30,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Gastrointestinal",
    "TEMA": "Dispepsia y síndrome de intestino irritable",
    "question": "Hasta la fecha, el objetivo básico de las terapias frente a la dispepsia funcional ha sido ayudar al paciente a aceptar, disminuir y convivir con sus síntomas, renunciando a obtener la curación definitiva en la mayor parte de los casos. Sin embargo, se utilizan una serie de fármacos que han demostrado eficacia variable. En relación al tratamiento farmacológico, señale la opción correcta:",
    "options": [
      "A. Los inhibidores de la bomba de protones (IBP) son igual de efectivos que el placebo para reducir sintomas, aún en pacientes con síntomas de dolor epigástrico y que asocien algún componente de refujo gastroesofágico.",
      "B. Los IBP son efectivos para tratar pacientes en los que predominan síntomas de tipo distrés posprandial o clasificados como dispepsia no específica.",
      "C. El uso de proquinéticos a largo plazo, como la metoclopramida, se gsocia a múltiples efectos secundarios, especialmente sobre el sistema nervioso central.",
      "D. La erradicación del H. pylori es un recurso terapéutico costo/beneficio eficiente; se establece que tratando a 4 pacientes dispépticos se consigue la curación de 1 de ellos."
    ],
    "answer": [
      "C. El uso de proquinéticos a largo plazo, como la metoclopramida, se gsocia a múltiples efectos secundarios, especialmente sobre el sistema nervioso central."
    ],
    "comment": "La metoclopramida (antagonista dopaminérgico) tiene efectos adversos neurológicos importantes, sobre todo con el uso prolongado: síntomas extrapiramidales, distonías, parkinsonismo, discinesia tardía, somnolencia y depresión; por eso se limita su uso a periodos cortos. La opción A es incorrecta: los IBP son más eficaces que el placebo, sobre todo en la dispepsia con dolor epigástrico o con componente de reflujo. La opción B es incorrecta: la eficacia de los IBP es mayor en el síndrome de dolor epigástrico y no en el distrés posprandial. La opción D es incorrecta: la erradicación de H. pylori es costo-efectiva, pero el número necesario a tratar es de aproximadamente 14 pacientes para curar a 1 (no 4)."
  },
  {
    "numb": 31,
    "id": 31,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Comunicación de malas noticias",
    "question": "José 78 años, trabajador rural, concurre a la policlínica de oncología acompañado por dos de sus hijos. El paciente al comienzo se negaba, luego de algunas estrategias por parte de la familia lograron que concurrieron al centro de salud. (El médico de la zona rural en la que vive sugirió consulta en el hospital en Montevideo). Desde hace varios meses ha presentado síntomas que orientan a pensar que se trata de un CBP. Los hijos se muestran preocupados ya que en la tomografía que le realizaron se observa una gran masa en el pulmón derecho. El médico los orientó a que “esto no es bueno”. Mientras el médico sale a hablar con la secretaria del servicio para coordinar estudios uno de los hijos sale y le dice “no le comunique a mi padre el diagnóstico” Digale lo primero que se le ocurra, pero no que es cáncer ...no lo va a tolerar. <br> Según el protocolo EPICEE ¿cuál es la primera medida que debe realizar el médico ante la solicitud del hijo?",
    "options": [
      "A. Derivar al paciente a la consulta con el psiquiatra para indagar ideas de muerte.",
      "B. Respetar la decisión del hijo y proponer una reunión familiar.",
      "C. Indagar la percepción del paciente sobre la situación clínica actual.",
      "D. Acordar con los hijos cual es la mejor estrategia a seguir"
    ],
    "answer": [
      "C. Indagar la percepción del paciente sobre la situación clínica actual."
    ],
    "comment": "En el protocolo EPICEE (Entorno, Percepción, Invitación, Conocimiento, Emoción/Empatía, Estrategia y resumen), una vez asegurado el entorno, el primer paso es explorar qué sabe y qué percibe el paciente de su enfermedad, y luego cuánto desea saber. José es un adulto autónomo con derecho a ser informado (o a decidir no saber, si así lo expresa). La petición del hijo no puede reemplazar su voluntad, y ocultar el diagnóstico (pacto de silencio) deteriora la confianza y le quita la posibilidad de decidir sobre su tratamiento. Por eso, las opciones B y D (acordar con la familia lo que se le dirá) son incorrectas, y la A es incorrecta porque no hay indicios que justifiquen derivar a psiquiatría. Se puede acoger la preocupación del hijo y trabajar con la familia, pero siempre a partir de lo que el paciente quiere saber."
  },
  {
    "numb": 32,
    "id": 32,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Comunicación de malas noticias",
    "question": "El EPICEE (nemotecnia) es una herramienta que favorece la comunicación de malas noticias. La tercera de las E qué término sugiere?",
    "options": [
      "A. Estrategia",
      "B. Empatía",
      "C. Entorno",
      "D. Emoción"
    ],
    "answer": [
      "A. Estrategia"
    ],
    "comment": "EPICEE son las iniciales de los pasos del protocolo: Entorno (primera E), Percepción, Invitación, Conocimiento, Emoción/Empatía (segunda E) y Estrategia y resumen (tercera E). Por lo tanto, la tercera E corresponde a Estrategia: es el cierre de la entrevista, donde se resume lo hablado, se acuerdan los pasos a seguir y se planifica el seguimiento. Entorno (C) es la primera E, y Empatía/Emoción (B y D) corresponden a la segunda."
  },
  {
    "numb": 33,
    "id": 33,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Comunicación terapéutica y en el ámbito quirúrgico",
    "question": "La comunicación en el ámbito quirúrgico adquiere un rol clave ya que incide en la atención del paciente y sus resultados asistenciales. Sánchez et al (2013) desarrolla una investigación al respecto y plantea que los resultados demuestran que una buena comunicación inter equipos reduce las siguientes variables. Identifica ¿cuál de estas variables se incluye de forma explícita en la investigación?",
    "options": [
      "A. La morbimortalidad",
      "B. Los errores del médico",
      "C. La eficacia terapéutica",
      "D. La mala relación MP"
    ],
    "answer": [
      "A. La morbimortalidad"
    ],
    "comment": "El estudio de Sánchez y colaboradores (Rev Colomb Cir, 2013) caracterizó los patrones y los errores de comunicación en las salas de cirugía y concluyó que mejorar la comunicación entre los miembros del equipo podría disminuir los efectos sobre la morbimortalidad que generan estas fallas. Por eso la variable que se menciona de forma explícita es la morbimortalidad. Los errores de comunicación son el objeto de estudio y no «errores del médico» en general; la eficacia terapéutica y la relación médico-paciente no son las variables evaluadas."
  },
  {
    "numb": 34,
    "id": 34,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Comunicación de malas noticias",
    "question": "¿Cuál de estas acciones debería implementarse a la hora de dar una mala noticia a un paciente en una etapa pre quirúrgica?",
    "options": [
      "A. informar, chequeando que el paciente va comprendiendo",
      "B. esperar a que el paciente pregunte para brindar información",
      "C. brindar la noticia luego de que el paciente fue asistido por salud mental.",
      "D. comunicar al familiar acompañante sobre la situación clínica"
    ],
    "answer": [
      "A. informar, chequeando que el paciente va comprendiendo"
    ],
    "comment": "Al comunicar una mala noticia el médico debe dar la información de forma gradual, con lenguaje claro y sin tecnicismos, y verificar periódicamente que el paciente comprende y qué emociones tiene, permitiendo preguntas (comunicación bidireccional). La opción B es incorrecta: esperar a que pregunte deja al paciente sin información, y muchos pacientes no se animan a preguntar. La opción C es incorrecta: no es necesario derivar a salud mental antes de dar una noticia; el paciente tiene derecho a ser informado por su médico, y se pide apoyo si se detecta necesidad. La opción D es incorrecta: informar primero al familiar vulnera la autonomía y la confidencialidad; la información debe darse al paciente y a los acompañantes que él autorice."
  },
  {
    "numb": 35,
    "id": 35,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Toma de decisiones compartidas",
    "question": "Identifica los tres componentes directos que se ponen en juego en la Toma de Decisiones Compartidas.",
    "options": [
      "A. Sistema de salud, relación Médico -Paciente, formación académica",
      "B. Contexto, preferencias del paciente, evidencia cientifica",
      "C. Institución sanitaria, calidad asistencial, valores personales del médico",
      "D. Calidad asistencial, políticas sanitarias, decisiones médicas"
    ],
    "answer": [
      "B. Contexto, preferencias del paciente, evidencia cientifica"
    ],
    "comment": "La toma de decisiones compartidas integra la mejor evidencia científica disponible, las preferencias y valores del paciente y el contexto clínico y social (situación del paciente, recursos, experiencia del profesional). El paciente y el médico deliberan juntos para elegir la opción más adecuada. Las otras opciones mezclan elementos del sistema de salud, de la institución o de las políticas sanitarias, que son factores indirectos o del entorno y no los componentes directos de la decisión; tampoco los valores personales del médico deben imponerse sobre los del paciente."
  },
  {
    "numb": 36,
    "id": 36,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "La visita domiciliaria constituye una herramienta para el abordaje familiar. ¿Qué objetivo tiene abordar a la familia como unidad de atención?",
    "options": [
      "A. Prevenir enfermedades de todo el grupo familiar.",
      "B. Búsqueda de soluciones familiares a problemáticas individuales",
      "C. Definir estrategias integrales promotoras de salud.",
      "D. Mejorar la salud del integrante que consulta."
    ],
    "answer": [
      "C. Definir estrategias integrales promotoras de salud."
    ],
    "comment": "Abordar a la familia como unidad de atención permite conocer su estructura, funcionamiento, recursos, riesgos y entorno (en el domicilio se observa el contexto real), y a partir de eso definir estrategias integrales de promoción de la salud, prevención y cuidado que involucren a todo el grupo, más allá del integrante que consulta. Las demás opciones son más acotadas: la prevención (A) es solo una parte, el foco exclusivo en el integrante que consulta (D) corresponde al abordaje individual, y la opción B describe un uso de la familia como recurso para resolver problemas individuales, pero no es el objetivo del enfoque familiar como unidad de atención."
  },
  {
    "numb": 37,
    "id": 37,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Migración y salud mental",
    "question": "La migración implica un proceso de cambios que conlleva duelos que a su vez hacen posible la reestructuración de la familia, ¿cuándo se desencadenan estos duelos?",
    "options": [
      "A. Al percibirse la hostilidad de la nueva cultura.",
      "B. Al perderse algo significativo para el sujeto.",
      "C. Al confundirse el marco legal aparejado al cambio.",
      "D. Al producirse el fallecimiento de un familiar."
    ],
    "answer": [
      "B. Al perderse algo significativo para el sujeto."
    ],
    "comment": "El duelo es la reacción psicológica ante la pérdida de algo o alguien significativo para la persona, y no se limita a la muerte. En la migración se pierden vínculos, el lugar de origen, la lengua, la cultura, las costumbres, el estatus y los roles (duelos migratorios: por la familia y los amigos, la lengua, la cultura, la tierra, el estatus social y la seguridad física). Por eso los duelos se desencadenan al perderse algo significativo. La hostilidad de la nueva cultura (A) o la confusión legal (C) pueden ser factores de estrés, pero no son la condición que desencadena un duelo, y el fallecimiento de un familiar (D) es solo un tipo de pérdida."
  },
  {
    "numb": 38,
    "id": 38,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Adulto mayor (maltrato y suicidio)",
    "question": "Con respecto al suicidio en la vejez, en la bibliografía se hace referencia a que esta etapa constituye, a nivel mundial y nacional, el fragmento de población con mayor velocidad de crecimiento. ¿Cuál es el incremento de suicidios que se estima para esta etapa vital para el año 2040?",
    "options": [
      "A. 25%",
      "B. 50%",
      "C. 75%",
      "D. 100%"
    ],
    "answer": [
      "D. 100%"
    ],
    "comment": ""
  },
  {
    "numb": 39,
    "id": 39,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "Las sustancias psicoactivas o drogas son susceptibles de generar Tolerancia y Dependencia ¿A qué hace referencia el término Tolerancia?",
    "options": [
      "A. A la forma en que cada organismo se adapta al uso repetido de una determinada sustancia.",
      "B. Al modo en que una sustancia adquiere un lugar central en la vida de la persona",
      "C. A la pauta de conducta que hace que un sujeto consuma de forma esporádica.",
      "D. A un consumo problemático que no afecta la vida social del sujeto que consume."
    ],
    "answer": [
      "A. A la forma en que cada organismo se adapta al uso repetido de una determinada sustancia."
    ],
    "comment": "La tolerancia es la adaptación del organismo al uso repetido de una sustancia, de modo que se necesitan dosis cada vez mayores para obtener el mismo efecto (o el mismo efecto con la misma dosis disminuye). Es un fenómeno fisiológico distinto de la dependencia. La opción B describe la dependencia (la sustancia adquiere un lugar central en la vida de la persona). La opción C describe un consumo esporádico, y la opción D no define la tolerancia (y un consumo problemático por definición suele afectar la vida social)."
  },
  {
    "numb": 1,
    "id": 40,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 1 </br> Una mujer de 28 años consulta en el centro de salud por la presencia de una lesión genital indolora de una semana de evolución. Al interrogatorio, refiere haber tenido relaciones sexuales sin protección con una nueva pareja hace aproximadamente un mes. No presenta otros síntomas acompañantes. Al examen físico, se observa una úlcera de bordes bien definidos; base limpia y no exudativa, localizada en el labio mayor derecho. No se palpan adenopatías inguinales dolorosas. La paciente no tiene antecedentes médicos relevantes.  </br> ¿Cuál es el diagnóstico más probable de la paciente?",
    "options": [
      "a.\tHerpes genital",
      "b.\tSifilis primaria",
      "c.\tLinfogranuloma venéreo",
      "d.\tChancroide"
    ],
    "answer": [
      "b.\tSifilis primaria"
    ],
    "comment": "Úlcera genital única, indolora, de bordes bien definidos y base limpia, con período de incubación compatible (~3 semanas, rango 10-90 días) y sin adenopatías dolorosas: es el chancro sifilítico de la sífilis primaria. El herpes genital produce vesículas agrupadas y úlceras dolorosas; el chancroide (H. ducreyi) causa úlcera dolorosa, de bordes irregulares y base sucia con adenopatía inguinal dolorosa; el linfogranuloma venéreo suele ser una lesión transitoria y pasa a una adenopatía inguinal marcada (bubón)."
  },
  {
    "numb": 2,
    "id": 41,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 1 </br> Una mujer de 28 años consulta en el centro de salud por la presencia de una lesión genital indolora de una semana de evolución. Al interrogatorio, refiere haber tenido relaciones sexuales sin protección con una nueva pareja hace aproximadamente un mes. No presenta otros síntomas acompañantes. Al examen físico, se observa una úlcera de bordes bien definidos; base limpia y no exudativa, localizada en el labio mayor derecho. No se palpan adenopatías inguinales dolorosas. La paciente no tiene antecedentes médicos relevantes.  </br> ¿Cuál/cuáles de los siguientes estudios confirma el diagnóstico?",
    "options": [
      "a.\tCultivo en medio especial",
      "b.\tPrueba de amplificación de ácidos nucleicos",
      "c.\tPruebas serológicas no treponémicas y treponémicas",
      "d.\tTinción de Gram"
    ],
    "answer": [
      "c.\tPruebas serológicas no treponémicas y treponémicas"
    ],
    "comment": "El Treponema pallidum no se cultiva en medios habituales ni se tiñe con Gram. El diagnóstico se confirma combinando una prueba no treponémica (VDRL/RPR, inespecífica, sirve para cribado y seguimiento) con una treponémica (FTA-Abs, TPPA, EIA/quimioluminiscencia, específica). Con ambas reactivas se confirma el diagnóstico. La PCR es útil para herpes, clamidia o gonococo, no es el método confirmatorio de rutina en sífilis."
  },
  {
    "numb": 3,
    "id": 42,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 1 </br> Una mujer de 28 años consulta en el centro de salud por la presencia de una lesión genital indolora de una semana de evolución. Al interrogatorio, refiere haber tenido relaciones sexuales sin protección con una nueva pareja hace aproximadamente un mes. No presenta otros síntomas acompañantes. Al examen físico, se observa una úlcera de bordes bien definidos; base limpia y no exudativa, localizada en el labio mayor derecho. No se palpan adenopatías inguinales dolorosas. La paciente no tiene antecedentes médicos relevantes.  </br> ¿Qué prueba inicial se recomienda realizar para diagnosticar en el primer nivel de atención?",
    "options": [
      "a.\tVenereal Desease Research Laboratory (VDRL) o Reagina Plasmática Rápida  (RPR)",
      "b.\tReacción de las Polimerasas en Cadena (PCR)",
      "c.\tBiopsia de la lesión",
      "d.\tExudado vaginal"
    ],
    "answer": [
      "a.\tVenereal Desease Research Laboratory (VDRL) o Reagina Plasmática Rápida  (RPR)"
    ],
    "comment": "En el primer nivel de atención la prueba inicial es una no treponémica (VDRL o RPR): es accesible, económica, rápida y cuantificable (títulos), lo que además permite el seguimiento posterior. Luego se confirma con una treponémica. No se requiere biopsia ni PCR de rutina, y el exudado vaginal no aporta al diagnóstico de sífilis."
  },
  {
    "numb": 4,
    "id": 43,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 1 </br> Una mujer de 28 años consulta en el centro de salud por la presencia de una lesión genital indolora de una semana de evolución. Al interrogatorio, refiere haber tenido relaciones sexuales sin protección con una nueva pareja hace aproximadamente un mes. No presenta otros síntomas acompañantes. Al examen físico, se observa una úlcera de bordes bien definidos; base limpia y no exudativa, localizada en el labio mayor derecho. No se palpan adenopatías inguinales dolorosas. La paciente no tiene antecedentes médicos relevantes.  </br> ¿Cuál es el tratamiento de elección para este cuadro?",
    "options": [
      "a.\tAzitromicina 1 g VO dosis única",
      "b.\tCeftriaxona 250 mg IM dosis única",
      "c.\tPenicilina G benzatínica 2.4 millones de unidades IM dosis única",
      "d.\tPenicilina G benzatínica 2.4 millones de unidades IM 3 dosis, una por semana"
    ],
    "answer": [
      "c.\tPenicilina G benzatínica 2.4 millones de unidades IM dosis única"
    ],
    "comment": "La sífilis primaria (como la secundaria y la latente precoz, <1 año) se trata con penicilina G benzatínica 2,4 millones UI IM en dosis única. El esquema de 3 dosis semanales corresponde a la sífilis latente tardía o de duración desconocida y a la terciaria sin compromiso neurológico. Azitromicina no se recomienda por resistencia, y ceftriaxona 250 mg IM es el tratamiento de la gonorrea."
  },
  {
    "numb": 5,
    "id": 44,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 1 </br> Una mujer de 28 años consulta en el centro de salud por la presencia de una lesión genital indolora de una semana de evolución. Al interrogatorio, refiere haber tenido relaciones sexuales sin protección con una nueva pareja hace aproximadamente un mes. No presenta otros síntomas acompañantes. Al examen físico, se observa una úlcera de bordes bien definidos; base limpia y no exudativa, localizada en el labio mayor derecho. No se palpan adenopatías inguinales dolorosas. La paciente no tiene antecedentes médicos relevantes.  </br> ¿Cuál es la principal característica de la lesión típica en esta etapa?",
    "options": [
      "a.\tLesión dolorosa con bordes irregulares",
      "b.\tÚlcera indolora de bordes definidos y base limpia",
      "c.\tVesículas agrupadas en racimos",
      "d.\tPlacas eritematoescamosas"
    ],
    "answer": [
      "b.\tÚlcera indolora de bordes definidos y base limpia"
    ],
    "comment": "El chancro de la sífilis primaria es típicamente único, indoloro, de bordes bien definidos, base limpia e indurada, y suele acompañarse de adenopatías regionales no dolorosas. Cura espontáneamente en 3-6 semanas, aunque la enfermedad persiste. La lesión dolorosa de bordes irregulares sugiere chancroide, las vesículas agrupadas herpes, y las placas eritematoescamosas se asocian a otras entidades (p. ej. psoriasis; en sífilis secundaria hay lesiones máculo-papulosas, incluso palmoplantares)."
  },
  {
    "numb": 6,
    "id": 45,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 1 </br> Una mujer de 28 años consulta en el centro de salud por la presencia de una lesión genital indolora de una semana de evolución. Al interrogatorio, refiere haber tenido relaciones sexuales sin protección con una nueva pareja hace aproximadamente un mes. No presenta otros síntomas acompañantes. Al examen físico, se observa una úlcera de bordes bien definidos; base limpia y no exudativa, localizada en el labio mayor derecho. No se palpan adenopatías inguinales dolorosas. La paciente no tiene antecedentes médicos relevantes.  </br> ¿Cuál es el seguimiento necesario después del tratamiento de esta enfermedad?",
    "options": [
      "a.\tEvaluación mensual con pruebas treponémicas",
      "b.\tControl con VDRL 0 RPR a los 3, 6 y 12 meses",
      "c.\tControl con VDRL o RPR a los 2, 4 y 6 meses",
      "d.\tControl anual con pruebas no treponémicas"
    ],
    "answer": [
      "b.\tControl con VDRL 0 RPR a los 3, 6 y 12 meses"
    ],
    "comment": "El seguimiento se hace con pruebas no treponémicas cuantitativas (VDRL/RPR) a los 3, 6 y 12 meses, porque los títulos reflejan la actividad de la enfermedad. Se espera una caída de 4 veces el título (dos diluciones) dentro de los 6-12 meses. Las pruebas treponémicas permanecen reactivas de por vida en la mayoría de los pacientes, por lo que no sirven para el control de respuesta."
  },
  {
    "numb": 7,
    "id": 46,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Litiasis renal y cólico nefrítico",
    "question": "VIÑETA 2 </br> Julia, una mujer de 30 años, consulta en la policlínica por presentar fiebre de 38,5 °C, dolor lumbar derecho de moderada intensidad y sensación de malestar general desde hace dos días. Niega vómitos, pero siente náuseas ocasionales.  </br> No tiene antecedentes de enfermedades renales, aunque sí recuerda haber tenido un episodio de cistitis hace 3 meses, tratado con antibióticos orales y buena evolución. No refiere alergias conocidas y no está embarazada. Desconoce enfermedades crónicas no transmisibles (ECNT), no es fumadora. No se realiza controles en salud ni tiene médico de referencia.  </br> Al examen físico, se observa febril, con dolor a la palpación en el ángulo costovertebral derecho. No hay otras alteraciones significativas.  </br> ¿Cuál es el diagnóstico más probable en esta paciente?",
    "options": [
      "a.\tCistitis aguda complicada",
      "b.\tPielonefritis aguda",
      "c.\tLitiasis renal",
      "d.\tEnfermedad Inflamatoria Pélvica"
    ],
    "answer": [
      "b.\tPielonefritis aguda"
    ],
    "comment": "Fiebre, dolor lumbar unilateral, malestar general, náuseas y puño-percusión lumbar positiva (dolor en ángulo costovertebral) configuran el síndrome de infección urinaria alta: pielonefritis aguda. La cistitis se limita a síntomas bajos (disuria, polaquiuria, urgencia) sin fiebre ni dolor lumbar. La litiasis cursa con cólico renal y no necesariamente fiebre, y la EPI da dolor hipogástrico, flujo y dolor a la movilización cervical."
  },
  {
    "numb": 8,
    "id": 47,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Litiasis renal y cólico nefrítico",
    "question": "VIÑETA 2 </br> Julia, una mujer de 30 años, consulta en la policlínica por presentar fiebre de 38,5 °C, dolor lumbar derecho de moderada intensidad y sensación de malestar general desde hace dos días. Niega vómitos, pero siente náuseas ocasionales.  </br> No tiene antecedentes de enfermedades renales, aunque sí recuerda haber tenido un episodio de cistitis hace 3 meses, tratado con antibióticos orales y buena evolución. No refiere alergias conocidas y no está embarazada. Desconoce enfermedades crónicas no transmisibles (ECNT), no es fumadora. No se realiza controles en salud ni tiene médico de referencia.  </br> Al examen físico, se observa febril, con dolor a la palpación en el ángulo costovertebral derecho. No hay otras alteraciones significativas.  </br> ¿Cuál es el examen paraclínico inicial que mejor orienta al diagnóstico?",
    "options": [
      "a.\tHemograma completo",
      "b.\tEcografía renal",
      "c.\tExamen de Orina con Urocultivo",
      "d.\tVES y PCR"
    ],
    "answer": [
      "c.\tExamen de Orina con Urocultivo"
    ],
    "comment": "El estudio inicial es el examen de orina (piuria, bacteriuria, nitritos, leucocituria) junto con urocultivo, que identifica el germen y su sensibilidad y se toma antes de iniciar antibióticos. El hemograma y los reactantes de fase aguda (VES, PCR) son inespecíficos, y la ecografía renal se reserva para sospecha de complicación u obstrucción (mala evolución, litiasis, sepsis), no es el estudio inicial."
  },
  {
    "numb": 9,
    "id": 48,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Infección del tracto urinario (Cistitis y pielonefritis)",
    "question": "VIÑETA 2 </br> Julia, una mujer de 30 años, consulta en la policlínica por presentar fiebre de 38,5 °C, dolor lumbar derecho de moderada intensidad y sensación de malestar general desde hace dos días. Niega vómitos, pero siente náuseas ocasionales.  </br> No tiene antecedentes de enfermedades renales, aunque sí recuerda haber tenido un episodio de cistitis hace 3 meses, tratado con antibióticos orales y buena evolución. No refiere alergias conocidas y no está embarazada. Desconoce enfermedades crónicas no transmisibles (ECNT), no es fumadora. No se realiza controles en salud ni tiene médico de referencia.  </br> Al examen físico, se observa febril, con dolor a la palpación en el ángulo costovertebral derecho. No hay otras alteraciones significativas.  </br> ¿Cuál de las siguientes opciones es un tratamiento empírico adecuado para esta paciente?",
    "options": [
      "a.\tCiprofloxacino oral 500 mg cada 12 h x 5 días",
      "b.\tCeftriaxona 1 g IM más Cefuroxima axetil 500 mg VO cada 8 hs x 7 días",
      "c.\tClindamicina 500 mg cada 8h x 7 días",
      "d.\tAmoxicilina/ácido clavulánico 875 mg /125 mg vo c/12h x 10 días"
    ],
    "answer": [
      "b.\tCeftriaxona 1 g IM más Cefuroxima axetil 500 mg VO cada 8 hs x 7 días"
    ],
    "comment": "Mujer joven, sin criterios de gravedad ni embarazo, con pielonefritis: se puede tratar ambulatoriamente con una dosis inicial parenteral de cefalosporina de tercera generación (ceftriaxona 1 g IM) seguida de una cefalosporina oral (cefuroxima) hasta completar 7 días. Las quinolonas no se recomiendan como empírico por la resistencia de E. coli, la clindamicina no cubre gramnegativos y la amoxicilina/clavulánico tiene menor eficacia y cobertura para pielonefritis."
  },
  {
    "numb": 10,
    "id": 49,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Infección del tracto urinario (Cistitis y pielonefritis)",
    "question": "VIÑETA 2 </br> Julia, una mujer de 30 años, consulta en la policlínica por presentar fiebre de 38,5 °C, dolor lumbar derecho de moderada intensidad y sensación de malestar general desde hace dos días. Niega vómitos, pero siente náuseas ocasionales.  </br> No tiene antecedentes de enfermedades renales, aunque sí recuerda haber tenido un episodio de cistitis hace 3 meses, tratado con antibióticos orales y buena evolución. No refiere alergias conocidas y no está embarazada. Desconoce enfermedades crónicas no transmisibles (ECNT), no es fumadora. No se realiza controles en salud ni tiene médico de referencia.  </br> Al examen físico, se observa febril, con dolor a la palpación en el ángulo costovertebral derecho. No hay otras alteraciones significativas.  </br> ¿Cuál es una posible complicación cuando este cuadro no se trata?",
    "options": [
      "a.\tInsuficiencia cardíaca",
      "b.\tAbsceso renal",
      "c.\tPerforación intestinal",
      "d.\tTrombosis venosa profunda"
    ],
    "answer": [
      "b.\tAbsceso renal"
    ],
    "comment": "La pielonefritis no tratada o mal tratada puede complicarse con absceso renal o perinefrético, pielonefritis enfisematosa, sepsis/shock séptico y, a largo plazo, cicatrices renales y daño renal crónico. No se relaciona con insuficiencia cardíaca, perforación intestinal ni trombosis venosa profunda."
  },
  {
    "numb": 11,
    "id": 50,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Gastrointestinal",
    "TEMA": "Dispepsia y síndrome de intestino irritable",
    "question": "VIÑETA 4 </br> Lucía, de 34 años, consulta por síntomas recurrentes de dolor abdominal tipo cólico, localizado en el abdomen inferior, asociado con episodios alternantes de diarrea y constipación, a predominio de la primera. Refiere que los síntomas se han intensificado en los últimos seis meses, afectando su capacidad para trabajar y realizar actividades cotidianas. Ha consultado en varias ocasiones en el servicio de urgencias y en el primer nivel de atención, donde se le han realizado exámenes básicos, que han resultado normales.  </br> Lucía expresa frustración, ya que los tratamientos indicados hasta ahora, como antiespasmódicos y cambios dietéticos, no han sido efectivos. Menciona que algunos médicos han insinuado que sus síntomas podrían ser “nervios“ o “quejas psicológicas“, lo que le genera angustia. Solicita una evaluación más completa porque siente que su calidad de vida está deteriorada.  </br> Al examen físico, presenta sensibilidad difusa en el abdomen inferior, sin signos de irritación peritoneal. No se evidencian hallazgos patológicos significativos. </br>Según los criterios de Roma IV, ¿qué característica es clave para el diagnóstico de síndrome de intestino irritable (SII)?",
    "options": [
      "a.\tDolor abdominal recurrente relacionado con la defecación",
      "b.\tPérdida de peso significativa",
      "c.\tSangrado rectal persistente",
      "d.\tSíntomas relacionados a situaciones estresantes"
    ],
    "answer": [
      "b.\tPérdida de peso significativa"
    ],
    "comment": "ATENCIÓN: la clave de respuesta cargada (b) parece incorrecta. Según Roma IV, el criterio clave del SII es el dolor abdominal recurrente, al menos 1 día por semana en los últimos 3 meses (con inicio de síntomas ≥6 meses antes), asociado a dos o más de: relación con la defecación, cambio en la frecuencia de las deposiciones o cambio en la forma (consistencia) de las heces; es decir, la opción a. La pérdida de peso significativa y el sangrado rectal son signos de alarma que obligan a descartar organicidad, no criterios diagnósticos de SII. Los síntomas ligados al estrés son frecuentes pero no forman parte de los criterios."
  },
  {
    "numb": 17,
    "id": 51,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Gastrointestinal",
    "TEMA": "Dispepsia y síndrome de intestino irritable",
    "question": "VIÑETA 4 </br> Lucía, de 34 años, consulta por síntomas recurrentes de dolor abdominal tipo cólico, localizado en el abdomen inferior, asociado con episodios alternantes de diarrea y constipación, a predominio de la primera. Refiere que los síntomas se han intensificado en los últimos seis meses, afectando su capacidad para trabajar y realizar actividades cotidianas. Ha consultado en varias ocasiones en el servicio de urgencias y en el primer nivel de atención, donde se le han realizado exámenes básicos, que han resultado normales.  </br> Lucía expresa frustración, ya que los tratamientos indicados hasta ahora, como antiespasmódicos y cambios dietéticos, no han sido efectivos. Menciona que algunos médicos han insinuado que sus síntomas podrían ser “nervios“ o “quejas psicológicas“, lo que le genera angustia. Solicita una evaluación más completa porque siente que su calidad de vida está deteriorada.  </br> Al examen físico, presenta sensibilidad difusa en el abdomen inferior, sin signos de irritación peritoneal. No se evidencian hallazgos patológicos significativos. </br>¿Cuál de los siguientes es un signo de alarma que indicaría la necesidad de estudios adicionales?",
    "options": [
      "a.\tInicio de los síntomas antes de los 50 años",
      "b.\tAsociación de los síntomas con estrés emocional",
      "c.\tEnterorragia o pérdida de peso inexplicada",
      "d.\tDolor abdominal que mejora después de la defecación"
    ],
    "answer": [
      "c.\tEnterorragia o pérdida de peso inexplicada"
    ],
    "comment": "Los signos de alarma (que sugieren organicidad y justifican estudios como colonoscopía y paraclínica ampliada) incluyen: sangrado digestivo (enterorragia), pérdida de peso inexplicada, anemia, fiebre, masa abdominal, síntomas nocturnos, inicio después de los 50 años y antecedentes familiares de cáncer colorrectal, enfermedad inflamatoria intestinal o celiaquía. El inicio antes de los 50 años, la relación con el estrés y la mejoría del dolor tras defecar son, por el contrario, característicos del SII."
  },
  {
    "numb": 18,
    "id": 52,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Gastrointestinal",
    "TEMA": "Dispepsia y síndrome de intestino irritable",
    "question": "VIÑETA 4 </br> Lucía, de 34 años, consulta por síntomas recurrentes de dolor abdominal tipo cólico, localizado en el abdomen inferior, asociado con episodios alternantes de diarrea y constipación, a predominio de la primera. Refiere que los síntomas se han intensificado en los últimos seis meses, afectando su capacidad para trabajar y realizar actividades cotidianas. Ha consultado en varias ocasiones en el servicio de urgencias y en el primer nivel de atención, donde se le han realizado exámenes básicos, que han resultado normales.  </br> Lucía expresa frustración, ya que los tratamientos indicados hasta ahora, como antiespasmódicos y cambios dietéticos, no han sido efectivos. Menciona que algunos médicos han insinuado que sus síntomas podrían ser “nervios“ o “quejas psicológicas“, lo que le genera angustia. Solicita una evaluación más completa porque siente que su calidad de vida está deteriorada.  </br> Al examen físico, presenta sensibilidad difusa en el abdomen inferior, sin signos de irritación peritoneal. No se evidencian hallazgos patológicos significativos. </br>¿Cuál de las siguientes opciones sería un tratamiento inicial adecuado para Lucía?",
    "options": [
      "a. Loperamida",
      "b.\tAzitromicina",
      "c.\tMetronidazol",
      "d.\tSuero de rehidratación oral"
    ],
    "answer": [
      "a. Loperamida"
    ],
    "comment": "Lucía presenta un SII con predominio de diarrea (SII-D), por lo que un tratamiento sintomático inicial adecuado es la loperamida, que reduce la frecuencia de las deposiciones y la urgencia. Los antibióticos (azitromicina, metronidazol) no tienen indicación porque no hay infección, y el suero de rehidratación oral se usa en diarrea aguda con deshidratación, no en un cuadro crónico y recurrente como este."
  },
  {
    "numb": 19,
    "id": 53,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Gastrointestinal",
    "TEMA": "Dispepsia y síndrome de intestino irritable",
    "question": "VIÑETA 4 </br> Lucía, de 34 años, consulta por síntomas recurrentes de dolor abdominal tipo cólico, localizado en el abdomen inferior, asociado con episodios alternantes de diarrea y constipación, a predominio de la primera. Refiere que los síntomas se han intensificado en los últimos seis meses, afectando su capacidad para trabajar y realizar actividades cotidianas. Ha consultado en varias ocasiones en el servicio de urgencias y en el primer nivel de atención, donde se le han realizado exámenes básicos, que han resultado normales.  </br> Lucía expresa frustración, ya que los tratamientos indicados hasta ahora, como antiespasmódicos y cambios dietéticos, no han sido efectivos. Menciona que algunos médicos han insinuado que sus síntomas podrían ser “nervios“ o “quejas psicológicas“, lo que le genera angustia. Solicita una evaluación más completa porque siente que su calidad de vida está deteriorada.  </br> Al examen físico, presenta sensibilidad difusa en el abdomen inferior, sin signos de irritación peritoneal. No se evidencian hallazgos patológicos significativos. </br>- En el seguimiento, ¿qué intervención no farmacológica le recomendaría a esta paciente dado que ha demostrado ser beneficiosa?",
    "options": [
      "a.\tDieta baja en hidratos de carbono de cadéna corta",
      "b.\tDieta rica en Fermentables, Oligosacáridos, Disacáridos, Monosacáridos y Polioles  (FODMAP)",
      "c.\tAumentar la ingesta de líquidos",
      "d.\tEl consumo de goma de mascar"
    ],
    "answer": [
      "a.\tDieta baja en hidratos de carbono de cadéna corta"
    ],
    "comment": "La dieta baja en FODMAP (hidratos de carbono de cadena corta fermentables) ha demostrado beneficio en la reducción del dolor, distensión y diarrea en el SII, y se indica de forma supervisada, con reintroducción gradual de los alimentos. La opción b es lo opuesto (una dieta rica en FODMAP empeora los síntomas). Aumentar líquidos no tiene evidencia específica y la goma de mascar favorece la deglución de aire y la distensión."
  },
  {
    "numb": 20,
    "id": 54,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Gastrointestinal",
    "TEMA": "Dispepsia y síndrome de intestino irritable",
    "question": "VIÑETA 4 </br> Lucía, de 34 años, consulta por síntomas recurrentes de dolor abdominal tipo cólico, localizado en el abdomen inferior, asociado con episodios alternantes de diarrea y constipación, a predominio de la primera. Refiere que los síntomas se han intensificado en los últimos seis meses, afectando su capacidad para trabajar y realizar actividades cotidianas. Ha consultado en varias ocasiones en el servicio de urgencias y en el primer nivel de atención, donde se le han realizado exámenes básicos, que han resultado normales.  </br> Lucía expresa frustración, ya que los tratamientos indicados hasta ahora, como antiespasmódicos y cambios dietéticos, no han sido efectivos. Menciona que algunos médicos han insinuado que sus síntomas podrían ser “nervios“ o “quejas psicológicas“, lo que le genera angustia. Solicita una evaluación más completa porque siente que su calidad de vida está deteriorada.  </br> Al examen físico, presenta sensibilidad difusa en el abdomen inferior, sin signos de irritación peritoneal. No se evidencian hallazgos patológicos significativos. </br>Qué elemento psicosocial debe ser abordado en esta paciente para mejorar su calidad de vida?",
    "options": [
      "a.\tEstrategias para afrontar el estrés",
      "b.\tRecomendar disminuir las horas de estrés laboral",
      "c.\tLograr que admita que sus síntomas son mayormente psicológicos",
      "d.\tEvitar discusiones sobre sus emociones"
    ],
    "answer": [
      "a.\tEstrategias para afrontar el estrés"
    ],
    "comment": "El SII es un trastorno de la interacción cerebro-intestino (biopsicosocial): el estrés y las emociones modulan los síntomas, por lo que se trabaja con estrategias de afrontamiento (técnicas de relajación, manejo del estrés, terapia cognitivo-conductual, hipnoterapia intestinal). Las demás opciones son inadecuadas: indicar simplemente reducir el estrés laboral es poco realista y no empodera, forzar a la paciente a admitir que su cuadro es psicológico invalida su sufrimiento y deteriora el vínculo, y evitar hablar de emociones impide abordar un factor relevante del cuadro."
  },
  {
    "numb": 21,
    "id": 55,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Hematológico",
    "TEMA": "Anemias y anemia ferropénica",
    "question": "VIÑETA 5 </br> </br></br>Hombre 62 años, procedente de Maldonado. Vive con hija. Jubilado de la construcción.  </br>AP: HTA en tratamiento con Losartán 50 mg al día. Ex tabaquista.  </br>MC concurre a valoración con resultados de paraclínica indicada en contexto de control de salud.  </br>De la misma se destaca: Hb 10,1 g/di, VCM 75, HCM 25, ADE 17%; GB 6000, plaq 350.000 Refiere sentirse bien, sin ningún síntoma. </br>Al examen:  Lúcido, buen estado general PyM: bien hidratadas y perfundidas, hipocoloración cutánea mucosa, cabello frágil, coiloniquia. BF: lengua depapilada en bordes. CV: RR 86 cpm RBG no soplos, PA 125/70 mmHg. No IY, no RHY. No edemas MMII.  PP y Abdomen sin elementos a destacar  </br> Tomando en cuenta sólo la historia clínica y el examen físico, cuál es la afirmación correcta?:",
    "options": [
      "a.\tEs una anemia asintomática, por lo tanto, no requiere de más estudios",
      "b.\tNo tiene síndrome funcional anémico, por lo que se realizará tratamiento cuando el mismo esté presente.",
      "c.\tEs una anemia que presenta algunos signos, pero está bien tolerada",
      "d.\tTiene un síndrome funcional anémico por la presencia de coiloniquia y cabello frágil."
    ],
    "answer": [
      "c.\tEs una anemia que presenta algunos signos, pero está bien tolerada"
    ],
    "comment": "El paciente no tiene síntomas del síndrome funcional anémico (astenia, disnea, palpitaciones, etc.), con buena tolerancia hemodinámica (FC 86, PA normal), pero sí presenta signos: hipocoloración cutáneo-mucosa y signos de déficit crónico de hierro (cabello frágil, coiloniquia, lengua depapilada). Es una anemia crónica de instalación lenta y bien tolerada. Igualmente requiere estudio etiológico, y en un hombre de 62 años con probable ferropenia hay que descartar pérdida digestiva (cáncer colorrectal, lesiones gástricas). La coiloniquia y la fragilidad del cabello son signos de ferropenia (alteraciones tróficas), no síndrome funcional anémico."
  },
  {
    "numb": 22,
    "id": 56,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Hematológico",
    "TEMA": "Anemias y anemia ferropénica",
    "question": "VIÑETA 5 </br> </br></br>Hombre 62 años, procedente de Maldonado. Vive con hija. Jubilado de la construcción.  </br>AP: HTA en tratamiento con Losartán 50 mg al día. Ex tabaquista.  </br>MC concurre a valoración con resultados de paraclínica indicada en contexto de control de salud.  </br>De la misma se destaca: Hb 10,1 g/di, VCM 75, HCM 25, ADE 17%; GB 6000, plaq 350.000 Refiere sentirse bien, sin ningún síntoma. </br>Al examen:  Lúcido, buen estado general PyM: bien hidratadas y perfundidas, hipocoloración cutánea mucosa, cabello frágil, coiloniquia. BF: lengua depapilada en bordes. CV: RR 86 cpm RBG no soplos, PA 125/70 mmHg. No IY, no RHY. No edemas MMII.  PP y Abdomen sin elementos a destacar  </br> En primera instancia, Ud. sospecha la presencia de una anemia ferropénica. ¿En relación a la paraclínica, cuál aseveración es la correcta?",
    "options": [
      "a.\tLa presencia de microcitosis e hipocromía es lo que orienta la sospecha al déficit de hierro.",
      "b.\tLa Amplitud de Distribución del Diámetro Eritrocitario (ADE) se eleva de manera tardía en la deficiencia d e hierro",
      "c.\tEl valor de hemoglobina confirma una anemia ferropénica severa",
      "d.\tNo es una anemia ferropénica pura, dado que hay alteración en la serie plaquetaria."
    ],
    "answer": [
      "a.\tLa presencia de microcitosis e hipocromía es lo que orienta la sospecha al déficit de hierro."
    ],
    "comment": "El VCM bajo (75 fL) y la HCM baja (25 pg) definen una anemia microcítica e hipocrómica, que orienta al déficit de hierro (se confirma con ferritina y estudio del metabolismo del hierro). El ADE se eleva de forma precoz (anisocitosis), no tardía. Una Hb de 10,1 g/dL corresponde a una anemia leve-moderada, no severa, y no confirma la causa. Las plaquetas de 350.000 están dentro de lo normal (en la ferropenia puede haber trombocitosis reactiva leve)."
  },
  {
    "numb": 23,
    "id": 57,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Discapacidad y accesibilidad",
    "question": "VIÑETA 6. </br> </br> Nicolás, 25 años. Concurre con su madre, primera vez que se atiende en el servicio. Vive con su madre y 3 hermanos menores, y sus abuelos maternos.  </br> MC: Solicita certificado para concurrir a centro educativo.  </br> AP: Parálisis cerebral, paraplejia espástica, se desplaza en silla de ruedas ayudado por su madre. Sobrepeso. Niega otras patologías.  </br> La policlínica está en obras y la silla de ruedas no pasa entre algunos objetos que se colocaron junto a la puerta del consultorio. La madre entra sola a la consulta, el paciente se queda afuera. Refiere que los administrativos le dijeron que, si el médico aceptaba, lo haría pasar a enfermería para ser evaluado.  </br> 23. ¿Qué problema identifica en cuanto a la accesibilidad?",
    "options": [
      "a.\tExiste una barrera física y una de información",
      "b.\tExiste una barrera actitudinal y una de información",
      "c.\tExiste una barrera física y una actitudinal",
      "d.\tExiste una barrera física que puede ser sorteada diciéndole al paciente que concurra la semana proxima."
    ],
    "answer": [
      "c.\tExiste una barrera física y una actitudinal"
    ],
    "comment": "Hay una barrera física (obras y objetos que impiden el paso de la silla de ruedas hasta el consultorio) y una barrera actitudinal (se excluye al paciente de la consulta, se trata con la madre como si él no fuera el interlocutor y se condiciona que lo vean a la aceptación del médico). No se identifica una barrera de información, y postergar la consulta no resuelve el problema sino que lo perpetúa: la accesibilidad es un derecho y es el servicio el que debe adaptarse."
  },
  {
    "numb": 24,
    "id": 58,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Discapacidad y accesibilidad",
    "question": "VIÑETA 6. </br> </br> Nicolás, 25 años. Concurre con su madre, primera vez que se atiende en el servicio. Vive con su madre y 3 hermanos menores, y sus abuelos maternos.  </br> MC: Solicita certificado para concurrir a centro educativo.  </br> AP: Parálisis cerebral, paraplejia espástica, se desplaza en silla de ruedas ayudado por su madre. Sobrepeso. Niega otras patologías.  </br> La policlínica está en obras y la silla de ruedas no pasa entre algunos objetos que se colocaron junto a la puerta del consultorio. La madre entra sola a la consulta, el paciente se queda afuera. Refiere que los administrativos le dijeron que, si el médico aceptaba, lo haría pasar a enfermería para ser evaluado.  </br> ¿Cuál de las siguientes intervenciones sería más adecuada?",
    "options": [
      "a.\tEl médico da a la madre el certificado de aptitud física sin examinar al paciente para evitar demoras e inconvenientes.",
      "b.\tEl médico tiene la consulta con la madre y examina al paciente después en enfermería",
      "c.\tEl médico toma la silla de rueda y ve al paciente en enfermería, la madre no tiene por qué pasar",
      "d.\tEl-médico pregunta al paciente si prefiere pasar con la madre o solo y lo ve en enfermería"
    ],
    "answer": [
      "d.\tEl-médico pregunta al paciente si prefiere pasar con la madre o solo y lo ve en enfermería"
    ],
    "comment": "Nicolás es un adulto de 25 años y el protagonista de la consulta: se debe respetar su autonomía y preguntarle a él cómo prefiere ser atendido (solo o acompañado), y adaptar el espacio (enfermería accesible) para examinarlo. Dar el certificado sin examinar es mala praxis, consultar solo con la madre lo invisibiliza, y decidir unilateralmente excluir a la madre sin consultarle tampoco respeta su preferencia."
  },
  {
    "numb": 25,
    "id": 59,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Discapacidad y accesibilidad",
    "question": "VIÑETA 6. </br> </br> Nicolás, 25 años. Concurre con su madre, primera vez que se atiende en el servicio. Vive con su madre y 3 hermanos menores, y sus abuelos maternos.  </br> MC: Solicita certificado para concurrir a centro educativo.  </br> AP: Parálisis cerebral, paraplejia espástica, se desplaza en silla de ruedas ayudado por su madre. Sobrepeso. Niega otras patologías.  </br> La policlínica está en obras y la silla de ruedas no pasa entre algunos objetos que se colocaron junto a la puerta del consultorio. La madre entra sola a la consulta, el paciente se queda afuera. Refiere que los administrativos le dijeron que, si el médico aceptaba, lo haría pasar a enfermería para ser evaluado.  </br> Señale cómo es la forma de referirse a personas como Nicolás según la Convención de los Derechos de las Personas con Discapacidad:",
    "options": [
      "a.\tPersona con capacidades diferentes",
      "b.\tMinusválido motriz",
      "c.\tDiscapacitado motriz",
      "d.\tPersona con discapacidad motriz"
    ],
    "answer": [
      "d.\tPersona con discapacidad motriz"
    ],
    "comment": "La Convención sobre los Derechos de las Personas con Discapacidad (ONU, 2006; Uruguay, Ley 18.418) utiliza la expresión persona con discapacidad: se coloca primero a la persona y la discapacidad como una característica. Términos como minusválido o discapacitado son peyorativos o la reducen a su condición, y capacidades diferentes es un eufemismo que no corresponde a la terminología de la Convención."
  },
  {
    "numb": 26,
    "id": 60,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Discapacidad y accesibilidad",
    "question": "VIÑETA 6. </br> </br> Nicolás, 25 años. Concurre con su madre, primera vez que se atiende en el servicio. Vive con su madre y 3 hermanos menores, y sus abuelos maternos.  </br> MC: Solicita certificado para concurrir a centro educativo.  </br> AP: Parálisis cerebral, paraplejia espástica, se desplaza en silla de ruedas ayudado por su madre. Sobrepeso. Niega otras patologías.  </br> La policlínica está en obras y la silla de ruedas no pasa entre algunos objetos que se colocaron junto a la puerta del consultorio. La madre entra sola a la consulta, el paciente se queda afuera. Refiere que los administrativos le dijeron que, si el médico aceptaba, lo haría pasar a enfermería para ser evaluado.  </br> Respecto al trato de las personas con discapacidad, señale la opción correcta:",
    "options": [
      "a.\tEl personal sanitario debe dirigirse al acompañante de la persona en situación de discapacidad para conocer el motivo de consulta.",
      "b.\tLa rehabilitación de la deficiencia generalmente no es la prioridad en la consulta médica",
      "c.\tFavorecer la autonomía de las personas con discapacidad no es un objetivo del equipo de salud sino de la familia<",
      "d.\tLas personas con discapacidad deben recibir la ayuda que el equipo de salud considere más adecuada para cada situación"
    ],
    "answer": [
      "b.\tLa rehabilitación de la deficiencia generalmente no es la prioridad en la consulta médica"
    ],
    "comment": "Las personas con discapacidad consultan por los mismos motivos que cualquier otra persona (control de salud, enfermedades intercurrentes, certificados), por lo que generalmente la rehabilitación de la deficiencia no es la prioridad de la consulta. Las demás opciones son erróneas: el motivo de consulta se pregunta a la propia persona (no al acompañante), favorecer la autonomía es un objetivo del equipo de salud, y las ayudas se acuerdan con la persona según sus necesidades y preferencias, no las decide unilateralmente el equipo."
  },
  {
    "numb": 27,
    "id": 61,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "VIÑETA 7 </br> </br>Adulta mayor, sexo femenino, 78 años, jubilada de obrera, vive sola, auto válida. Buena vida de relación. Hace mandados caminando.  </br></br>AP: HTA de larga data irregular control, cardiopatía hipertensiva, tratamiento con Enalapril 20 mg día, dislipemia sin tratamiento medicamentoso. Ultimo perfil lipídico: LDL 120. TG 180. HDL 50. No diabetes.  </br></br>MC: dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a derecha.  </br></br>Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución.  </br></br>Al examen: muy buen estado general. PA 150/80 mmHg, IMC 27. </br> </br>MMI: Sin edemas. Pulsos pedio ausente a derecha, fino a izquierda.  </br> Con respecto al valor objetivo de LDL en esta paciente señale la opción correcta:",
    "options": [
      "a. 130 mg/d",
      "b.\t100 mg/dI",
      "c.\t75 mg/di",
      "d.\t55 mg/di"
    ],
    "answer": [
      "d.\t55 mg/di"
    ],
    "comment": "La paciente tiene claudicación intermitente a los 200 m, con pulso pedio ausente: enfermedad arterial periférica sintomática, que es enfermedad cardiovascular aterosclerótica establecida y la ubica en riesgo cardiovascular muy alto. En prevención secundaria / riesgo muy alto el objetivo de LDL es <55 mg/dL (y reducción ≥50% del basal), según las guías ESC/EAS. Los valores de 100, 75 o 130 mg/dL corresponden a categorías de menor riesgo."
  },
  {
    "numb": 28,
    "id": 62,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "VIÑETA 7 </br> </br>Adulta mayor, sexo femenino, 78 años, jubilada de obrera, vive sola, auto válida. Buena vida de relación. Hace mandados caminando.  </br></br>AP: HTA de larga data irregular control, cardiopatía hipertensiva, tratamiento con Enalapril 20 mg día, dislipemia sin tratamiento medicamentoso. Ultimo perfil lipídico: LDL 120. TG 180. HDL 50. No diabetes.  </br></br>MC: dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a derecha.  </br></br>Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución.  </br></br>Al examen: muy buen estado general. PA 150/80 mmHg, IMC 27. </br> </br>MMI: Sin edemas. Pulsos pedio ausente a derecha, fino a izquierda.  </br> Qué recomendación haría con respecto a la actividad física:",
    "options": [
      "a.\tEvitar caminatas fuera del hogar",
      "b.\tCaminata 100 metros día",
      "c.\tCaminata hasta el umbral del dolor",
      "d.\tCaminar 100 metros más allá del umbral del dolor"
    ],
    "answer": [
      "c.\tCaminata hasta el umbral del dolor"
    ],
    "comment": "En la claudicación intermitente el ejercicio físico (idealmente supervisado) es parte central del tratamiento: se indica caminar hasta la aparición del dolor (umbral), descansar hasta que ceda y reiniciar, de forma repetida, varias veces por semana, para promover circulación colateral y aumentar la distancia de marcha. Evitar caminar o limitarse a distancias cortas favorece el sedentarismo y el deterioro, y forzar la marcha más allá del umbral del dolor no es lo recomendado."
  },
  {
    "numb": 29,
    "id": 63,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "VIÑETA 7 </br> </br>Adulta mayor, sexo femenino, 78 años, jubilada de obrera, vive sola, auto válida. Buena vida de relación. Hace mandados caminando.  </br></br>AP: HTA de larga data irregular control, cardiopatía hipertensiva, tratamiento con Enalapril 20 mg día, dislipemia sin tratamiento medicamentoso. Ultimo perfil lipídico: LDL 120. TG 180. HDL 50. No diabetes.  </br></br>MC: dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a derecha.  </br></br>Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución.  </br></br>Al examen: muy buen estado general. PA 150/80 mmHg, IMC 27. </br> </br>MMI: Sin edemas. Pulsos pedio ausente a derecha, fino a izquierda.  </br> Con respecto a la antiagregación plaquetaria que consideraciones haría en esta paciente?",
    "options": [
      "a.\tAgregaría Ácido acetil salicílico 100 mg v/o al día",
      "b.\tNo tiene indicación de antiagregación plaquetaria",
      "c.\tAgregaría Clopidogrel 150 mg v/o al día",
      "d.\tAgregaría Ácido acetil salicílico 325 mg v/o al día"
    ],
    "answer": [
      "a.\tAgregaría Ácido acetil salicílico 100 mg v/o al día"
    ],
    "comment": "La enfermedad arterial periférica sintomática tiene indicación de antiagregación plaquetaria para reducir eventos cardiovasculares. La opción de primera línea es ácido acetilsalicílico en dosis baja (75-100 mg/día), eficaz y con menor riesgo de sangrado que dosis altas (no hay beneficio adicional con 325 mg). El clopidogrel (75 mg/día, no 150 mg) es una alternativa si hay intolerancia o contraindicación al AAS."
  },
  {
    "numb": 30,
    "id": 64,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "VIÑETA 7 </br> </br>Adulta mayor, sexo femenino, 78 años, jubilada de obrera, vive sola, auto válida. Buena vida de relación. Hace mandados caminando.  </br></br>AP: HTA de larga data irregular control, cardiopatía hipertensiva, tratamiento con Enalapril 20 mg día, dislipemia sin tratamiento medicamentoso. Ultimo perfil lipídico: LDL 120. TG 180. HDL 50. No diabetes.  </br></br>MC: dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a derecha.  </br></br>Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución.  </br></br>Al examen: muy buen estado general. PA 150/80 mmHg, IMC 27. </br> </br>MMI: Sin edemas. Pulsos pedio ausente a derecha, fino a izquierda.  </br> Sobre el tratamiento hipolipemiante, marque lo que corresponde indicar:",
    "options": [
      "a.\tAtorvastatina 20 mg v/o al día",
      "b.\tCiprofibrato 100 mg v/o al día",
      "c.\tNo tiene indicación",
      "d.\tAtorvastatina 10 mg + Ezetimibe 10 mg v/o al día"
    ],
    "answer": [
      "a.\tAtorvastatina 20 mg v/o al día"
    ],
    "comment": "Con enfermedad arterial periférica sintomática (riesgo muy alto) y LDL de 120 mg/dL, hay indicación de tratamiento hipolipemiante: la primera línea es una estatina, que reduce la mortalidad y los eventos cardiovasculares. El fibrato está indicado principalmente en hipertrigliceridemia grave o cuando no se toleran estatinas, no como primera línea, y la asociación con ezetimibe se agrega si, con estatina a dosis máxima tolerada, no se alcanza el objetivo de LDL (<55 mg/dL). Dado que el objetivo requiere una reducción importante, se debe reevaluar el perfil lipídico y escalar el tratamiento si no se alcanza."
  },
  {
    "numb": 31,
    "id": 65,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Psicoprofilaxis y ansiedad posquirúrgica",
    "question": "En función de los materiales trabajados ¿Cuál de las siguientes situaciones se asocia con mayor frecuencia al aumento de niveles de ansiedad luego de la cirugía?",
    "options": [
      "a.\tMalestar con el equipo quirúrgico",
      "b.\tMayor uso de neurolépticos.",
      "c.\tEnojo frente a la evolución.",
      "d.\tMayor solicitud de analgésicos."
    ],
    "answer": [
      "b.\tMayor uso de neurolépticos."
    ],
    "comment": "Según el material trabajado, la ansiedad posoperatoria se asocia con mayor frecuencia al mayor uso de psicofármacos (neurolépticos) en el posoperatorio, junto con otros marcadores de mala adaptación como la mala evolución y la mayor estadía. El malestar con el equipo, el enojo ante la evolución y la mayor solicitud de analgésicos pueden acompañar el cuadro, pero la clave de respuesta cargada es el uso de neurolépticos. Conviene verificar este comentario con el texto de la bibliografía del curso."
  },
  {
    "numb": 32,
    "id": 66,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Comunicación de malas noticias",
    "question": "María de 58 años está casada, tiene 6 hijos. Ha trabajado desde muy joven, mucho tiempo fue empleada doméstica y en los últimos años junto a su esposo han emprendido un proyecto de venta de comida. “trabajaba mucho... la hernia cada vez está más grande y casi que me cuesta caminar María tiene sobrepeso, es hipertensa desde hace varios años, pero ha logrado controlar sus cifras de PA con tratamiento médico. Convive con una heria umbilical desde hace varios años. “He ido postergando, pero así no puedo seguir“. Ingresa al hospital por primera vez para realizar una cirugía coordinada. Está con miedo, nunca se internó, sólo para el nacimiento de los hijos. </br></br> </br>Finalizada la cirugía, María algo adormilada aún en el área de recuperación, ve que se aproxima el Dr y le dice “ Bueno....“ -mira la hora- “tratamos de arreglar ese abdomen, pusimos una malla, pero hay que estudiarla, estaba horrible, me demoré mucho con usted“. María se angustia... el médico gira y le comenta al resto del equipo “venimos con retraso, empecemos ya con la colostomía“ (referencia que estaba dirigida a la siguiente paciente que estaba en lista).  </br> Tomando en cuenta el protocolo de Buckman, y siguiendo el proceso sugerido para hacerlo correctamente, identifique el primer aspecto que se tendría que haber tenido en cuenta a la hora de comunicar la mala noticia:",
    "options": [
      "a.\tP percepción",
      "b.\tI invitación",
      "c.\tE entorno",
      "d.\tE estrategia"
    ],
    "answer": [
      "c.\tE entorno"
    ],
    "comment": "El protocolo de Buckman (SPIKES) tiene seis pasos: Entorno (Setting), Percepción, Invitación, Conocimiento, Emociones y Estrategia/resumen. El primer paso es preparar el entorno: un lugar con privacidad, sin interrupciones, con tiempo suficiente y la persona en condiciones de escuchar. En el caso, el médico da la información en el área de recuperación, con la paciente adormilada, sin privacidad y con apuro, y además hace un comentario ajeno que genera angustia."
  },
  {
    "numb": 33,
    "id": 67,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Comunicación de malas noticias",
    "question": "María de 58 años está casada, tiene 6 hijos. Ha trabajado desde muy joven, mucho tiempo fue empleada doméstica y en los últimos años junto a su esposo han emprendido un proyecto de venta de comida. “trabajaba mucho... la hernia cada vez está más grande y casi que me cuesta caminar María tiene sobrepeso, es hipertensa desde hace varios años, pero ha logrado controlar sus cifras de PA con tratamiento médico. Convive con una heria umbilical desde hace varios años. “He ido postergando, pero así no puedo seguir“. Ingresa al hospital por primera vez para realizar una cirugía coordinada. Está con miedo, nunca se internó, sólo para el nacimiento de los hijos. </br></br> </br>Finalizada la cirugía, María algo adormilada aún en el área de recuperación, ve que se aproxima el Dr y le dice “ Bueno....“ -mira la hora- “tratamos de arreglar ese abdomen, pusimos una malla, pero hay que estudiarla, estaba horrible, me demoré mucho con usted“. María se angustia... el médico gira y le comenta al resto del equipo “venimos con retraso, empecemos ya con la colostomía“ (referencia que estaba dirigida a la siguiente paciente que estaba en lista).  </br> Según la bibliografía sugerida, ¿qué estilo desarrolla el cirujano en la comunicación?:",
    "options": [
      "a. asertivo",
      "b.\tpasivo",
      "c.\tagresivo",
      "d.\tpasivo-agresivo"
    ],
    "answer": [
      "c.\tagresivo"
    ],
    "comment": "El estilo agresivo se caracteriza por imponer el propio punto de vista sin considerar al otro: el cirujano comunica con descuido y falta de empatía, usando un lenguaje desubicado (estaba horrible, me demoré mucho con usted), culpabilizando a la paciente y sin atender sus emociones. El estilo asertivo (el adecuado) expresa lo que se piensa con claridad y respeto, el pasivo evita expresar o defender la propia posición, y el pasivo-agresivo expresa el malestar de forma indirecta."
  },
  {
    "numb": 34,
    "id": 68,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Dolor (semiología, dimensiones y dolor crónico)",
    "question": "María de 58 años está casada, tiene 6 hijos. Ha trabajado desde muy joven, mucho tiempo fue empleada doméstica y en los últimos años junto a su esposo han emprendido un proyecto de venta de comida. “trabajaba mucho... la hernia cada vez está más grande y casi que me cuesta caminar María tiene sobrepeso, es hipertensa desde hace varios años, pero ha logrado controlar sus cifras de PA con tratamiento médico. Convive con una heria umbilical desde hace varios años. “He ido postergando, pero así no puedo seguir“. Ingresa al hospital por primera vez para realizar una cirugía coordinada. Está con miedo, nunca se internó, sólo para el nacimiento de los hijos. </br></br> </br>Finalizada la cirugía, María algo adormilada aún en el área de recuperación, ve que se aproxima el Dr y le dice “ Bueno....“ -mira la hora- “tratamos de arreglar ese abdomen, pusimos una malla, pero hay que estudiarla, estaba horrible, me demoré mucho con usted“. María se angustia... el médico gira y le comenta al resto del equipo “venimos con retraso, empecemos ya con la colostomía“ (referencia que estaba dirigida a la siguiente paciente que estaba en lista).  </br> Cuando la bajan a la sala, se encuentra con la familia y se angustia. Los días posteriores agrega insomnio y dolor EVA 8/10. La presión se desestabiliza. María dice, esto me tiene mal, ¿tendré que vivir así de ahora en más? </br> Con respecto a la experiencia de dolor según Melzack y Casey - 1986 determine qué aspectos se ponen en juego en el planteo de María:",
    "options": [
      "a.\tcognitivo - evaluativa",
      "b.\tsensorial",
      "c.\tmotivacional- afectiva",
      "d.\texperiencial"
    ],
    "answer": [
      "a.\tcognitivo - evaluativa"
    ],
    "comment": "Melzack y Casey describen tres dimensiones de la experiencia dolorosa: sensorial-discriminativa (localización, intensidad, cualidad), motivacional-afectiva (desagrado, angustia, miedo) y cognitivo-evaluativa (significado, interpretación, creencias y valoración de las consecuencias). La pregunta de María (¿tendré que vivir así de ahora en más?) expresa una valoración del dolor y de su futuro, es decir, la dimensión cognitivo-evaluativa. La angustia y el insomnio corresponderían más a la dimensión afectiva, y la intensidad EVA 8/10 a la sensorial."
  },
  {
    "numb": 35,
    "id": 69,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Desgaste por empatía y Síndrome de Burnout",
    "question": "Luis es un cirujano comprometido y querido por sus pacientes. Sus compañeros dicen “está cansado, agotado, y lo vive como que es normal“. Su terapeuta le habló de “fatiga de compasión“.  </br> identifique la fase en relación a la Fatiga de Compasión en la que se encuentra este profesional según la descripción que realizan sus compañeros.",
    "options": [
      "a.\tFanatismo",
      "b.\tirritabilidad",
      "c.\tzoombie",
      "d.\tAbstinencia"
    ],
    "answer": [
      "d.\tAbstinencia"
    ],
    "comment": "La fatiga de compasión (desgaste por empatía) evoluciona por fases en la bibliografía del curso (fanatismo, irritabilidad, abstinencia, zombie, entre otras). La fase de abstinencia se caracteriza por agotamiento y cansancio que el profesional minimiza o normaliza, junto con cierta negación del malestar. Es la que mejor describe a Luis, que está agotado pero lo vive como algo normal. Conviene confirmar el orden de las fases con el material del curso."
  },
  {
    "numb": 36,
    "id": 70,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "Las sustancias psicoactivas o drogas son susceptibles de generar tolerancia y dependencia. ¿Cuál de las siguientes opciones es una característica de la tolerancia a una sustancia?",
    "options": [
      "a.\tFrente a un período de abstinencia, el efecto al volver a consumir la sustancia es más intenso",
      "b.\tEl sistema nervioso se adapta sin presentar cambios asociados con el consumo",
      "c.\tLas reacciones del organismo frente a la tolerancia son comunes a todas las personas",
      "d.\tEl concepto de tolerancia integra dos dimensiones: la física y la psíquica en todas las personas"
    ],
    "answer": [
      "a.\tFrente a un período de abstinencia, el efecto al volver a consumir la sustancia es más intenso"
    ],
    "comment": "La tolerancia es una adaptación del sistema nervioso al consumo repetido: con el tiempo se necesita más cantidad de sustancia para lograr el mismo efecto, y si hay un período de abstinencia, la tolerancia disminuye, por lo que al volver a consumir el efecto es más intenso (con mayor riesgo de sobredosis). La opción b es falsa porque la adaptación sí produce cambios neurobiológicos. Las opciones c y d son falsas porque la respuesta es individual y varía entre personas y sustancias."
  },
  {
    "numb": 37,
    "id": 71,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "¿Cuál es el objetivo principal en el modelo de reducción de riesgos y daños en el consumo de drogas psicoactivas?",
    "options": [
      "a.\tResponsabilizar a las drogas por las consecuencias del consumo",
      "b.\tEvitar la presencia de drogas luchando contra la oferta",
      "c.\tEstablecer sanciones a las personas que consumen drogas",
      "d.\tPromover cuidados en las personas que consumen drogas"
    ],
    "answer": [
      "d.\tPromover cuidados en las personas que consumen drogas"
    ],
    "comment": "El modelo de reducción de riesgos y daños es pragmático y centrado en la persona: no exige la abstinencia como condición, sino que busca minimizar los riesgos y daños asociados al consumo, promoviendo cuidados, información y acceso a servicios de salud. Se diferencia del modelo prohibicionista o de guerra contra las drogas (que combate la oferta), del modelo punitivo (sanciones) y del que culpabiliza a la sustancia por las consecuencias."
  },
  {
    "numb": 38,
    "id": 72,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "En relación a la progresividad de la dependencia ¿qué plantea el paradigma del aprendizaje social?",
    "options": [
      "a.\tLa dependencia a sustancias lleva irremediablemente a un deterioro progresivo",
      "b.\tLa dependencia a sustancias no necesariamente lleva a un deterioro progresivo",
      "c.\tLa dependencia a sustancias marca la necesidad de llegar a la abstinencia",
      "d.\tLa dependencia a sustancias conlleva tolerancia y aumento de consumo"
    ],
    "answer": [
      "b.\tLa dependencia a sustancias no necesariamente lleva a un deterioro progresivo"
    ],
    "comment": "El paradigma del aprendizaje social entiende el consumo problemático como una conducta aprendida, influida por el contexto, las expectativas y los modelos del entorno, y por lo tanto modificable. Plantea que la dependencia no es necesariamente progresiva ni irreversible (puede estabilizarse, disminuir o revertirse, con o sin tratamiento), a diferencia del modelo de enfermedad (o modelo médico), que la considera crónica y progresiva y requiere abstinencia total como objetivo."
  },
  {
    "numb": 39,
    "id": 73,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Violencia basada en género y doméstica",
    "question": "¿Cuáles son las fases del ciclo de violencia?",
    "options": [
      "a.\tEnamoramiento, desilusión, episodio de violencia",
      "b.\tllusión, intolerancia a la frustración, descarga de tensión",
      "c.\tAcumulación de tensión, episodio agudo, luna de miel",
      "d.\tAgresión, descongestión de conflictos, enamoramiento"
    ],
    "answer": [
      "c.\tAcumulación de tensión, episodio agudo, luna de miel"
    ],
    "comment": "El ciclo de la violencia descrito por Leonore Walker tiene tres fases que se repiten: 1) acumulación de tensión (aumento de la irritabilidad, agresiones verbales, la víctima intenta calmar), 2) episodio agudo de violencia (explosión, agresión física, sexual y/o psicológica) y 3) luna de miel o reconciliación (arrepentimiento, promesas de cambio, que refuerzan el vínculo). El ciclo tiende a acortarse y a aumentar la gravedad con el tiempo."
  },
  {
    "numb": 40,
    "id": 74,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Violencia basada en género y doméstica",
    "question": "De acuerdo con el Protocolo Institucional de Atención a Personas en Situación de Violencia Basada en Género y Generaciones (ASSE), ¿cuál sería el abordaje recomendado ante una consulta en que surge una situación de violencia basada en género?",
    "options": [
      "a.\tSugerir a la paciente realizar denuncia policial o judicial",
      "b.\tRealizar un apoyo y orientación de primera línea",
      "c.\tInformar a la paciente que está en una situación de alto riesgo",
      "d.\tEstablecer medidas de protección con el equipo de salud"
    ],
    "answer": [
      "b.\tRealizar un apoyo y orientación de primera línea"
    ],
    "comment": "El abordaje inicial recomendado es el apoyo y orientación de primera línea: escucha empática y sin juzgar, validar lo que cuenta, creer en su relato, no presionar ni indicar qué debe hacer, brindar información sobre recursos y servicios, y respetar los tiempos y decisiones de la persona. No se trata de imponer la denuncia ni de decidir por ella, y la valoración del riesgo y el plan de protección se construyen con la persona y con equipos especializados, no se informa sin más una categoría de riesgo."
  },
  {
    "numb": 1,
    "id": 75,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Micosis superficiales (Pitiriasis versicolor e intertrigo)",
    "question": "VIÑETA 1<br> Carolina, 29 años, consumo de marihuana ocasional, sin otros antecedentes personales a destacar, trabaja en barrido de calle. Consulta por presentar hace dos meses, a nivel de regiones escapulares y supraescapulares, múltiples lesiones maculares hipopigmentadas, pardas, redondeadas de no más de 5 mm de diámetro, confluentes, bordes definidos, no pruriginosas, con descamación fina. <br> Según la descripción clínica, ¿cuál de las siguientes opciones corresponden a su planteo diagnóstico?",
    "options": [
      "A. Pitiriasis alba.",
      "B. Pitiriasis versicolor.",
      "C. Pitiriasis rosada de Gilbert.",
      "D. Pitiriasis liquenoide."
    ],
    "answer": [
      "B. Pitiriasis versicolor."
    ],
    "comment": "La pitiriasis versicolor es una micosis superficial que se presenta como máculas hipo o hiperpigmentadas, redondeadas, confluentes, con descamación fina (signo de la uña/furfurácea), en zonas seborreicas del tronco (región escapular, supraescapular, tórax, cuello) y habitualmente poco o nada pruriginosas. La pitiriasis alba afecta sobre todo la cara de niños atópicos; la pitiriasis rosada de Gilbert tiene una placa heráldica seguida de lesiones en 'árbol de Navidad' y suele ser pruriginosa; la pitiriasis liquenoide cursa con pápulas/placas de curso recurrente, no con este cuadro."
  },
  {
    "numb": 2,
    "id": 76,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Micosis superficiales (Pitiriasis versicolor e intertrigo)",
    "question": "VIÑETA 1<br> Carolina, 29 años, consumo de marihuana ocasional, sin otros antecedentes personales a destacar, trabaja en barrido de calle. Consulta por presentar hace dos meses, a nivel de regiones escapulares y supraescapulares, múltiples lesiones maculares hipopigmentadas, pardas, redondeadas de no más de 5 mm de diámetro, confluentes, bordes definidos, no pruriginosas, con descamación fina. <br> ¿Cuál de los siguientes corresponde al agente etiológico más frecuente de esta afección?",
    "options": [
      "A. Malassezia furfur.",
      "B. Trichophyton rubrum.",
      "C. Candida albicans.",
      "D. Microsporum canis."
    ],
    "answer": [
      "A. Malassezia furfur."
    ],
    "comment": "La pitiriasis versicolor es causada por levaduras lipofílicas del género Malassezia (M. furfur, globosa, sympodialis), que forman parte de la flora normal de la piel y pasan a su forma micelial patógena por calor, humedad, sudoración y seborrea. Trichophyton rubrum y Microsporum canis son dermatofitos (tiñas) y Candida albicans produce candidiasis cutáneo-mucosas."
  },
  {
    "numb": 3,
    "id": 77,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Micosis superficiales (Pitiriasis versicolor e intertrigo)",
    "question": "VIÑETA 1<br> Carolina, 29 años, consumo de marihuana ocasional, sin otros antecedentes personales a destacar, trabaja en barrido de calle. Consulta por presentar hace dos meses, a nivel de regiones escapulares y supraescapulares, múltiples lesiones maculares hipopigmentadas, pardas, redondeadas de no más de 5 mm de diámetro, confluentes, bordes definidos, no pruriginosas, con descamación fina. <br> Teniendo en cuenta el diagnóstico, extensión y agente etiológico, ¿cuál de los siguientes es el tratamiento tópico de elección?",
    "options": [
      "A. Mupirocina al 2% crema.",
      "B. Permetrina al 5% loción.",
      "C. Ketoconazol al 2% shampoo.",
      "D. Clobetasol al 0,05% crema."
    ],
    "answer": [
      "C. Ketoconazol al 2% shampoo."
    ],
    "comment": "Al tratarse de una lesión extensa (varias regiones del tronco) por Malassezia, se elige un antifúngico tópico en formato shampoo/loción que permita cubrir grandes superficies: ketoconazol al 2% (aplicar sobre la piel, dejar actuar unos minutos y enjuagar). La mupirocina es un antibiótico (impétigo), la permetrina es un escabicida/pediculicida y el clobetasol es un corticoide de muy alta potencia, que no trata la micosis y puede empeorarla."
  },
  {
    "numb": 4,
    "id": 78,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Dermatitis de contacto",
    "question": "VIÑETA 2<br> Mariana, 33 años, asmática en tratamiento con fluticasona inhalado y salbutamol de rescate. Trabaja de peluquera. Consulta porque hace cinco días presenta a nivel de palmas y dorsos de dedos de ambas manos, lesiones eritematoedematosas, xerosis y descamación, acompañado de prurito moderado. Ya ha tenido en otras ocasiones y mejoran cuando se encuentra de licencia. <br> ¿Cuál es el planteo diagnóstico?",
    "options": [
      "A. Psoriasis palmo-plantar.",
      "B. Tiña manuum.",
      "C. Intertrigo candidiásico.",
      "D. Dermatitis de contacto."
    ],
    "answer": [
      "D. Dermatitis de contacto."
    ],
    "comment": "Lesiones eritematoedematosas, xerosis, descamación y prurito en manos, bilaterales, en una peluquera (exposición a tintes, detergentes, agua, productos químicos) y que mejoran con la licencia, orientan a dermatitis de contacto ocupacional (irritativa o alérgica). La mejoría al alejarse del trabajo es el dato clave. La psoriasis palmo-plantar produce placas bien delimitadas con escamas gruesas, la tiña manuum suele ser unilateral y el intertrigo candidiásico afecta pliegues."
  },
  {
    "numb": 5,
    "id": 79,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Dermatitis de contacto",
    "question": "VIÑETA 2<br> Mariana, 33 años, asmática en tratamiento con fluticasona inhalado y salbutamol de rescate. Trabaja de peluquera. Consulta porque hace cinco días presenta a nivel de palmas y dorsos de dedos de ambas manos, lesiones eritematoedematosas, xerosis y descamación, acompañado de prurito moderado. Ya ha tenido en otras ocasiones y mejoran cuando se encuentra de licencia. <br> Para la afección aguda de la paciente, ¿cuál de los siguientes es el tratamiento farmacológico de preferencia?",
    "options": [
      "A. Bacitracina 500 UI por g ungüento dérmico.",
      "B. Sulfadiazina de plata crema.",
      "C. Betametasona al 0.05% crema.",
      "D. Bifonazol al 1% crema."
    ],
    "answer": [
      "C. Betametasona al 0.05% crema."
    ],
    "comment": "El tratamiento de la fase aguda de la dermatitis de contacto son los corticoides tópicos (betametasona 0,05% crema), junto con emolientes y la identificación y evitación del agente causal (guantes, medidas de protección). Bacitracina y sulfadiazina de plata son antibacterianos y el bifonazol es un antifúngico, por lo que no tienen indicación en un cuadro inflamatorio no infeccioso."
  },
  {
    "numb": 6,
    "id": 80,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 3<br> 48 años, sexo femenino. AP: Obesidad (IMC 32). Diabetes mellitus Tipo 2 diagnosticada hace 10 años, en tratamiento con Metformina 850mg 3 veces por día, última Hb glicosilada 8%. Trae paraclínica solicitada por control: Azoemia 40mg por dl. Creatininemia 1,25 mg por dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI: 50,8 ml por min por 1,73m2. Uricemia 7. Ex orina Proteinas 0,32g<br> Cuál es el diagnóstico presuntivo más probable?",
    "options": [
      "A. Enfermedad glomerular primaria",
      "B. Enfermedad glomerular secundaria",
      "C. Nefropatía vascular",
      "D. Nefropatía túbulo intersticial"
    ],
    "answer": [
      "B. Enfermedad glomerular secundaria"
    ],
    "comment": "Paciente con diabetes de 10 años de evolución, mal control (HbA1c 8%), obesidad, descenso del FG y proteinuria: lo más probable es nefropatía diabética, que es una enfermedad glomerular secundaria (la causa es una enfermedad sistémica). Las glomerulopatías primarias son enfermedades propias del riñón, la nefropatía vascular se asocia a HTA/ateroesclerosis y la túbulo-intersticial suele cursar con proteinuria leve/tubular y antecedentes de fármacos, obstrucción o infecciones."
  },
  {
    "numb": 7,
    "id": 81,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 3<br> 48 años, sexo femenino. AP: Obesidad (IMC 32). Diabetes mellitus Tipo 2 diagnosticada hace 10 años, en tratamiento con Metformina 850mg 3 veces por día, última Hb glicosilada 8%. Trae paraclínica solicitada por control: Azoemia 40mg por dl. Creatininemia 1,25 mg por dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI: 50,8 ml por min por 1,73m2. Uricemia 7. Ex orina Proteinas 0,32g<br> A los 3 meses la paciente trae estudios que usted solicitó para confirmar la Enfermedad Renal Crónica. ¿Cuál de los siguientes la confirmaría?",
    "options": [
      "A. Proteinuria por Creatininuria 300mg por g",
      "B. FG estimado a partir de Creatininemia 65ml por min por 1,73m2",
      "C. Albuminuria 20mg por g",
      "D. Proteinuria 100 mg en 24hs"
    ],
    "answer": [
      "A. Proteinuria por Creatininuria 300mg por g"
    ],
    "comment": "La ERC se define por alteraciones de la estructura o función renal presentes por más de 3 meses: FG < 60 ml/min/1,73 m² y/o marcadores de daño renal (albuminuria ≥ 30 mg/g o proteinuria ≥ 150 mg/g, sedimento alterado, alteraciones imagenológicas, etc.). Una proteinuria/creatininuria de 300 mg/g supera el umbral y confirma ERC. Un FG de 65 ml/min sin otro marcador no la confirma (G2 sin daño), albuminuria 20 mg/g y proteinuria 100 mg/24 h son valores normales."
  },
  {
    "numb": 8,
    "id": 82,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 3<br> 48 años, sexo femenino. AP: Obesidad (IMC 32). Diabetes mellitus Tipo 2 diagnosticada hace 10 años, en tratamiento con Metformina 850mg 3 veces por día, última Hb glicosilada 8%. Trae paraclínica solicitada por control: Azoemia 40mg por dl. Creatininemia 1,25 mg por dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI: 50,8 ml por min por 1,73m2. Uricemia 7. Ex orina Proteinas 0,32g<br> Según los datos aportados ¿cuál es la clasificación de la Enfermedad Renal Crónica (ERC) en esta paciente?",
    "options": [
      "A. La paciente se clasifica como ERC Etapa G3a A2",
      "B. La paciente se clasifica como ERC Etapa G2 A2",
      "C. La paciente se clasifica como ERC Etapa G3a A3",
      "D. La paciente se clasifica como ERC Etapa G3b A2"
    ],
    "answer": [
      "A. La paciente se clasifica como ERC Etapa G3a A2"
    ],
    "comment": "La clasificación KDIGO se basa en el FG (G) y la albuminuria/proteinuria (A). FG 50,8 ml/min/1,73 m² corresponde a G3a (45-59). Proteinuria/creatininuria de 300 mg/g corresponde a A2 (proteinuria 150-500 mg/g; albuminuria 30-300 mg/g). Por lo tanto: G3a A2. G2 es FG 60-89, G3b es 30-44 y A3 es proteinuria > 500 mg/g."
  },
  {
    "numb": 9,
    "id": 83,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 3<br> 48 años, sexo femenino. AP: Obesidad (IMC 32). Diabetes mellitus Tipo 2 diagnosticada hace 10 años, en tratamiento con Metformina 850mg 3 veces por día, última Hb glicosilada 8%. Trae paraclínica solicitada por control: Azoemia 40mg por dl. Creatininemia 1,25 mg por dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI: 50,8 ml por min por 1,73m2. Uricemia 7. Ex orina Proteinas 0,32g<br> ¿Cuál de las siguientes es una medida de nefroprevención adecuada a esta situación clínica?",
    "options": [
      "A. Realizar tratamiento de hiperuricemia",
      "B. Lograr HbA1c menor a 7%",
      "C. Eliminar proteínas de la dieta",
      "D. Suspender Metformina"
    ],
    "answer": [
      "B. Lograr HbA1c menor a 7%"
    ],
    "comment": "En la nefropatía diabética, el control glucémico estricto (HbA1c alrededor de < 7%, individualizado) enlentece la progresión del daño renal. No se recomienda tratar la hiperuricemia asintomática con fines nefroprotectores, ni eliminar las proteínas de la dieta (se recomienda ingesta moderada, aprox. 0,8 g/kg/día, sin restricción extrema por riesgo de desnutrición). La metformina puede mantenerse con FG ≥ 30 ml/min, ajustando dosis cuando el FG baja de 45."
  },
  {
    "numb": 10,
    "id": 84,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 3<br> 48 años, sexo femenino. AP: Obesidad (IMC 32). Diabetes mellitus Tipo 2 diagnosticada hace 10 años, en tratamiento con Metformina 850mg 3 veces por día, última Hb glicosilada 8%. Trae paraclínica solicitada por control: Azoemia 40mg por dl. Creatininemia 1,25 mg por dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI: 50,8 ml por min por 1,73m2. Uricemia 7. Ex orina Proteinas 0,32g<br> Cuál de los siguientes fármacos antidiabéticos orales puede ser usado en un paciente con Enfermedad Renal Crónica con Filtrado Glomerular menor a 30ml por min?",
    "options": [
      "A. Metformina",
      "B. Glimepirida",
      "C. Linagliptina",
      "D. Gliclazida"
    ],
    "answer": [
      "C. Linagliptina"
    ],
    "comment": "La linagliptina (inhibidor de DPP-4) se elimina principalmente por vía biliar/fecal, por lo que no requiere ajuste de dosis y puede usarse con FG < 30 ml/min. La metformina está contraindicada con FG < 30 por riesgo de acidosis láctica. Las sulfonilureas (glimepirida, gliclazida) tienen riesgo de hipoglucemia prolongada en la ERC avanzada y su uso se evita o se restringe."
  },
  {
    "numb": 11,
    "id": 85,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 3<br> 48 años, sexo femenino. AP: Obesidad (IMC 32). Diabetes mellitus Tipo 2 diagnosticada hace 10 años, en tratamiento con Metformina 850mg 3 veces por día, última Hb glicosilada 8%. Trae paraclínica solicitada por control: Azoemia 40mg por dl. Creatininemia 1,25 mg por dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI: 50,8 ml por min por 1,73m2. Uricemia 7. Ex orina Proteinas 0,32g<br> ¿Cuál es la conducta correcta que debe seguir el médico del Primer Nivel de Atención respecto a la interconsulta con el nefrólogo en esta paciente?",
    "options": [
      "A. La interconsulta no es necesaria, ya que la paciente tiene un FGe superior a 45 ml por min",
      "B. La paciente debe iniciar el tratamiento antiproteinurico inmediatamente, y solo requerirá una interconsulta si presenta una caída rápida del FGe mayor o igual a 5 ml por min por año.",
      "C. La paciente solo necesita una primera valoración nefrológica si la albuminuria por creatininuria fuera mayor o igual a 500 mg por g",
      "D. La interconsulta es correcta, ya que todo paciente con proteinuria A2 o mayor debe ser valorado por el nefrólogo y luego seguido en forma conjunta con el médico de PNA."
    ],
    "answer": [
      "D. La interconsulta es correcta, ya que todo paciente con proteinuria A2 o mayor debe ser valorado por el nefrólogo y luego seguido en forma conjunta con el médico de PNA."
    ],
    "comment": "Según las recomendaciones de derivación en ERC, todo paciente con proteinuria categoría A2 o mayor debe tener una valoración nefrológica inicial y luego continuar un seguimiento compartido entre el nefrólogo y el médico del Primer Nivel. Por lo tanto no se espera a un FG < 45, ni a un umbral de 500 mg/g, ni a una caída rápida del FG para interconsultar."
  },
  {
    "numb": 12,
    "id": 86,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "VIÑETA 4<br>  Paciente sexo masculino 68 años, hace changas. No realiza actividad física. AP HTA de larga data irregular control, tratamiento con losartán 100 mg día, tabaquista 20 cigarrillos día desde la juventud en etapa precontemplativa, dislipémico en tratamiento con 10 mg de atorvastatina. Último perfil lipídico: LDL 126. TG 170. HDL 42<br>  MC: dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a izquierda. Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución. <br>  Al examen: Buen estado general. PA 140 por 85 mmHg, IMC 30<br> MMII: Sin edema de mmii. Pulsos pedio ausente a izquierda, pulso presente fino a derecha. <br> Dada la sospecha de patología vascular periférica ¿cuál es la prueba no invasiva de primera línea recomendada para el diagnóstico de la misma?",
    "options": [
      "A. Ecografía Doppler Arterial de extremidades inferiores",
      "B. Angiografía por resonancia magnética .",
      "C. Medición del Índice Tobillo-Brazo.",
      "D. Ecografía Doppler Venosa de miembros inferiores"
    ],
    "answer": [
      "A. Ecografía Doppler Arterial de extremidades inferiores",
      "C. Medición del Índice Tobillo-Brazo."
    ],
    "comment": "El paciente presenta claudicación intermitente con pulsos disminuidos o ausentes: enfermedad arterial periférica. La prueba no invasiva de primera línea es el índice tobillo-brazo (ITB), simple, barato y realizable en el primer nivel (ITB ≤ 0,90 confirma el diagnóstico). La ecografía Doppler arterial es también una prueba no invasiva de primera línea según las guías y se utiliza para confirmar y definir topografía y severidad, por eso la pregunta es ambigua. La angio-RM es un estudio de segunda línea, previo a revascularización, y la ecografía Doppler venosa evalúa el sistema venoso (no corresponde).",
    "isAmbiguous": true
  },
  {
    "numb": 13,
    "id": 87,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "VIÑETA 4<br>  Paciente sexo masculino 68 años, hace changas. No realiza actividad física. AP HTA de larga data irregular control, tratamiento con losartán 100 mg día, tabaquista 20 cigarrillos día desde la juventud en etapa precontemplativa, dislipémico en tratamiento con 10 mg de atorvastatina. Último perfil lipídico: LDL 126. TG 170. HDL 42<br>  MC: dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a izquierda. Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución. <br>  Al examen: Buen estado general. PA 140 por 85 mmHg, IMC 30<br> MMII: Sin edema de mmii. Pulsos pedio ausente a izquierda, pulso presente fino a derecha. <br> Con respecto al valor de corte objetivo de LDL en este paciente, señale la opción correcta:",
    "options": [
      "a. 55 mg por dl",
      "b. 75 mg por dl",
      "c. 100 mg por dl",
      "d. 130 mg por dl"
    ],
    "answer": [
      "a. 55 mg por dl"
    ],
    "comment": "La enfermedad arterial periférica sintomática es una enfermedad cardiovascular ateroesclerótica establecida, por lo que el paciente es de riesgo cardiovascular muy alto. En estos pacientes las guías (ESC/EAS) recomiendan un objetivo de LDL < 55 mg/dl y una reducción de al menos 50% respecto al valor basal. Con LDL de 126 mg/dl en tratamiento con atorvastatina 10 mg, hay que intensificar el tratamiento hipolipemiante."
  },
  {
    "numb": 14,
    "id": 88,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "VIÑETA 4<br>  Paciente sexo masculino 68 años, hace changas. No realiza actividad física. AP HTA de larga data irregular control, tratamiento con losartán 100 mg día, tabaquista 20 cigarrillos día desde la juventud en etapa precontemplativa, dislipémico en tratamiento con 10 mg de atorvastatina. Último perfil lipídico: LDL 126. TG 170. HDL 42<br>  MC: dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a izquierda. Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución. <br>  Al examen: Buen estado general. PA 140 por 85 mmHg, IMC 30<br> MMII: Sin edema de mmii. Pulsos pedio ausente a izquierda, pulso presente fino a derecha. <br> El paciente presenta una PA de 140 por 85 mmHg, ¿cuál es el objetivo de la presión arterial sistólica (PAS) recomendado?",
    "options": [
      "a. PAS menor a 140 mmHg y PAD menor a 90 mmHg",
      "b. PAS menor a 150 mmHg y PAD menor a 80 mmHg.",
      "c. PAS de alrededor de 120-129 mmHg.",
      "d. PAS tan baja como sea razonable (principio ALARA)."
    ],
    "answer": [
      "c. PAS de alrededor de 120-129 mmHg."
    ],
    "comment": "En pacientes con HTA y enfermedad cardiovascular establecida (incluida la enfermedad arterial periférica), las guías actuales (ESC 2024) recomiendan como objetivo una PAS de 120-129 mmHg si el tratamiento es bien tolerado, evitando valores < 120 mmHg. Los objetivos de < 140/90 o < 150 corresponden a recomendaciones previas o a poblaciones más frágiles. No se aplica el principio ALARA en este contexto."
  },
  {
    "numb": 15,
    "id": 89,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "VIÑETA 4<br>  Paciente sexo masculino 68 años, hace changas. No realiza actividad física. AP HTA de larga data irregular control, tratamiento con losartán 100 mg día, tabaquista 20 cigarrillos día desde la juventud en etapa precontemplativa, dislipémico en tratamiento con 10 mg de atorvastatina. Último perfil lipídico: LDL 126. TG 170. HDL 42<br>  MC: dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a izquierda. Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución. <br>  Al examen: Buen estado general. PA 140 por 85 mmHg, IMC 30<br> MMII: Sin edema de mmii. Pulsos pedio ausente a izquierda, pulso presente fino a derecha. <br> Qué recomendación haría con respecto a la actividad física:",
    "options": [
      "a. Evitar caminatas",
      "b. Caminar hasta el umbral del dolor",
      "c. Caminata 500 mts por día",
      "d. Caminar 50 mts más allá del umbral del dolor"
    ],
    "answer": [
      "b. Caminar hasta el umbral del dolor"
    ],
    "comment": "El ejercicio supervisado o estructurado es la base del tratamiento de la claudicación intermitente, ya que mejora la distancia de marcha. La recomendación es caminar hasta que aparece el dolor (umbral de claudicación), detenerse hasta que ceda y volver a caminar, repitiendo el ciclo, en sesiones regulares (idealmente al menos 30-45 min, 3 veces por semana). No se debe evitar la marcha (a) ni fijar metas arbitrarias de distancia (c, d)."
  },
  {
    "numb": 16,
    "id": 90,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "VIÑETA 4<br>  Paciente sexo masculino 68 años, hace changas. No realiza actividad física. AP HTA de larga data irregular control, tratamiento con losartán 100 mg día, tabaquista 20 cigarrillos día desde la juventud en etapa precontemplativa, dislipémico en tratamiento con 10 mg de atorvastatina. Último perfil lipídico: LDL 126. TG 170. HDL 42<br>  MC: dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a izquierda. Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución. <br>  Al examen: Buen estado general. PA 140 por 85 mmHg, IMC 30<br> MMII: Sin edema de mmii. Pulsos pedio ausente a izquierda, pulso presente fino a derecha. <br> Con respecto a la antiagregación plaquetaria que consideraciones haría en esta paciente:",
    "options": [
      "a. Ácido acetil salicílico 100 mg por d",
      "b. No tiene indicación",
      "c. Clopidogrel 150 mg por d",
      "d. Ácido acetil salicílico 325 mg por d"
    ],
    "answer": [
      "a. Ácido acetil salicílico 100 mg por d"
    ],
    "comment": "La enfermedad arterial periférica sintomática tiene indicación de antiagregación como prevención secundaria. La opción de primera línea es el ácido acetilsalicílico en dosis bajas (75-100 mg/día); el clopidogrel (75 mg/día, no 150) es una alternativa en caso de intolerancia o contraindicación a la aspirina. No hay beneficio adicional con dosis mayores de aspirina (325 mg) y sí más riesgo de sangrado."
  },
  {
    "numb": 17,
    "id": 91,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Ojo rojo y patología palpebral (Orzuelo y chalazión)",
    "question": "VIÑETA 5<br> Paciente mujer de 35 años, secretaria, que acude a la consulta de PNA. Sin AP a destacar. Refiere un cuadro de 48 horas de evolución caracterizado por dolor y tumefacción en el párpado superior derecho (OD). Refiere sensibilidad al tacto en la zona afectada. Niega lagrimeo excesivo o secreciones que aglutinen las pestañas. Niega disminución de la agudeza visual, fotofobia intensa o dolor ocular profundo. Manifiesta: “Me salió un bulto muy doloroso en el ojo“<br> Examen Físico Ocular (OD): Inspección Palpebral: Se observa una tumefacción roja, bien delimitada y circunscrita, localizada en el borde libre del párpado superior derecho. La lesión es sensible a la palpación. Conjuntiva y Córnea: Sin hiperemia significativa ni alteraciones en la transparencia corneal. Basándose en la presentación clínica, el diagnóstico más probable en este caso es que se trata de un orzuelo. <br> Cuál es la estructura anatómica principalmente afectada en este cuadro?",
    "options": [
      "A. Glándula de Meibomio",
      "B. Glándula de Zeiss o de Moll",
      "C. Conjuntiva tarsal",
      "D. Conducto nasolagrimal"
    ],
    "answer": [
      "B. Glándula de Zeiss o de Moll"
    ],
    "comment": "El orzuelo es una infección aguda (habitualmente estafilocócica) de las glándulas del párpado. El orzuelo externo se ubica en el borde libre palpebral y compromete las glándulas de Zeiss (sebáceas) o de Moll (sudoríparas), como en este caso. El orzuelo interno compromete las glándulas de Meibomio (tarsales) y se manifiesta en la cara conjuntival. Si la glándula de Meibomio se obstruye de forma crónica, no dolorosa, se forma un chalazión. El conducto nasolagrimal se compromete en la dacriocistitis."
  },
  {
    "numb": 18,
    "id": 92,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Ojo rojo y patología palpebral (Orzuelo y chalazión)",
    "question": "VIÑETA 5<br> Paciente mujer de 35 años, secretaria, que acude a la consulta de PNA. Sin AP a destacar. Refiere un cuadro de 48 horas de evolución caracterizado por dolor y tumefacción en el párpado superior derecho (OD). Refiere sensibilidad al tacto en la zona afectada. Niega lagrimeo excesivo o secreciones que aglutinen las pestañas. Niega disminución de la agudeza visual, fotofobia intensa o dolor ocular profundo. Manifiesta: “Me salió un bulto muy doloroso en el ojo“<br> Examen Físico Ocular (OD): Inspección Palpebral: Se observa una tumefacción roja, bien delimitada y circunscrita, localizada en el borde libre del párpado superior derecho. La lesión es sensible a la palpación. Conjuntiva y Córnea: Sin hiperemia significativa ni alteraciones en la transparencia corneal. Basándose en la presentación clínica, el diagnóstico más probable en este caso es que se trata de un orzuelo. <br> ¿Cuál sería el manejo inicial más apropiado para esta paciente en el Primer Nivel de Atención?",
    "options": [
      "A. Incisión y curetaje de la lesión.",
      "B. Colirio de corticosteroides para reducir la inflamación.",
      "C. Compresas de agua tibia y antibiótico tópico (colirios o ungüentos).",
      "D. Interconsulta con Oftalmología para evaluar compromiso de la agudeza visual."
    ],
    "answer": [
      "C. Compresas de agua tibia y antibiótico tópico (colirios o ungüentos)."
    ],
    "comment": "Es un orzuelo sin signos de alarma (sin disminución de la agudeza visual, sin compromiso corneal ni celulitis). El manejo inicial es conservador en el primer nivel: compresas tibias varias veces al día para favorecer el drenaje espontáneo, higiene palpebral y antibiótico tópico. La incisión y el curetaje se reservan para lesiones que no drenan ni resuelven (especialmente chalazión persistente) y los corticoides tópicos no están indicados. La derivación se plantea ante signos de alarma, no de entrada."
  },
  {
    "numb": 19,
    "id": 93,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Urgencias oftalmológicas y uveítis anterior",
    "question": "VIÑETA 6<br> Paciente mujer de 45 años, con antecedentes de enfermedad autoinmune no especificada. Acude a la consulta refiriendo un cuadro de 24 horas de evolución en el ojo derecho (OD). Describe un dolor ocular de intensidad 8 por 10, con sensación de cuerpo extraño. Refiere que la visión está notablemente borrosa, que no mejora al parpadear. Niega secreciones, aunque presenta lagrimeo y sensibilidad a la luz. <br> Examen Físico Ocular (OD): Agudeza Visual (AV): AVSC OD 4 por 10. AVSC OI 10 por 10. Inspección: Conjuntiva y Esclera: Se observa hiperemia concentrada principalmente alrededor de la córnea (limbo esclerocorneal), la cual es de color violáceo Pupila: Reflejo fotomotor directo algo enlentecido. <br> Basándose en los signos de alarma presentes en este caso, ¿qué dos hallazgos clínicos obligan a sospechar una patología ocular grave?",
    "options": [
      "A. Lagrimeo y fotofobia leve.",
      "B. Antecedente de enfermedad autoinmune y edad.",
      "C. Dolor ocular y disminución de la agudeza visual (AV).",
      "D. Hiperemia conjuntival máxima en el fondo de saco y secreciones."
    ],
    "answer": [
      "C. Dolor ocular y disminución de la agudeza visual (AV)."
    ],
    "comment": "En el ojo rojo, los signos de alarma que obligan a pensar en patología grave (uveítis, queratitis, glaucoma agudo, escleritis) son el dolor ocular intenso y la disminución de la agudeza visual (también fotofobia intensa, alteraciones pupilares y compromiso corneal). En la conjuntivitis la AV se mantiene normal, hay hiperemia más marcada en los fondos de saco y secreción, y el dolor es leve o sólo molestia/ardor."
  },
  {
    "numb": 20,
    "id": 94,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Urgencias oftalmológicas y uveítis anterior",
    "question": "VIÑETA 6<br> Paciente mujer de 45 años, con antecedentes de enfermedad autoinmune no especificada. Acude a la consulta refiriendo un cuadro de 24 horas de evolución en el ojo derecho (OD). Describe un dolor ocular de intensidad 8 por 10, con sensación de cuerpo extraño. Refiere que la visión está notablemente borrosa, que no mejora al parpadear. Niega secreciones, aunque presenta lagrimeo y sensibilidad a la luz. <br> Examen Físico Ocular (OD): Agudeza Visual (AV): AVSC OD 4 por 10. AVSC OI 10 por 10. Inspección: Conjuntiva y Esclera: Se observa hiperemia concentrada principalmente alrededor de la córnea (limbo esclerocorneal), la cual es de color violáceo Pupila: Reflejo fotomotor directo algo enlentecido. <br> ¿Cuál de las siguientes patologías -frecuente causa de ojo rojo doloroso con disminución de AV- se asocia a la presentación clínica de esta paciente?",
    "options": [
      "A. Conjuntivitis (viral o bacteriana).",
      "B. Queratitis herpética",
      "C. Hemorragia subconjuntival.",
      "D. Iridociclitis o Uveítis Anterior."
    ],
    "answer": [
      "D. Iridociclitis o Uveítis Anterior."
    ],
    "comment": "Ojo rojo doloroso con fotofobia, lagrimeo, disminución de la AV, hiperemia periquerática (inyección ciliar, color violáceo alrededor del limbo) y pupila con reflejo enlentecido, en una paciente con enfermedad autoinmune (asociación frecuente), sugiere uveítis anterior (iridociclitis). La conjuntivitis no disminuye la AV, la hemorragia subconjuntival es indolora y la queratitis herpética se acompaña de lesión corneal (úlcera dendrítica), sin que se describa aquí."
  },
  {
    "numb": 21,
    "id": 95,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Urgencias oftalmológicas y uveítis anterior",
    "question": "VIÑETA 6<br> Paciente mujer de 45 años, con antecedentes de enfermedad autoinmune no especificada. Acude a la consulta refiriendo un cuadro de 24 horas de evolución en el ojo derecho (OD). Describe un dolor ocular de intensidad 8 por 10, con sensación de cuerpo extraño. Refiere que la visión está notablemente borrosa, que no mejora al parpadear. Niega secreciones, aunque presenta lagrimeo y sensibilidad a la luz. <br> Examen Físico Ocular (OD): Agudeza Visual (AV): AVSC OD 4 por 10. AVSC OI 10 por 10. Inspección: Conjuntiva y Esclera: Se observa hiperemia concentrada principalmente alrededor de la córnea (limbo esclerocorneal), la cual es de color violáceo Pupila: Reflejo fotomotor directo algo enlentecido. <br> Considerando el registro de la Agudeza Visual (AVSC OD 4 por 10), ¿cuál es la conducta inmediata más adecuada para esta paciente desde el PNA?",
    "options": [
      "A. Indicar compresas tibias y ungüento antibiótico tópico.",
      "B. Citar para control en 48 horas y reevaluar la AV.",
      "C. Administrar colirios vasoconstrictores para mejorar el aspecto del ojo.",
      "D. Derivación inmediata a consulta con oftalmólogo"
    ],
    "answer": [
      "D. Derivación inmediata a consulta con oftalmólogo"
    ],
    "comment": "Ojo rojo doloroso con disminución de la AV es una urgencia oftalmológica por riesgo de pérdida visual permanente (sinequias, glaucoma secundario, catarata). El primer nivel debe derivar de forma inmediata al oftalmólogo, sin demorar ni iniciar tratamientos empíricos. Los vasoconstrictores y los antibióticos tópicos no corresponden y enmascaran el cuadro, y diferir el control 48 h es inadecuado."
  },
  {
    "numb": 22,
    "id": 96,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Trastornos de ansiedad y pánico",
    "question": "VIÑETA 7 <br> Mariana, 35 años, sana, consulta en policlínica del Primer Nivel de Atención (PNA) por una historia de ocho meses de episodios recurrentes e inesperados de miedo intenso y malestar. Los episodios se caracterizan por alcanzar su máxima intensidad en pocos minutos y se acompañan de palpitaciones, taquicardia, dolor torácico, mareos y sensación subjetiva de asfixia o ahogo. <br> Desarrolló una preocupación persistente acerca de la reiteración de las crisis. En consecuencia, ha modificado su comportamiento evitando el transporte público y las situaciones que implican esfuerzo físico, lo que le ha generado serias dificultades para continuar su funcionamiento en los ámbitos laboral y social. Niega consumo problemático de alcohol u otras sustancias. <br> De acuerdo con la clasificación diagnóstica del DSM V, la manifestación clínica principal descrita es indicativa de:",
    "options": [
      "A. Fobia Específica",
      "B. Trastorno de Pánico",
      "C. Agorafobia",
      "D. Trastorno de Ansiedad Generalizada (TAG)"
    ],
    "answer": [
      "B. Trastorno de Pánico"
    ],
    "comment": "El DSM-5 define el trastorno de pánico por crisis de pánico inesperadas y recurrentes (miedo intenso con pico en minutos y síntomas como palpitaciones, disnea, dolor torácico, mareo), seguidas de al menos un mes de preocupación persistente por nuevas crisis y/o cambios de conducta desadaptativos (evitación). Es la manifestación principal aquí. Las conductas de evitación pueden sugerir agorafobia, pero ésta es secundaria. La fobia específica se desencadena por un estímulo concreto y el TAG cursa con preocupación excesiva y crónica sobre múltiples temas, sin crisis paroxísticas."
  },
  {
    "numb": 23,
    "id": 97,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Trastornos de ansiedad y pánico",
    "question": "VIÑETA 7 <br> Mariana, 35 años, sana, consulta en policlínica del Primer Nivel de Atención (PNA) por una historia de ocho meses de episodios recurrentes e inesperados de miedo intenso y malestar. Los episodios se caracterizan por alcanzar su máxima intensidad en pocos minutos y se acompañan de palpitaciones, taquicardia, dolor torácico, mareos y sensación subjetiva de asfixia o ahogo. <br> Desarrolló una preocupación persistente acerca de la reiteración de las crisis. En consecuencia, ha modificado su comportamiento evitando el transporte público y las situaciones que implican esfuerzo físico, lo que le ha generado serias dificultades para continuar su funcionamiento en los ámbitos laboral y social. Niega consumo problemático de alcohol u otras sustancias. <br> Considerando el cuadro clínico, ¿cómo se clasificaría la gravedad del mismo en esta paciente?",
    "options": [
      "A. Leve",
      "B. Moderada",
      "C. Grave",
      "D. No se puede determinar la gravedad sin la herramienta SAFE-T"
    ],
    "answer": [
      "C. Grave"
    ],
    "comment": "La gravedad de los trastornos de ansiedad se establece por la intensidad de los síntomas, la frecuencia de las crisis y, sobre todo, el grado de deterioro funcional. En este caso hay 8 meses de evolución, evitación de situaciones cotidianas (transporte público, esfuerzo físico) y serias dificultades laborales y sociales, lo que indica un cuadro grave. La herramienta SAFE-T es para evaluar riesgo suicida, no para determinar la gravedad del trastorno de pánico."
  },
  {
    "numb": 24,
    "id": 98,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Trastornos de ansiedad y pánico",
    "question": "VIÑETA 7 <br> Mariana, 35 años, sana, consulta en policlínica del Primer Nivel de Atención (PNA) por una historia de ocho meses de episodios recurrentes e inesperados de miedo intenso y malestar. Los episodios se caracterizan por alcanzar su máxima intensidad en pocos minutos y se acompañan de palpitaciones, taquicardia, dolor torácico, mareos y sensación subjetiva de asfixia o ahogo. <br> Desarrolló una preocupación persistente acerca de la reiteración de las crisis. En consecuencia, ha modificado su comportamiento evitando el transporte público y las situaciones que implican esfuerzo físico, lo que le ha generado serias dificultades para continuar su funcionamiento en los ámbitos laboral y social. Niega consumo problemático de alcohol u otras sustancias. <br> Para Mariana, el enfoque terapéutico más adecuado de primera línea, según el abordaje escalonado, debe considerar:",
    "options": [
      "A. Psicoterapia individual o grupal",
      "B. Monoterapia con benzodiazepinas",
      "C. ISRS en monoterapia",
      "D. Abordaje mixto (ISRS + Bzdp + psicoterapia)"
    ],
    "answer": [
      "D. Abordaje mixto (ISRS + Bzdp + psicoterapia)"
    ],
    "comment": "En el abordaje escalonado, la intensidad del tratamiento depende de la gravedad. En un cuadro grave con importante deterioro funcional se indica un abordaje combinado: ISRS (tratamiento de base), benzodiazepinas por tiempo corto como puente hasta que el ISRS haga efecto (por su latencia y la posible ansiedad inicial) y psicoterapia (TCC). La monoterapia con benzodiazepinas no es adecuada por el riesgo de dependencia y porque no trata el trastorno a largo plazo. Psicoterapia o ISRS solos se reservan para cuadros leves a moderados."
  },
  {
    "numb": 25,
    "id": 99,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Trastornos de ansiedad y pánico",
    "question": "VIÑETA 7 <br> Mariana, 35 años, sana, consulta en policlínica del Primer Nivel de Atención (PNA) por una historia de ocho meses de episodios recurrentes e inesperados de miedo intenso y malestar. Los episodios se caracterizan por alcanzar su máxima intensidad en pocos minutos y se acompañan de palpitaciones, taquicardia, dolor torácico, mareos y sensación subjetiva de asfixia o ahogo. <br> Desarrolló una preocupación persistente acerca de la reiteración de las crisis. En consecuencia, ha modificado su comportamiento evitando el transporte público y las situaciones que implican esfuerzo físico, lo que le ha generado serias dificultades para continuar su funcionamiento en los ámbitos laboral y social. Niega consumo problemático de alcohol u otras sustancias. <br> Si se decide iniciar tratamiento farmacológico con ISRS, ¿qué información clave debe transmitirse a la paciente con respecto al inicio del efecto terapéutico?",
    "options": [
      "A. Los ISRS actúan en la primera semana, por lo que si no hay mejoría en 7 días debe suspenderlos",
      "B. Los ISRS son adictivos, por lo que debe tomarlos cuando experimente una crisis",
      "C. El tratamiento se mantendrá durante un periodo agudo de 12 semanas, luego debe ser suspendido.",
      "D. La respuesta clínica significativa no es inmediata."
    ],
    "answer": [
      "D. La respuesta clínica significativa no es inmediata."
    ],
    "comment": "Los ISRS tienen una latencia de acción de 2 a 4 semanas (respuesta completa entre 6 y 12 semanas), por lo que es fundamental informar a la paciente para favorecer la adherencia y evitar la suspensión precoz. Deben tomarse a diario y no a demanda, no generan dependencia, y el tratamiento debe mantenerse varios meses (habitualmente 12 meses o más) tras la remisión, con retirada gradual, no suspenderse a las 12 semanas."
  },
  {
    "numb": 26,
    "id": 100,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 8 <br> Ana, 30 años, procedente de Canelones, vive con su hijo Santiago de 11 meses. Administrativa. Concurre con resultado de paraclínica solicitada en Control de Salud para actividad laboral. Paraclínica VDRL 16UI. Resto en rango para edad y sexo. Se presenta asintomática. En pareja desde hace 9 meses, usa como método anticonceptivo el implante hormonal subdérmico, no utilizan método de barrera. Pareja asintomática. Niega antecedentes de enfermedades de transmisión sexual. Trae carné obstétrico de gestación de Santiago donde constan HIV y VDRL no reactivos en todos los trimestres. AP: Portadora de Lupus eritematoso sistémico en tratamiento medicamentoso. Examen físico Normal, sin lesiones en piel, sin Síndrome focal neurológico. <br> Con respecto a los resultados de la paraclínica en esta paciente:",
    "options": [
      "A. El VDRL es falso positivo para sífilis en esta paciente por su enfermedad autoinmune",
      "B. El VDRL se tiene que repetir ya que es su valor no es suficiente para el diagnóstico",
      "C. El valor de 16UI permite realizar diagnóstico de sífilis secundaria",
      "D. Por presentar una VDRL de 16 UI realizamos el planteo diagnóstico de Sífilis."
    ],
    "answer": [
      "D. Por presentar una VDRL de 16 UI realizamos el planteo diagnóstico de Sífilis."
    ],
    "comment": "Un VDRL con título alto (16 UI; los falsos positivos biológicos, como los del lupus, suelen tener títulos bajos, ≤ 4-8) en una paciente con VDRL negativo hace aproximadamente un año y nueva pareja sin método de barrera permite plantear el diagnóstico de sífilis. En la práctica asistencial uruguaya, ante VDRL ≥ 8 UI en contexto epidemiológico compatible se plantea y se trata el diagnóstico, sin demorar el tratamiento. No se puede afirmar que sea secundaria porque no hay síntomas ni signos (la paciente está asintomática), por lo que corresponde a sífilis latente. Las pruebas treponémicas se solicitan como confirmación, pero no deben retrasar el tratamiento."
  },
  {
    "numb": 27,
    "id": 101,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 8 <br> Ana, 30 años, procedente de Canelones, vive con su hijo Santiago de 11 meses. Administrativa. Concurre con resultado de paraclínica solicitada en Control de Salud para actividad laboral. Paraclínica VDRL 16UI. Resto en rango para edad y sexo. Se presenta asintomática. En pareja desde hace 9 meses, usa como método anticonceptivo el implante hormonal subdérmico, no utilizan método de barrera. Pareja asintomática. Niega antecedentes de enfermedades de transmisión sexual. Trae carné obstétrico de gestación de Santiago donde constan HIV y VDRL no reactivos en todos los trimestres. AP: Portadora de Lupus eritematoso sistémico en tratamiento medicamentoso. Examen físico Normal, sin lesiones en piel, sin Síndrome focal neurológico. <br> En relación a la prueba VDRL en esta paciente:",
    "options": [
      "A. Se trata de una prueba treponémica que permite el diagnóstico de Sífilis.",
      "B. Su valor puede ser intercambiable con RPR para el seguimiento",
      "C. Es una prueba no treponémica que permite el diagnóstico y seguimiento",
      "D. Detecta anticuerpos específicos contra antígenos treponémicos"
    ],
    "answer": [
      "C. Es una prueba no treponémica que permite el diagnóstico y seguimiento"
    ],
    "comment": "El VDRL es una prueba no treponémica (detecta anticuerpos anticardiolipina, no específicos) que se informa de forma cuantitativa, por lo que sirve para diagnóstico y para seguimiento de la respuesta al tratamiento (descenso de títulos). Las pruebas treponémicas (FTA-abs, TPHA, MHA-TP, EIA) detectan anticuerpos específicos contra T. pallidum y permanecen positivas de por vida. VDRL y RPR no son intercambiables, porque sus títulos difieren, por lo que el seguimiento debe hacerse siempre con la misma técnica."
  },
  {
    "numb": 28,
    "id": 102,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 8 <br> Ana, 30 años, procedente de Canelones, vive con su hijo Santiago de 11 meses. Administrativa. Concurre con resultado de paraclínica solicitada en Control de Salud para actividad laboral. Paraclínica VDRL 16UI. Resto en rango para edad y sexo. Se presenta asintomática. En pareja desde hace 9 meses, usa como método anticonceptivo el implante hormonal subdérmico, no utilizan método de barrera. Pareja asintomática. Niega antecedentes de enfermedades de transmisión sexual. Trae carné obstétrico de gestación de Santiago donde constan HIV y VDRL no reactivos en todos los trimestres. AP: Portadora de Lupus eritematoso sistémico en tratamiento medicamentoso. Examen físico Normal, sin lesiones en piel, sin Síndrome focal neurológico. <br> ¿Qué tratamiento farmacológico indicaría?",
    "options": [
      "A. Penicilina G benzatínica. 2.4 millones de unidades IM, dosis única.",
      "B. Penicilina G benzatínica. 2.4 millones de unidades IM, 2 dosis separadas por 1 semana.",
      "C. Penicilina G benzatínica. 2.4 millones de unidades IM, 3 dosis separadas por 1 semana.",
      "D. Penicilina G Cristalina. 18 - 24 millones de unidades IM, dosis única."
    ],
    "answer": [
      "A. Penicilina G benzatínica. 2.4 millones de unidades IM, dosis única."
    ],
    "comment": "Con VDRL negativo hace menos de un año, la infección es de menos de 1 año de evolución (sífilis reciente: primaria, secundaria o latente precoz), cuyo tratamiento es penicilina G benzatínica 2,4 millones UI IM en dosis única. Se necesitan 3 dosis semanales en sífilis latente tardía o de duración desconocida. La penicilina G cristalina endovenosa en altas dosis se reserva para la neurosífilis (y no se administra por vía IM). La paciente no presenta síntomas neurológicos."
  },
  {
    "numb": 29,
    "id": 103,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 8 <br> Ana, 30 años, procedente de Canelones, vive con su hijo Santiago de 11 meses. Administrativa. Concurre con resultado de paraclínica solicitada en Control de Salud para actividad laboral. Paraclínica VDRL 16UI. Resto en rango para edad y sexo. Se presenta asintomática. En pareja desde hace 9 meses, usa como método anticonceptivo el implante hormonal subdérmico, no utilizan método de barrera. Pareja asintomática. Niega antecedentes de enfermedades de transmisión sexual. Trae carné obstétrico de gestación de Santiago donde constan HIV y VDRL no reactivos en todos los trimestres. AP: Portadora de Lupus eritematoso sistémico en tratamiento medicamentoso. Examen físico Normal, sin lesiones en piel, sin Síndrome focal neurológico. <br> En relación a la conducta con la pareja:",
    "options": [
      "A. Debe realizarse el diagnóstico con pruebas treponémicas para comenzar tratamiento.",
      "B. Se puede iniciar tratamiento con penicilina benzatínica sin realizarle VDRL",
      "C. Se debe indicar suspender relaciones sexuales hasta confirmar el diagnóstico",
      "D. Hay que brindar sus datos al MSP por lo obligatorio de la denuncia"
    ],
    "answer": [
      "B. Se puede iniciar tratamiento con penicilina benzatínica sin realizarle VDRL"
    ],
    "comment": "Los contactos sexuales de un caso de sífilis reciente deben recibir tratamiento presuntivo con penicilina benzatínica 2,4 millones UI IM en dosis única, aun sin resultados de laboratorio y siendo asintomáticos, ya que pueden estar en período de incubación o con serología aún negativa. No hace falta esperar pruebas treponémicas. Se recomienda abstenerse de relaciones sexuales hasta completar el tratamiento (y que las lesiones, si las hay, se resuelvan), pero eso no es una condición para iniciarlo. La notificación obligatoria se realiza por el equipo de salud con los datos del caso y no depende de brindar los datos de la pareja de forma obligatoria."
  },
  {
    "numb": 30,
    "id": 104,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 8 <br> Ana, 30 años, procedente de Canelones, vive con su hijo Santiago de 11 meses. Administrativa. Concurre con resultado de paraclínica solicitada en Control de Salud para actividad laboral. Paraclínica VDRL 16UI. Resto en rango para edad y sexo. Se presenta asintomática. En pareja desde hace 9 meses, usa como método anticonceptivo el implante hormonal subdérmico, no utilizan método de barrera. Pareja asintomática. Niega antecedentes de enfermedades de transmisión sexual. Trae carné obstétrico de gestación de Santiago donde constan HIV y VDRL no reactivos en todos los trimestres. AP: Portadora de Lupus eritematoso sistémico en tratamiento medicamentoso. Examen físico Normal, sin lesiones en piel, sin Síndrome focal neurológico. <br> En relación al seguimiento en esta paciente:",
    "options": [
      "A. Lo realiza con las pruebas treponémicas a los 2, 4 y 6 meses.",
      "B. Se debe hacer con la misma prueba no treponémica que se realizó el diagnóstico.",
      "C. Se debe realizar el seguimiento con pruebas treponémicas por antecedente de Lupus.",
      "D. Luego del tratamiento se la cita en 4 meses para control."
    ],
    "answer": [
      "B. Se debe hacer con la misma prueba no treponémica que se realizó el diagnóstico."
    ],
    "comment": "El seguimiento se realiza con pruebas no treponémicas cuantitativas (VDRL), siempre con la misma técnica y preferentemente en el mismo laboratorio, para poder comparar títulos. Se espera una disminución de al menos 4 veces el título (2 diluciones) a los 6 meses en sífilis reciente. Las pruebas treponémicas son diagnósticas y quedan positivas de por vida, por lo que no sirven para seguimiento (tampoco en lupus). Los controles son más frecuentes que a los 4 meses (habitualmente a los 3, 6 y 12 meses)."
  },
  {
    "numb": 31,
    "id": 105,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Comunicación de malas noticias",
    "question": "VIÑETA 9 <br>  María está haciendo una suplencia. Luego de revisar las imágenes de la paciente le dice “... por lo que se informa aquí su enfermedad ha avanzado a pesar del tratamiento oncoespecífico. Su enfermedad no tiene posibilidad de curación lo importante ahora será derivarla a paliativos.“ <br>  El paciente queda en silencio, con expresión de desconcierto, mientras la médica continúa explicando el plan de cuidados. <br> En la situación descrita, ¿qué aspecto del modelo EPICEE se ve transgredido en esta entrevista.",
    "options": [
      "A. Entorno",
      "B. Percepción",
      "C. Estrategia",
      "D. Comunicación"
    ],
    "answer": [
      "B. Percepción"
    ],
    "comment": "El protocolo EPICEE para comunicar malas noticias incluye: Entorno, Percepción del paciente, Invitación, Conocimiento, Empatía (emociones) y Estrategia/resumen. La médica da la noticia sin explorar antes qué sabe y qué entiende la paciente de su enfermedad (Percepción), y tampoco pregunta cuánto quiere saber (Invitación). Además, no responde a las emociones (Empatía) y continúa con el plan sin comprobar su comprensión. Entre las opciones, el paso transgredido más claramente es Percepción."
  },
  {
    "numb": 32,
    "id": 106,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Comunicación de malas noticias",
    "question": "VIÑETA 10<br> En la consulta con mastólogo, una paciente de 40 años recibe la noticia de que su lesión mamaria probablemente sea maligna y requerirá cirugía. Comienza a llorar y dice: “No entiendo por qué me pasa esto“ <br> ¿Cuál de las siguientes respuestas del cirujano refleja una comunicación empática y adecuada según el protocolo EPICEE?",
    "options": [
      "A. “No se preocupe, hoy en día el cáncer de mama tiene muy buen pronóstico y saldrá adelante“",
      "B. “No podemos saber nada seguro hasta que operemos, si está angustiada puedo recetarle un antidepresivo.“",
      "C. “Entiendo que esto la asuste; es una situación difícil. Estoy aquí para explicarle cada paso.“",
      "D. “Llorar no ayuda, lo importante es que se concentre en la cirugía y confiar que será exitosa“."
    ],
    "answer": [
      "C. “Entiendo que esto la asuste; es una situación difícil. Estoy aquí para explicarle cada paso.“"
    ],
    "comment": "En el paso de Empatía del protocolo EPICEE se reconoce y nombra la emoción del paciente, se valida y se ofrece acompañamiento. La opción C lo hace: reconoce el miedo, normaliza la situación y asegura apoyo. Las otras opciones son inadecuadas: A da una tranquilidad falsa y minimiza, B medicaliza una reacción normal y no valida la emoción, D invalida la emoción y reprende a la paciente."
  },
  {
    "numb": 33,
    "id": 107,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Dolor (semiología, dimensiones y dolor crónico)",
    "question": "VIÑETA 11. <br> Un paciente de 58 años operado de colecistectomía laparoscópica refiere dolor abdominal persistente de moderada intensidad (EVA 6), a pesar de haber recibido analgesia. Comenta: “No me creen cuando digo que me duele, ya me dijeron que eso es normal“. Se muestra irritable y angustiado. <br> Cuál de las siguientes afirmaciones refleja el abordaje más adecuado del dolor en este paciente?",
    "options": [
      "A. El dolor postoperatorio no requiere reevaluación en las primeras 12 horas si ya se indicó analgesia estándar para su abordaje.",
      "B. La intensidad del dolor debe valorarse según parámetros objetivos más que según el relato del paciente",
      "C. El dolor es una experiencia subjetiva que debe ser validada y se ve influenciada por diversos factores.",
      "D. La irritabilidad del paciente se deba a ansiedad y no al dolor, por lo que debe priorizarse la contención verbal."
    ],
    "answer": [
      "C. El dolor es una experiencia subjetiva que debe ser validada y se ve influenciada por diversos factores."
    ],
    "comment": "La IASP define el dolor como una experiencia sensorial y emocional desagradable, por lo que es siempre subjetivo y está influido por factores biológicos, psicológicos y sociales (ansiedad, experiencias previas, contexto). El autorreporte del paciente (EVA) es el patrón de referencia para valorarlo y se debe creer y validar. Además, se debe reevaluar de forma periódica tras indicar analgesia (A es incorrecta) y no atribuir la irritabilidad solo a ansiedad (D) ni basarse en parámetros objetivos por sobre su relato (B)."
  },
  {
    "numb": 34,
    "id": 108,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Adherencia terapéutica",
    "question": "VIÑETA 12<br> María, 63 años, fue intervenida de una colecistectomía por vía laparoscópica y recibe el alta con indicaciones de control, dieta liviana y medicación reglada. <br> En la consulta de seguimiento refiere no haber cumplido con la dieta ni asistir al control, y haber suspendido los analgésicos “porque me caían mal“. Además, dice que no entendió hasta cuándo tenía que seguir la indicación medicamentosa. <br> Según el modelo de la OMS sobre adherencia terapéutica, ¿cuál de los siguientes factores deberían indagarse mejor en éste caso?",
    "options": [
      "A. Factores relacionados con la enfermedad",
      "B. Factores relacionados con el tratamiento",
      "C. Factores socioeconómicos",
      "D. Factores relacionados con el sistema de salud"
    ],
    "answer": [
      "B. Factores relacionados con el tratamiento"
    ],
    "comment": "El modelo de la OMS agrupa los factores de adherencia en 5 dimensiones: socioeconómicos, del sistema/equipo de salud, de la enfermedad, del tratamiento y del paciente. Los problemas descritos (efectos adversos de los analgesicos, indicaciones poco claras sobre duración, complejidad de las indicaciones de dieta y control) corresponden a factores relacionados con el tratamiento, que son los que conviene indagar mejor."
  },
  {
    "numb": 35,
    "id": 109,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "VIÑETA 12<br> María, 63 años, fue intervenida de una colecistectomía por vía laparoscópica y recibe el alta con indicaciones de control, dieta liviana y medicación reglada. <br> En la consulta de seguimiento refiere no haber cumplido con la dieta ni asistir al control, y haber suspendido los analgésicos “porque me caían mal“. Además, dice que no entendió hasta cuándo tenía que seguir la indicación medicamentosa. <br> Antes de la cirugía, la paciente había decidido dejar de fumar por recomendación del cirujano. “Hice un gran esfuerzo“. En la consulta de seguimiento, refiere: “...Soy un desastre... intenté no fumar... pero todo es difícil ...volví a fumar dos o tres veces.“ <br>Identifica la etapa de Motivación para el cambio que transita esta paciente en la entrevista de control con respecto al hábito tabáquico.",
    "options": [
      "A. Contemplación",
      "B. Recaída",
      "C. Pre-contemplación",
      "D. Mantenimiento"
    ],
    "answer": [
      "B. Recaída"
    ],
    "comment": "En el modelo transteórico de Prochaska y DiClemente las etapas son: precontemplación, contemplación, preparación, acción, mantenimiento y recaída. La paciente había decidido dejar de fumar y lo logró durante un tiempo (acción) pero volvió a fumar, lo que corresponde a recaída. Es parte normal del proceso de cambio y debe abordarse sin culpabilizar, reforzando lo logrado y retomando el ciclo (reevaluando la motivación y planteando nuevamente la acción)."
  },
  {
    "numb": 36,
    "id": 110,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "VIÑETA 13 <br> Jorge, de 26 años, consulta a Medicina en Primer Nivel de Atención por irritabilidad y ansiedad, insomnio, agitación, aumento del apetito y pesadillas. <br> En la anamnesis, se identifica que hace 5 días ha cesado el consumo de más de 5 años de cocaína. Asimismo, ha consumido de forma intermitente marihuana, cigarrillo y pasta base de cocaína. Expresa necesitar ayuda para dejar las drogas y refiere que el consumo le ha ocasionado problemas en distintas situaciones. Señala haber tenido discusiones intensas con su ex-pareja (Renata, 24 años), madre de su hija. Relata que cuando consumía se sentía muy exaltado e irritable: “le hablaba mal, le gritaba, me ponía controlador“ (...) “le decía cosas horribles, que no quiero ni repetir“. Dichos episodios ocurrían casi a diario, muchas veces, delante de la niña. Jorge optó por irse de la casa, a vivir con su madre, porque no toleraba continuar exponiendo a su ex-pareja y su hija a lo que llama sus “arrebatos de ira“. <br> De acuerdo al DSM-V, ¿a qué clasificación corresponde la sintomatología de Jorge?",
    "options": [
      "A. Intoxicación",
      "B. Abstinencia",
      "C. Tolerancia",
      "D. Ansiedad"
    ],
    "answer": [
      "B. Abstinencia"
    ],
    "comment": "Según el DSM-5, la abstinencia es el conjunto de síntomas que aparece al cesar o reducir un consumo prolongado e intenso de una sustancia. En la abstinencia de estimulantes (cocaína) hay disforia, fatiga, sueños vívidos y desagradables, insomnio o hipersomnia, aumento del apetito y agitación o enlentecimiento psicomotor, como en este paciente (5 días sin consumir, tras más de 5 años). La intoxicación ocurre durante o poco después del consumo, la tolerancia es la necesidad de dosis crecientes para lograr el efecto, y la ansiedad es sólo un síntoma, no una clasificación."
  },
  {
    "numb": 37,
    "id": 111,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "VIÑETA 13 <br> Jorge, de 26 años, consulta a Medicina en Primer Nivel de Atención por irritabilidad y ansiedad, insomnio, agitación, aumento del apetito y pesadillas. <br> En la anamnesis, se identifica que hace 5 días ha cesado el consumo de más de 5 años de cocaína. Asimismo, ha consumido de forma intermitente marihuana, cigarrillo y pasta base de cocaína. Expresa necesitar ayuda para dejar las drogas y refiere que el consumo le ha ocasionado problemas en distintas situaciones. Señala haber tenido discusiones intensas con su ex-pareja (Renata, 24 años), madre de su hija. Relata que cuando consumía se sentía muy exaltado e irritable: “le hablaba mal, le gritaba, me ponía controlador“ (...) “le decía cosas horribles, que no quiero ni repetir“. Dichos episodios ocurrían casi a diario, muchas veces, delante de la niña. Jorge optó por irse de la casa, a vivir con su madre, porque no toleraba continuar exponiendo a su ex-pareja y su hija a lo que llama sus “arrebatos de ira“. <br> Teniendo en cuenta la relación de Jorge con la cocaína, ¿qué tipo de consumo tiene?",
    "options": [
      "A. Uso recreativo",
      "B. Uso experimental",
      "C. Uso habitual",
      "D. Uso dependiente"
    ],
    "answer": [
      "D. Uso dependiente"
    ],
    "comment": "Jorge presenta consumo de más de 5 años, síndrome de abstinencia, consecuencias negativas en distintas áreas (relación de pareja, familia), dificultad para controlar el consumo y deseo de dejarlo, lo que configura un uso dependiente (trastorno por consumo de sustancias). El uso experimental es el primer contacto, el recreativo es ocasional y sin consecuencias, y el habitual es frecuente pero sin pérdida de control ni dependencia."
  },
  {
    "numb": 38,
    "id": 112,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "VIÑETA 13 <br> Jorge, de 26 años, consulta a Medicina en Primer Nivel de Atención por irritabilidad y ansiedad, insomnio, agitación, aumento del apetito y pesadillas. <br> En la anamnesis, se identifica que hace 5 días ha cesado el consumo de más de 5 años de cocaína. Asimismo, ha consumido de forma intermitente marihuana, cigarrillo y pasta base de cocaína. Expresa necesitar ayuda para dejar las drogas y refiere que el consumo le ha ocasionado problemas en distintas situaciones. Señala haber tenido discusiones intensas con su ex-pareja (Renata, 24 años), madre de su hija. Relata que cuando consumía se sentía muy exaltado e irritable: “le hablaba mal, le gritaba, me ponía controlador“ (...) “le decía cosas horribles, que no quiero ni repetir“. Dichos episodios ocurrían casi a diario, muchas veces, delante de la niña. Jorge optó por irse de la casa, a vivir con su madre, porque no toleraba continuar exponiendo a su ex-pareja y su hija a lo que llama sus “arrebatos de ira“. <br> ¿Qué intervenciones se podrían realizar en el Primer Nivel de Atención ante la situación de consumo de Jorge?",
    "options": [
      "A. Brindar información de calidad para una mejor toma de decisiones",
      "B. Estimular una relación horizontal entre el médico y el paciente",
      "C. Favorecer la flexibilidad ante el consumo",
      "D. Dar autonomía al paciente para que genere sus propias estrategias"
    ],
    "answer": [
      "A. Brindar información de calidad para una mejor toma de decisiones"
    ],
    "comment": "El abordaje de consumo problemático en el primer nivel, desde la reducción de riesgos y daños y la entrevista motivacional, incluye brindar información de calidad (basada en evidencia, sin juicios ni moralismos) que permita al paciente tomar decisiones informadas, además de intervención breve, tratamiento de la abstinencia y derivación a dispositivos especializados. Las otras opciones describen principios generales de la relación o actitudes que no son una intervención concreta o que podrían ser inadecuadas en un uso dependiente (por ejemplo, 'favorecer la flexibilidad ante el consumo')."
  },
  {
    "numb": 39,
    "id": 113,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Violencia basada en género y doméstica",
    "question": "VIÑETA 13 <br> Jorge, de 26 años, consulta a Medicina en Primer Nivel de Atención por irritabilidad y ansiedad, insomnio, agitación, aumento del apetito y pesadillas. <br> En la anamnesis, se identifica que hace 5 días ha cesado el consumo de más de 5 años de cocaína. Asimismo, ha consumido de forma intermitente marihuana, cigarrillo y pasta base de cocaína. Expresa necesitar ayuda para dejar las drogas y refiere que el consumo le ha ocasionado problemas en distintas situaciones. Señala haber tenido discusiones intensas con su ex-pareja (Renata, 24 años), madre de su hija. Relata que cuando consumía se sentía muy exaltado e irritable: “le hablaba mal, le gritaba, me ponía controlador“ (...) “le decía cosas horribles, que no quiero ni repetir“. Dichos episodios ocurrían casi a diario, muchas veces, delante de la niña. Jorge optó por irse de la casa, a vivir con su madre, porque no toleraba continuar exponiendo a su ex-pareja y su hija a lo que llama sus “arrebatos de ira“. <br> Podemos establecer que lo que Jorge plantea respecto a las discusiones intensas corresponde a:",
    "options": [
      "A. Conflictos interpersonales",
      "B. Agresividad",
      "C. Proceso circular",
      "D. Violencia basada en género y generaciones"
    ],
    "answer": [
      "D. Violencia basada en género y generaciones"
    ],
    "comment": "Los episodios descritos son casi diarios, con gritos, insultos, control y humillación ('cosas horribles'), de un varón hacia su pareja mujer y delante de su hija: configura violencia basada en género y generaciones (violencia psicológica/emocional con una dinámica de poder y control, con exposición de la niña). No se trata de un simple conflicto interpersonal (que implica simetría), ni de una agresividad aislada. Se debe valorar el riesgo, proteger a la mujer y a la niña, y notificar/derivar según el protocolo."
  },
  {
    "numb": 40,
    "id": 114,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Violencia basada en género y doméstica",
    "question": "VIÑETA 13 <br> Jorge, de 26 años, consulta a Medicina en Primer Nivel de Atención por irritabilidad y ansiedad, insomnio, agitación, aumento del apetito y pesadillas. <br> En la anamnesis, se identifica que hace 5 días ha cesado el consumo de más de 5 años de cocaína. Asimismo, ha consumido de forma intermitente marihuana, cigarrillo y pasta base de cocaína. Expresa necesitar ayuda para dejar las drogas y refiere que el consumo le ha ocasionado problemas en distintas situaciones. Señala haber tenido discusiones intensas con su ex-pareja (Renata, 24 años), madre de su hija. Relata que cuando consumía se sentía muy exaltado e irritable: “le hablaba mal, le gritaba, me ponía controlador“ (...) “le decía cosas horribles, que no quiero ni repetir“. Dichos episodios ocurrían casi a diario, muchas veces, delante de la niña. Jorge optó por irse de la casa, a vivir con su madre, porque no toleraba continuar exponiendo a su ex-pareja y su hija a lo que llama sus “arrebatos de ira“. <br> ¿Qué consecuencias podrían tener, a nivel emocional en Renata, las agresiones que ejerce Jorge sobre ella?",
    "options": [
      "A. Irritabilidad, suicidio, desnutrición, autolesiones",
      "B. Angustia, depresión, tristeza, miedo",
      "C. Hiperfagia, hipomanía, disforia, delirios",
      "D. Exacerbación del ánimo, angustia, agresividad, hiperfagia"
    ],
    "answer": [
      "B. Angustia, depresión, tristeza, miedo"
    ],
    "comment": "Las consecuencias emocionales más frecuentes de la violencia de pareja en la víctima son angustia, depresión, tristeza, miedo, ansiedad, baja autoestima, sentimientos de culpa e indefensión, y también trastorno de estrés postraumático. Las otras opciones mezclan síntomas o cuadros que no son característicos (hipomanía, delirios, hiperfagia, desnutrición) o que son extremos y no la consecuencia típica (suicidio, autolesiones)."
  },
  {
    "numb": 1,
    "id": 115,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1 <br> 35 años, sexo masculino, asmático desde los 6 años. Tratamiento con salbutamol a demanda que lo usa esporádicamente. Nunca intimaciones ni consultas a emergencia por crisis asmática. <br> No tabaquista. Fumador de marihuana 1 vez por semana. <br> MC. Aumento del uso del inhalador en los últimos 2 meses, lo necesita casi todos los días y todas las noches. Refiere tos seca nocturna aunque no lo despierta que sólo mejora con el uso de salbutamol, pero no quiere usarlo con frecuencia para evitar el acostumbramiento. No fiebre. Refiere que hace 2 meses comenzó a realizar tareas de jardinería y comenzó a jugar al fútbol. Durante los partidos debe parar en más de una oportunidad por disnea; que cede luego de unos minutos. <br> Al examen. Buen estado general. Bien coloreado y perfundido. FR 18 rpm, MAV disminuido globalmente con sibilancias difusas. <br> Cómo evalúa el control del asma enfermedad de este paciente?",
    "options": [
      "a. Bien controlado",
      "b. Parcialmente controlado",
      "c. Exacerbado con comorbilidad",
      "d. No controlado"
    ],
    "answer": [
      "b. Parcialmente controlado"
    ],
    "comment": "El control del asma se evalúa por síntomas diurnos, despertares nocturnos, limitación de la actividad y necesidad de medicación de rescate en las últimas 4 semanas. Este paciente ya no está \"bien controlado\" (que exigiría casi ausencia de síntomas y rescate ≤2 veces por semana): usa salbutamol casi todos los días y tiene que parar durante los partidos por disnea. Pero tampoco hay criterios de descontrol franco: la tos nocturna no lo despierta, nunca tuvo consultas en emergencia ni ingresos, está en buen estado general y con FR de 18 rpm. Por eso se lo clasifica como parcialmente controlado. \"Exacerbado\" implicaría una crisis aguda con deterioro clínico (aumento de FR, uso de musculatura accesoria, dificultad para hablar), que no presenta. Los factores desencadenantes probables son el ejercicio y la exposición a alérgenos en la jardinería (polvo, polen, tierra)."
  },
  {
    "numb": 2,
    "id": 116,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1 <br> 35 años, sexo masculino, asmático desde los 6 años. Tratamiento con salbutamol a demanda que lo usa esporádicamente. Nunca intimaciones ni consultas a emergencia por crisis asmática. <br> No tabaquista. Fumador de marihuana 1 vez por semana. <br> MC. Aumento del uso del inhalador en los últimos 2 meses, lo necesita casi todos los días y todas las noches. Refiere tos seca nocturna aunque no lo despierta que sólo mejora con el uso de salbutamol, pero no quiere usarlo con frecuencia para evitar el acostumbramiento. No fiebre. Refiere que hace 2 meses comenzó a realizar tareas de jardinería y comenzó a jugar al fútbol. Durante los partidos debe parar en más de una oportunidad por disnea; que cede luego de unos minutos. <br> Al examen. Buen estado general. Bien coloreado y perfundido. FR 18 rpm, MAV disminuido globalmente con sibilancias difusas. <br> Qué opinión le merece lo referido por el paciente con respecto al uso del inhalador?",
    "options": [
      "a. Es correcto uso del inhalador en forma crónica produce tolerancia y se debe ir aumentando la dosis para tener el mismo resultado",
      "b. Los únicos que producen tolerancia son los corticoides inhalados, por lo cual no tiene este riesgo con el salbutamol",
      "c. Los inhaladores no son adictivos ni se hacen menos efectivos con el tiempo con el uso diario",
      "d. No producen tolerancia ni acostumbramiento, pero el uso crónico de salbutamol puede generar arritmias severas, con riesgo de muerte."
    ],
    "answer": [
      "c. Los inhaladores no son adictivos ni se hacen menos efectivos con el tiempo con el uso diario"
    ],
    "comment": "El temor al \"acostumbramiento\" es un mito frecuente en pacientes asmáticos y conviene desmontarlo en la consulta. Los inhaladores (broncodilatadores y corticoides) no generan adicción ni pérdida de efectividad clínicamente relevante por el uso diario a las dosis indicadas. Además, el miedo a usarlos lleva a subtratar y a tener peor control. Lo que sí es una señal de alarma es la necesidad creciente de salbutamol: indica que el asma está mal controlada y que corresponde iniciar tratamiento controlador (corticoide inhalado), no que el fármaco esté perdiendo efecto. Las opciones a, b y d son incorrectas: los corticoides inhalados no producen tolerancia y el salbutamol a dosis habituales inhaladas no causa arritmias graves en forma esperable."
  },
  {
    "numb": 3,
    "id": 117,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1 <br> 35 años, sexo masculino, asmático desde los 6 años. Tratamiento con salbutamol a demanda que lo usa esporádicamente. Nunca intimaciones ni consultas a emergencia por crisis asmática. <br> No tabaquista. Fumador de marihuana 1 vez por semana. <br> MC. Aumento del uso del inhalador en los últimos 2 meses, lo necesita casi todos los días y todas las noches. Refiere tos seca nocturna aunque no lo despierta que sólo mejora con el uso de salbutamol, pero no quiere usarlo con frecuencia para evitar el acostumbramiento. No fiebre. Refiere que hace 2 meses comenzó a realizar tareas de jardinería y comenzó a jugar al fútbol. Durante los partidos debe parar en más de una oportunidad por disnea; que cede luego de unos minutos. <br> Al examen. Buen estado general. Bien coloreado y perfundido. FR 18 rpm, MAV disminuido globalmente con sibilancias difusas. <br> Qué tratamiento realizaría en esta paciente a largo plazo?",
    "options": [
      "a. Prednisona v/o + salbutamol inh por 5 días; continuar con salbutamol inh a demanda",
      "b. Corticoides inhalados reglados",
      "c. Salbutamol y bromuro de ipratropio inhalados cada 12 hs",
      "d. Montelukast 10 mg/d + corticoides inhalados reglados"
    ],
    "answer": [
      "b. Corticoides inhalados reglados"
    ],
    "comment": "Un asma con síntomas frecuentes (uso de rescate casi diario, síntomas nocturnos, limitación al ejercicio) es un asma persistente y requiere tratamiento controlador de base. El pilar es el corticoide inhalado en forma reglada (todos los días, no a demanda), que es el fármaco antiinflamatorio más eficaz. La opción a corresponde al manejo de una exacerbación aguda, no al tratamiento a largo plazo. La opción c (broncodilatadores de corta acción en forma reglada) no trata la inflamación de base y no es esquema de control. La opción d agrega montelukast, que es un fármaco de segunda línea o de add-on y no se justifica como inicio cuando todavía no se usó el corticoide inhalado solo."
  },
  {
    "numb": 4,
    "id": 118,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1 <br> 35 años, sexo masculino, asmático desde los 6 años. Tratamiento con salbutamol a demanda que lo usa esporádicamente. Nunca intimaciones ni consultas a emergencia por crisis asmática. <br> No tabaquista. Fumador de marihuana 1 vez por semana. <br> MC. Aumento del uso del inhalador en los últimos 2 meses, lo necesita casi todos los días y todas las noches. Refiere tos seca nocturna aunque no lo despierta que sólo mejora con el uso de salbutamol, pero no quiere usarlo con frecuencia para evitar el acostumbramiento. No fiebre. Refiere que hace 2 meses comenzó a realizar tareas de jardinería y comenzó a jugar al fútbol. Durante los partidos debe parar en más de una oportunidad por disnea; que cede luego de unos minutos. <br> Al examen. Buen estado general. Bien coloreado y perfundido. FR 18 rpm, MAV disminuido globalmente con sibilancias difusas. <br> Que recomendación considera más pertinente en este paciente?",
    "options": [
      "a. Previo a jugar fútbol, realizar 2 a 4 puff de salbutamol",
      "b. Limitar el uso de cigarrillos de marihuana a las crisis por sus efectos antiinflamatorios",
      "c. Tomar prednisona 20 mg previo a la realización de tareas de jardinería",
      "d. Cambiar de deporte; dejar de jugar fútbol y realizar natación"
    ],
    "answer": [
      "a. Previo a jugar fútbol, realizar 2 a 4 puff de salbutamol"
    ],
    "comment": "Los episodios de disnea durante los partidos corresponden a broncoconstricción inducida por el ejercicio. La medida pertinente es usar un beta-2 de acción corta inhalado (salbutamol, 2 a 4 puff) unos 10 a 15 minutos antes de la actividad, lo que permite al paciente seguir haciendo deporte. La opción b es incorrecta: fumar marihuana no tiene efecto antiinflamatorio útil en el asma, irrita la vía aérea y es un factor de riesgo respiratorio. La opción c es incorrecta porque los corticoides orales no se usan de forma preventiva antes de cada exposición. La opción d es incorrecta porque el asma controlada no contraindica el fútbol; el objetivo es que el paciente lleve una vida normal, con actividad física incluida."
  },
  {
    "numb": 5,
    "id": 119,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Cardiopatía isquémica y angina estable",
    "question": "VIÑETA 2 <br> Juan F, 74 años, de Tacuarembó, jubilado. Se mudó a Montevideo hace 15 días, vive con su hermana. HTA de 30 años de evolución, dislipemia, ex fumador. Antecedente de IAM inferior hace 10 años. Medicado con Atenolol 25 mg/dia, Enalapril 10 mg c/12 horas, Atorvastatina 10 mg/d. Hace 1 mes concurrió a su médico en Tacuarembó, quien solicitó ergometría y exámenes de laboratorio. Hoy concurre a mostrar esos resultados. <br> Exámenes de laboratorio: glicemia 0,98, creatinina 0,90 , Colesterol total 265 mg/dl HDL 35 mg/dl Triglicéridos 300 mg/di LDL. 180 mg/dI. Ergometría: suficiente, submáxima, con infradesnivel del ST de 1,5 mm al máximo esfuerzo en cara lateral que renivela a los 2 minutos del Post Esfuerzo permaneciendo asintomático, sin arritmia y con una prueba presora que muestra una caída de la presión arterial intraesfuerzo. <br> Del examen <br> IMC 32. Piel y mucosas normocoloreadas. CV: Se ve y palpa punta en 5° espacio intercostal LMC. Latido diagonal. No latido sagital, no frémitos. Ritmo regular 86 Ipm R2 aumentado en foco aórtico PA 140/90mmHg. <br> En relación a la Ergometría realizada, señale lo correcto:",
    "options": [
      "a. Debido al descenso del segmento ST registrado, el paciente tiene indicación de CACG urgente.",
      "b. La prueba deberá ser considerada negativa para nuevas áreas de isquemia.",
      "c. El comportamiento de la presión arterial es un indicador de alto riesgo.",
      "d. La ergometría no sirve como estudio para estratificación del riesgo."
    ],
    "answer": [
      "c. El comportamiento de la presión arterial es un indicador de alto riesgo."
    ],
    "comment": "En la ergometría la presión arterial normalmente aumenta con el esfuerzo. Una caída de la presión arterial durante el ejercicio (respuesta presora anómala o hipotensiva) es un marcador de alto riesgo, porque sugiere disfunción ventricular izquierda isquémica o enfermedad coronaria extensa (multivaso o tronco), y es un criterio para suspender la prueba. La opción a es incorrecta: el infradesnivel del ST que renivela en la recuperación y sin síntomas no obliga por sí solo a una coronariografía urgente (el paciente está asintomático y estable). La opción b es incorrecta: un descenso del ST de 1,5 mm (≥1 mm) es una prueba positiva para isquemia, en cara lateral. La opción d es incorrecta: la ergometría es justamente un estudio de estratificación pronóstica en la cardiopatía isquémica."
  },
  {
    "numb": 6,
    "id": 120,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Cardiopatía isquémica y angina estable",
    "question": "VIÑETA 2 <br> Juan F, 74 años, de Tacuarembó, jubilado. Se mudó a Montevideo hace 15 días, vive con su hermana. HTA de 30 años de evolución, dislipemia, ex fumador. Antecedente de IAM inferior hace 10 años. Medicado con Atenolol 25 mg/dia, Enalapril 10 mg c/12 horas, Atorvastatina 10 mg/d. Hace 1 mes concurrió a su médico en Tacuarembó, quien solicitó ergometría y exámenes de laboratorio. Hoy concurre a mostrar esos resultados. <br> Exámenes de laboratorio: glicemia 0,98, creatinina 0,90 , Colesterol total 265 mg/dl HDL 35 mg/dl Triglicéridos 300 mg/di LDL. 180 mg/dI. Ergometría: suficiente, submáxima, con infradesnivel del ST de 1,5 mm al máximo esfuerzo en cara lateral que renivela a los 2 minutos del Post Esfuerzo permaneciendo asintomático, sin arritmia y con una prueba presora que muestra una caída de la presión arterial intraesfuerzo. <br> Del examen <br> IMC 32. Piel y mucosas normocoloreadas. CV: Se ve y palpa punta en 5° espacio intercostal LMC. Latido diagonal. No latido sagital, no frémitos. Ritmo regular 86 Ipm R2 aumentado en foco aórtico PA 140/90mmHg. <br> En el paciente de la viñeta:",
    "options": [
      "a. No es necesaria paraclínica adicional.",
      "b. Se impone solicitar funcional hepático, creatinina y control con médico de referencia con resultados.",
      "c. Se impone solicitar funcional hepático, fondo de ojo y control con médico de referencia con resultados.",
      "d. Debe solicitar interconsulta con cardiología a la brevedad."
    ],
    "answer": [
      "d. Debe solicitar interconsulta con cardiología a la brevedad."
    ],
    "comment": "Se trata de un paciente con cardiopatía isquémica conocida (IAM previo), múltiples factores de riesgo (HTA, dislipemia, obesidad, ex fumador) y una ergometría de alto riesgo (isquemia inducible con respuesta presora anormal). Esto requiere valoración por cardiología a la brevedad para definir estudios de imagen funcional o coronariografía y la estrategia terapéutica (médica vs. revascularización). Las opciones a, b y c proponen seguir con controles de rutina en primer nivel, lo cual es insuficiente. Además, la creatinina ya está en el laboratorio (0,90, normal), así que pedirla de nuevo no aporta."
  },
  {
    "numb": 7,
    "id": 121,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Cardiopatía isquémica y angina estable",
    "question": "VIÑETA 2 <br> Juan F, 74 años, de Tacuarembó, jubilado. Se mudó a Montevideo hace 15 días, vive con su hermana. HTA de 30 años de evolución, dislipemia, ex fumador. Antecedente de IAM inferior hace 10 años. Medicado con Atenolol 25 mg/dia, Enalapril 10 mg c/12 horas, Atorvastatina 10 mg/d. Hace 1 mes concurrió a su médico en Tacuarembó, quien solicitó ergometría y exámenes de laboratorio. Hoy concurre a mostrar esos resultados. <br> Exámenes de laboratorio: glicemia 0,98, creatinina 0,90 , Colesterol total 265 mg/dl HDL 35 mg/dl Triglicéridos 300 mg/di LDL. 180 mg/dI. Ergometría: suficiente, submáxima, con infradesnivel del ST de 1,5 mm al máximo esfuerzo en cara lateral que renivela a los 2 minutos del Post Esfuerzo permaneciendo asintomático, sin arritmia y con una prueba presora que muestra una caída de la presión arterial intraesfuerzo. <br> Del examen <br> IMC 32. Piel y mucosas normocoloreadas. CV: Se ve y palpa punta en 5° espacio intercostal LMC. Latido diagonal. No latido sagital, no frémitos. Ritmo regular 86 Ipm R2 aumentado en foco aórtico PA 140/90mmHg. <br> En cuanto al tratamiento farmacológico ¿que decisión tomaría?",
    "options": [
      "a. Suspender Enalapril e iniciar Amlodipina 10 mg /d.",
      "b. Aumentar La dosis de Atenolol y asociar AAS 100 mg",
      "c. Asociar AAS 100 mg + Clopidogrel 75 mg al tratamiento actual.",
      "d. Iniciar nitratos de acción prolongada."
    ],
    "answer": [
      "b. Aumentar La dosis de Atenolol y asociar AAS 100 mg"
    ],
    "comment": "El paciente tiene cardiopatía isquémica crónica y no recibe antiagregante: el AAS 100 mg/día está indicado en prevención secundaria. Además, el betabloqueante está subdosificado (atenolol 25 mg/día con FC de 86 lpm y PA 140/90): en la cardiopatía isquémica se busca una FC en reposo de aproximadamente 55 a 60 lpm, por lo que corresponde aumentar la dosis, lo que también ayuda al control de la presión y de la isquemia inducible. La opción a es incorrecta: el enalapril (IECA) tiene beneficio en cardiopatía isquémica y no hay razón para suspenderlo. La opción c es incorrecta: la doble antiagregación no se recomienda de rutina en la angina crónica estable. La opción d es incorrecta: los nitratos de acción prolongada son sintomáticos y no mejoran el pronóstico; el paciente está asintomático."
  },
  {
    "numb": 8,
    "id": 122,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Cardiopatía isquémica y angina estable",
    "question": "VIÑETA 2 <br> Juan F, 74 años, de Tacuarembó, jubilado. Se mudó a Montevideo hace 15 días, vive con su hermana. HTA de 30 años de evolución, dislipemia, ex fumador. Antecedente de IAM inferior hace 10 años. Medicado con Atenolol 25 mg/dia, Enalapril 10 mg c/12 horas, Atorvastatina 10 mg/d. Hace 1 mes concurrió a su médico en Tacuarembó, quien solicitó ergometría y exámenes de laboratorio. Hoy concurre a mostrar esos resultados. <br> Exámenes de laboratorio: glicemia 0,98, creatinina 0,90 , Colesterol total 265 mg/dl HDL 35 mg/dl Triglicéridos 300 mg/di LDL. 180 mg/dI. Ergometría: suficiente, submáxima, con infradesnivel del ST de 1,5 mm al máximo esfuerzo en cara lateral que renivela a los 2 minutos del Post Esfuerzo permaneciendo asintomático, sin arritmia y con una prueba presora que muestra una caída de la presión arterial intraesfuerzo. <br> Del examen <br> IMC 32. Piel y mucosas normocoloreadas. CV: Se ve y palpa punta en 5° espacio intercostal LMC. Latido diagonal. No latido sagital, no frémitos. Ritmo regular 86 Ipm R2 aumentado en foco aórtico PA 140/90mmHg. <br> En relación al Perfil lipídico en este paciente¿Qué medida tomaría?",
    "options": [
      "a. Asociar Ciprofibrato al tratamiento actual",
      "b. Suspender Atorvastatina e iniciar Ciprofibrato.",
      "c. Aumentar la dosis de Atorvastatina.",
      "d. Suspender Atorvastatina e indicar la asociación Ciprofibrato-ezetimibe."
    ],
    "answer": [
      "c. Aumentar la dosis de Atorvastatina."
    ],
    "comment": "Es un paciente de muy alto riesgo cardiovascular (IAM previo, enfermedad coronaria con isquemia inducible), por lo que el objetivo es un LDL muy bajo (<70 mg/dl, y para algunas guías <55 mg/dl). Con LDL de 180 mg/dl y atorvastatina 10 mg (dosis baja), la medida es intensificar la estatina (atorvastatina 40 a 80 mg/día), que además reduce los triglicéridos. Los fibratos (ciprofibrato) se usan para hipertrigliceridemia severa y no son el tratamiento de elección para reducir el riesgo cardiovascular ligado al LDL; no se justifica suspender la estatina ni asociarlos de entrada. Primero se optimiza la estatina y se refuerzan las medidas higiénico-dietéticas; la ezetimibe se agrega después si no se alcanza el objetivo."
  },
  {
    "numb": 9,
    "id": 123,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "Con respecto al uso de beta bloqueantes en la Cardiopatía Isquémica:",
    "options": [
      "a. la insuficiencia cardiaca descompensada es una contraindicación absoluta.",
      "b. no deben asociarse a calcioantagonistas dihidropiridínicos .",
      "c. en pacientes con asma su uso está contraindicado",
      "d. el Atenolol es no cardioselectivo."
    ],
    "answer": [
      "c. en pacientes con asma su uso está contraindicado"
    ],
    "comment": "Los betabloqueantes pueden desencadenar broncoespasmo por bloqueo de los receptores beta-2 bronquiales, por lo que el asma es una contraindicación para su uso. La opción b es incorrecta: los calcioantagonistas dihidropiridínicos (amlodipina) sí pueden asociarse a los betabloqueantes, y es incluso una combinación útil en la angina; la asociación que se evita es con los no dihidropiridínicos (verapamilo, diltiazem) por riesgo de bradicardia y bloqueo AV. La opción d es incorrecta: el atenolol es un betabloqueante cardioselectivo (beta-1). En cuanto a la opción a, la insuficiencia cardíaca descompensada contraindica iniciar o aumentar el betabloqueante, pero no se plantea como contraindicación absoluta de uso en la enfermedad crónica (de hecho algunos betabloqueantes mejoran el pronóstico en IC estable)."
  },
  {
    "numb": 10,
    "id": 124,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "En la angina crónica estable:",
    "options": [
      "a. Los nitratos de acción rápida alivian el angor en forma eficaz por lo que deben administrarse diariamente.",
      "b. El tratamiento combinado AAS + Clopidogrel se aconseja para la prevención secundaria a largo plazo.",
      "c. Esta clase de pacientes deben ser derivados a un tercer nivel para realizar una CACG.",
      "d. En pacientes con contraindicación o intolerancia a los betabloqueantes se puede indicar calcioantagonistas no dihidropiridínicos."
    ],
    "answer": [
      "d. En pacientes con contraindicación o intolerancia a los betabloqueantes se puede indicar calcioantagonistas no dihidropiridínicos."
    ],
    "comment": "Cuando el betabloqueante está contraindicado o no se tolera (por ejemplo en asma o EPOC), el verapamilo o el diltiazem (calcioantagonistas no dihidropiridínicos) son la alternativa antianginosa, porque reducen la frecuencia cardíaca y la demanda de oxígeno. La opción a es incorrecta: los nitratos de acción rápida se usan a demanda, para aliviar o prevenir una crisis, no en forma diaria. La opción b es incorrecta: en la angina crónica estable la prevención secundaria se hace con un solo antiagregante (AAS), y la doble antiagregación se reserva para el síndrome coronario agudo y tras stent por un tiempo definido. La opción c es incorrecta: no todos los pacientes necesitan coronariografía; se reserva para los de alto riesgo, con síntomas refractarios al tratamiento médico o con pruebas de isquemia de alto riesgo."
  },
  {
    "numb": 11,
    "id": 125,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Neumonía aguda comunitaria e IRA baja",
    "question": "VIÑETA 3 <br> Mujer 19 años <br> AP: 3 episodios de ITU desde el inicio de la adolescencia. <br> MC: dolor lumbar <br> Comienza en la mañana de hoy al levantarse con dolor lumbar izquierdo, tipo una puntada, muy intenso, se acompaña de vómitos, se irradia hacia abdomen y hacia región sacra. Calma muy poco con analgésicos comunes. Desde hace 4 días presenta disuria y tenesmo vesical. No fiebre <br> Al examen en Policlínica de PNA se encuentra sudorosa, inquieta. Bien hidratada y perfundida. Dolor a la palpación hemiabdomen izquierdo, no defensa. Dolor a la palpación fosa lumbar, Giordano positivo. Se realiza tira reactiva en orina de la cual se destaca: pH 6, nitritos negativos, estearasas leucocitarias positivas, hemoglobina +++, abundantes células epiteliales planas, eritrocitos y leucocitos. <br> Qué conducta tomaría frente a esta paciente ?",
    "options": [
      "a. La prioridad es calmar el dolor utilizando la vía más adecuada, por lo que la intravenosa es la de elección",
      "b. La prioridad es calmar el dolor sin agredirla más, por lo que haría tramadol vía oral",
      "c. Indicaría analgesia reglada con AINES y prednisona vía oral.",
      "d. Referiría a emergencia dado que la prioridad es la consulta con Urología para definir el diagnóstico."
    ],
    "answer": [
      "a. La prioridad es calmar el dolor utilizando la vía más adecuada, por lo que la intravenosa es la de elección"
    ],
    "comment": "El cuadro es compatible con un cólico renal (dolor lumbar intenso de inicio brusco, irradiado a abdomen y región sacra, vómitos, inquietud, hematuria en la tira), probablemente por litiasis en una paciente con ITU a repetición. En el cólico renal la prioridad es el alivio rápido del dolor y la vía endovenosa es la de elección, por su inicio de acción rápido y porque la paciente tiene vómitos (la vía oral no es confiable). Se usan AINEs (como diclofenac o ketorolac) y/o dipirona, y opioides si no cede. La opción b es incorrecta (vía oral con vómitos, y el tramadol no es de primera línea). La opción c es incorrecta: la prednisona no tiene lugar y la analgesia debe ser por vía parenteral. La opción d es incorrecta: la derivación a urología no es la prioridad inicial, y no hay signos de complicación (no fiebre, estable hemodinámicamente) que obliguen a derivar."
  },
  {
    "numb": 12,
    "id": 126,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Litiasis renal y cólico nefrítico",
    "question": "VIÑETA 3 <br> Mujer 19 años <br> AP: 3 episodios de ITU desde el inicio de la adolescencia. <br> MC: dolor lumbar <br> Comienza en la mañana de hoy al levantarse con dolor lumbar izquierdo, tipo una puntada, muy intenso, se acompaña de vómitos, se irradia hacia abdomen y hacia región sacra. Calma muy poco con analgésicos comunes. Desde hace 4 días presenta disuria y tenesmo vesical. No fiebre <br> Al examen en Policlínica de PNA se encuentra sudorosa, inquieta. Bien hidratada y perfundida. Dolor a la palpación hemiabdomen izquierdo, no defensa. Dolor a la palpación fosa lumbar, Giordano positivo. Se realiza tira reactiva en orina de la cual se destaca: pH 6, nitritos negativos, estearasas leucocitarias positivas, hemoglobina +++, abundantes células epiteliales planas, eritrocitos y leucocitos. <br> Qué estudio paraclínico solicitaría en el momento inicial?",
    "options": [
      "a. Rx simple de abdomen, ya que es un estudio sencillo con una sensibilidad y especificidad cercana al 95% para la detección de litiasis.",
      "b. Ecografía de aparato urinario ya que si es normal, se descarta el planteo de litiasis renal.",
      "c. Urocultivo, relevante en este caso porque de confirmarse se trataría de un factor agravante ante una litiasis.",
      "d. Estudio del metabolismo fosfo-cálcico, en búsqueda de alteraciones que puedan predisponer a la formación de litiasis"
    ],
    "answer": [
      "c. Urocultivo, relevante en este caso porque de confirmarse se trataría de un factor agravante ante una litiasis."
    ],
    "comment": "La paciente tiene síntomas urinarios bajos de 4 días y esterasas leucocitarias positivas, es decir, una probable infección urinaria asociada a una posible litiasis. Una infección sobre una vía urinaria obstruida es un factor agravante porque puede evolucionar a pielonefritis obstructiva o urosepsis (emergencia urológica). Por eso el urocultivo es el estudio inicial relevante. La opción a es incorrecta: la Rx simple de abdomen no tiene una sensibilidad y especificidad cercanas al 95% (no ve cálculos radiolúcidos ni los pequeños, y se superpone con gas intestinal). La opción b es incorrecta: una ecografía normal no descarta litiasis (los cálculos ureterales pequeños pueden no verse). La opción d es incorrecta: el estudio metabólico se hace en el seguimiento, no en el momento inicial."
  },
  {
    "numb": 13,
    "id": 127,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Hiperplasia prostática benigna",
    "question": "VIÑETA 3 <br> Mujer 19 años <br> AP: 3 episodios de ITU desde el inicio de la adolescencia. <br> MC: dolor lumbar <br> Comienza en la mañana de hoy al levantarse con dolor lumbar izquierdo, tipo una puntada, muy intenso, se acompaña de vómitos, se irradia hacia abdomen y hacia región sacra. Calma muy poco con analgésicos comunes. Desde hace 4 días presenta disuria y tenesmo vesical. No fiebre <br> Al examen en Policlínica de PNA se encuentra sudorosa, inquieta. Bien hidratada y perfundida. Dolor a la palpación hemiabdomen izquierdo, no defensa. Dolor a la palpación fosa lumbar, Giordano positivo. Se realiza tira reactiva en orina de la cual se destaca: pH 6, nitritos negativos, estearasas leucocitarias positivas, hemoglobina +++, abundantes células epiteliales planas, eritrocitos y leucocitos. <br> Qué indicaciones haría en este momento?",
    "options": [
      "a. Recomendaría la ingesta de abundante líquido para favorecer expulsión en caso de presentar litiasis.",
      "b. Emplearía alfabloqueantes para aumentar la posibilidad de expulsión de cálculos sobre lodo cuando son mayores de 5mm.",
      "c. Solicitaría interconsulta con urología para seguimiento del cuadro actual.",
      "d. Solicitaría interconsulta con urología urgente dado que tiene indicación de litotricia."
    ],
    "answer": [
      "b. Emplearía alfabloqueantes para aumentar la posibilidad de expulsión de cálculos sobre lodo cuando son mayores de 5mm."
    ],
    "comment": "Los cálculos ureterales pequeños (menos de 5 mm) se eliminan espontáneamente en la mayoría de los casos; en los de mayor tamaño (aproximadamente 5 a 10 mm) la terapia médica expulsiva con alfabloqueantes (tamsulosina) relaja el músculo liso ureteral y aumenta la probabilidad de expulsión. La opción a es incorrecta: la hidratación forzada no ha demostrado favorecer la expulsión y puede aumentar el dolor por distensión de la vía urinaria; se recomienda una ingesta normal de líquidos. Las opciones c y d son incorrectas: no hay criterios de derivación urgente (no hay fiebre, anuria, monorreno, ni obstrucción con infección demostrada), ni indicación establecida de litotricia, que dependería del tamaño y la localización del cálculo, aún no conocidos."
  },
  {
    "numb": 14,
    "id": 128,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Litiasis renal y cólico nefrítico",
    "question": "VIÑETA 3 <br> Mujer 19 años <br> AP: 3 episodios de ITU desde el inicio de la adolescencia. <br> MC: dolor lumbar <br> Comienza en la mañana de hoy al levantarse con dolor lumbar izquierdo, tipo una puntada, muy intenso, se acompaña de vómitos, se irradia hacia abdomen y hacia región sacra. Calma muy poco con analgésicos comunes. Desde hace 4 días presenta disuria y tenesmo vesical. No fiebre <br> Al examen en Policlínica de PNA se encuentra sudorosa, inquieta. Bien hidratada y perfundida. Dolor a la palpación hemiabdomen izquierdo, no defensa. Dolor a la palpación fosa lumbar, Giordano positivo. Se realiza tira reactiva en orina de la cual se destaca: pH 6, nitritos negativos, estearasas leucocitarias positivas, hemoglobina +++, abundantes células epiteliales planas, eritrocitos y leucocitos. <br> Cómo haría el seguimiento de esta paciente?",
    "options": [
      "a. es una paciente para seguimiento por urología, por lo cual no corresponde ser citada en policlínica de Primer Nivel de Atención (PNA).",
      "b. una vez superado el cuadro actual la citaria para control evolutivo en 1 semana en policlínica PNA, ya que se trata de un cuadro de seguimiento clínico.",
      "c. una vez superado el cuadro actual, debería ingresar al Programa de Salud Renal para prevenir futuros cuadros que comprometan la función renal",
      "d. una vez superado el cuadro actual, la citaría en policlínica PNA para control con paraclínica de valoración de función renal e imagen de aparato urinario."
    ],
    "answer": [
      "d. una vez superado el cuadro actual, la citaría en policlínica PNA para control con paraclínica de valoración de función renal e imagen de aparato urinario."
    ],
    "comment": "El médico del primer nivel de atención es el referente longitudinal de la paciente y debe hacer el seguimiento una vez resuelto el episodio. Corresponde evaluar la función renal (creatinemia, examen de orina) y solicitar una imagen del aparato urinario (ecografía) para confirmar o descartar litiasis residual, malformaciones o secuelas, sobre todo porque tiene ITU a repetición desde la adolescencia. La opción a es incorrecta: no es una paciente que deba ser seguida exclusivamente por urología en este momento. La opción b es incorrecta: no es solo un control clínico, se necesitan estudios paraclínicos. La opción c es incorrecta: el Programa de Salud Renal es para pacientes con enfermedad renal crónica, y no hay evidencia de que la tenga."
  },
  {
    "numb": 15,
    "id": 129,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Diabetes Mellitus",
    "question": "VIÑETA 4 <br> Usuaria 70 años, AP: DM2, cumple con tratamiento higiénico dietético y recibe tratamiento medicamentoso con metformina 850mg cada 12 hs y glimepirida 4 mg al mediodía. Controles con HGT ambulatorios con cifras 170mg/dl postprandiales, HbA1C 6.7%. IMC 28, Cifras habituales de PA 130/80. <br> En relación a las metas de control metabólico",
    "options": [
      "a. El objetivo de control de cifras de presión arterial en contexto de diabetes mellitus para el grupo etario de esta paciente es que sean menores a 125/80.",
      "b. Tiene indicación de realizar automonitoreo con HGT pre y post prandiales.",
      "c. En función del valor de HbA1C que presenta, podemos decir que cumple con los objetivos de control metabólico para este parámetro",
      "d. El IMC en esta usuaria es el esperado para su grupo etario por lo que no sería necesario realizar una intervención para su abordaje."
    ],
    "answer": [
      "c. En función del valor de HbA1C que presenta, podemos decir que cumple con los objetivos de control metabólico para este parámetro"
    ],
    "comment": "La meta de HbA1c en un adulto mayor con diabetes tipo 2 se individualiza, y en general es de <7% a 7,5% (o hasta 8% si hay comorbilidades importantes o riesgo de hipoglucemias). Con una HbA1c de 6,7% la paciente cumple el objetivo para este parámetro. La opción a es incorrecta: la meta de presión arterial en diabetes es <130/80 mmHg, y ella tiene 130/80. La opción b es incorrecta: el automonitoreo con HGT no está indicado de rutina en pacientes con DM2 sin insulina y con buen control (ver pregunta siguiente). La opción d es incorrecta: un IMC de 28 corresponde a sobrepeso (≥25), por lo que amerita intervención sobre el peso, con medidas higiénico-dietéticas y actividad física."
  },
  {
    "numb": 16,
    "id": 130,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Diabetes Mellitus",
    "question": "VIÑETA 4 <br> Usuaria 70 años, AP: DM2, cumple con tratamiento higiénico dietético y recibe tratamiento medicamentoso con metformina 850mg cada 12 hs y glimepirida 4 mg al mediodía. Controles con HGT ambulatorios con cifras 170mg/dl postprandiales, HbA1C 6.7%. IMC 28, Cifras habituales de PA 130/80. <br> En relación al automonitoreo en esta paciente",
    "options": [
      "a. Tiene indicación porque está usando una sulfonilurea, que tiene riesgo de hipoglicemia",
      "b. Las glicemias preprandiales son las que determinan los ajustes de medicación",
      "c. No tiene indicación de realizarlo",
      "d. Tiene indicación de realizarlo por ser adulta mayor y presentar mayor labilidad metabólica"
    ],
    "answer": [
      "c. No tiene indicación de realizarlo"
    ],
    "comment": "El automonitoreo glucémico está indicado principalmente en pacientes que usan insulina, en embarazo y en situaciones especiales (descompensación, enfermedad intercurrente, cambios de tratamiento). En la diabetes tipo 2 tratada con antidiabéticos orales y con buen control, no mejora el control metabólico de forma significativa, y el seguimiento se hace con la HbA1c, que refleja el control de los últimos 2 a 3 meses. Esta paciente tiene buen control, por lo que no tiene indicación. El uso de sulfonilureas o la edad avanzada por sí solos no justifican el automonitoreo de rutina (opciones a y d), aunque se debe educar sobre los síntomas de hipoglucemia. La opción b es incorrecta: los ajustes del tratamiento se guían por la HbA1c."
  },
  {
    "numb": 17,
    "id": 131,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "En relación al tamizaje de Diabetes Mellitus",
    "options": [
      "a. Está indicado realizarla con glicemia venosa anual en Ia población adulta (20 a 65 años), dado que es costo efectivo.",
      "b. En presencia de un usuario con antecedentes de glicemia alterada en ayuno, está indicado el tamizaje de diabetes mellitus con glicemia venosa en forma anual.",
      "c. La glicemia capilar en sangre se utiliza como prueba diagnóstica en las poblaciones de riesgo.",
      "d. En mujeres con antecedentes de diabetes gestacional, está indicado el automonitoreo con glicemia capilar durante 1 año luego del parto."
    ],
    "answer": [
      "b. En presencia de un usuario con antecedentes de glicemia alterada en ayuno, está indicado el tamizaje de diabetes mellitus con glicemia venosa en forma anual."
    ],
    "comment": "El tamizaje de diabetes se realiza en poblaciones de riesgo, no en toda la población adulta. Quien tiene glicemia alterada en ayunas (prediabetes) es un usuario de riesgo y debe hacerse una glicemia venosa en ayunas en forma anual. La opción a es incorrecta: el tamizaje poblacional universal de adultos de 20 a 65 años no está recomendado por no ser costo-efectivo. La opción c es incorrecta: la glicemia capilar (HGT) no es una prueba diagnóstica ni de tamizaje, el diagnóstico se hace con glicemia venosa en plasma. La opción d es incorrecta: en mujeres con diabetes gestacional previa el seguimiento es con glicemia venosa (o PTOG) luego del parto y luego de forma periódica, no con automonitoreo capilar."
  },
  {
    "numb": 18,
    "id": 132,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 5 <br> Mujer, 63 años. <br> AP: HTA mal controlada, tabaquista 20 cigarrillos día, niega otros problemas de salud. Portador de disnea sibilante CF - ll y tos crónica con producción regular de esputo. <br> Consulta con médico de referencia por aumento en la última semana, de su disnea habitual que se hace clase adicional ll - lll de la frecuencia y potencia de la tos productiva, Utiliza diariamente beta 2 inhalados de acción corta, que calman parcialmente sus síntomas. Esta es la tercera vez en el último año que presenta un cuadro de estas características. <br> Al examen se destaca: PA 155/100 CV central: normal. <br> PP: MAV disminuido, sibilancias difusas, tiempo espiratorio prolongado. <br> Trae una espirometría que muestra una FEV1/FVC < 70 y FEV1 del 50 % (del predicto) por broncodilatadores. <br> Con respecto al problema de salud respiratoria que presenta esta usuria:",
    "options": [
      "a. se caracteriza por la limitación persistente al flujo aéreo y deterioro progresivo de la función respiratoria.",
      "b. esta patología es reversible con medicación adecuada.",
      "c. se caracteriza por la Imitación variable o intermitente al fujo aéreo y deterioro progresivo de la función respiratoria",
      "d. si bien se trata de un problema de salud pública importante a nivel mundial, actualmente se constata un descenso del mismo debido a las políticas públicas vinculadas al tratamiento del tabaquismo."
    ],
    "answer": [
      "a. se caracteriza por la limitación persistente al flujo aéreo y deterioro progresivo de la función respiratoria."
    ],
    "comment": "La paciente tiene EPOC: tabaquista, tos crónica con expectoración, disnea, exacerbaciones frecuentes y una espirometría con cociente VEF1/CVF <70% post broncodilatador (VEF1 50%, EPOC moderada-grave). El EPOC se define por limitación persistente y poco reversible al flujo aéreo, progresiva, asociada a una respuesta inflamatoria anormal a partículas o gases nocivos (principalmente el humo del tabaco). La opción b es incorrecta: la obstrucción no es completamente reversible, el tratamiento controla síntomas y exacerbaciones pero no la revierte. La opción c es incorrecta porque describe al asma (limitación variable e intermitente). La opción d es incorrecta: el EPOC sigue en aumento y es una de las principales causas de muerte a nivel mundial."
  },
  {
    "numb": 19,
    "id": 133,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "VIÑETA 5 <br> Mujer, 63 años. <br> AP: HTA mal controlada, tabaquista 20 cigarrillos día, niega otros problemas de salud. Portador de disnea sibilante CF - ll y tos crónica con producción regular de esputo. <br> Consulta con médico de referencia por aumento en la última semana, de su disnea habitual que se hace clase adicional ll - lll de la frecuencia y potencia de la tos productiva, Utiliza diariamente beta 2 inhalados de acción corta, que calman parcialmente sus síntomas. Esta es la tercera vez en el último año que presenta un cuadro de estas características. <br> Al examen se destaca: PA 155/100 CV central: normal. <br> PP: MAV disminuido, sibilancias difusas, tiempo espiratorio prolongado. <br> Trae una espirometría que muestra una FEV1/FVC < 70 y FEV1 del 50 % (del predicto) por broncodilatadores. <br> Con respecto a este problema de salud en general:",
    "options": [
      "a. la alfa1 antitripsina se encuentra como causa de aproximadamente 10% de los diagnósticos en estos usuarios.",
      "b. La bronquitis crónica es una característica clinica que puede estar presente en usuarios con espirometrías normales.",
      "c. la polución ambiental y la marihuana son 2 factores en los que aún atan más estudios que los confirmen como causas independientes de este problema de salud.",
      "d. alrededor de un 20% de los usuarios con esta patología no han fumado en su vida."
    ],
    "answer": [
      "b. La bronquitis crónica es una característica clinica que puede estar presente en usuarios con espirometrías normales."
    ],
    "comment": "La bronquitis crónica se define clínicamente (tos y expectoración por al menos 3 meses al año durante 2 años consecutivos) y no requiere una espirometría alterada: puede presentarse en fumadores con espirometría normal, y no todos los pacientes con bronquitis crónica desarrollan EPOC. En cambio, para diagnosticar EPOC sí hace falta demostrar obstrucción espirométrica. La opción a es incorrecta: el déficit de alfa-1 antitripsina explica una proporción muy pequeña de los casos (alrededor de 1%), no 10%. Las opciones c y d están formuladas de forma incorrecta respecto de la información del curso: la polución ambiental y la exposición ocupacional son factores de riesgo reconocidos, y el tabaco es la causa de la gran mayoría de los casos."
  },
  {
    "numb": 20,
    "id": 134,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 5 <br> Mujer, 63 años. <br> AP: HTA mal controlada, tabaquista 20 cigarrillos día, niega otros problemas de salud. Portador de disnea sibilante CF - ll y tos crónica con producción regular de esputo. <br> Consulta con médico de referencia por aumento en la última semana, de su disnea habitual que se hace clase adicional ll - lll de la frecuencia y potencia de la tos productiva, Utiliza diariamente beta 2 inhalados de acción corta, que calman parcialmente sus síntomas. Esta es la tercera vez en el último año que presenta un cuadro de estas características. <br> Al examen se destaca: PA 155/100 CV central: normal. <br> PP: MAV disminuido, sibilancias difusas, tiempo espiratorio prolongado. <br> Trae una espirometría que muestra una FEV1/FVC < 70 y FEV1 del 50 % (del predicto) por broncodilatadores. <br> Con respecto a la espirometría realizada a esta usuaria:",
    "options": [
      "a. la espirometría es un estudio complementario para establecer un diagnóstico positivo de EPOC",
      "b. la obstrucción que muestra la misma en este usuario se confirma a través de un índice de Tiffeneau menor a 75%.",
      "c. con el FEV1 se clasifica el estadío de la enfermedad del paciente actualmente se considera al pico flujo un muy buen método de diagnóstico y seguimiento, aplicable a este usuario."
    ],
    "answer": [
      "c. con el FEV1 se clasifica el estadío de la enfermedad del paciente actualmente se considera al pico flujo un muy buen método de diagnóstico y seguimiento, aplicable a este usuario."
    ],
    "comment": "El VEF1 (FEV1) permite clasificar la gravedad de la obstrucción (GOLD 1 a 4): en esta paciente, un VEF1 del 50% corresponde a EPOC moderada a grave (GOLD 2). Esta es la parte correcta de la opción c. La opción b es incorrecta: la obstrucción se confirma con un cociente VEF1/CVF (índice de Tiffeneau) <70% post broncodilatador, no <75%. La opción a es incorrecta: la espirometría no es un estudio complementario sino el estudio indispensable para confirmar el diagnóstico de EPOC. Importante: el pico flujo (flujometría) es útil en el asma, pero no es un buen método para diagnosticar ni seguir el EPOC porque subestima la obstrucción; el diagnóstico y la clasificación se basan en la espirometría."
  },
  {
    "numb": 21,
    "id": 135,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "VIÑETA 5 <br> Mujer, 63 años. <br> AP: HTA mal controlada, tabaquista 20 cigarrillos día, niega otros problemas de salud. Portador de disnea sibilante CF - ll y tos crónica con producción regular de esputo. <br> Consulta con médico de referencia por aumento en la última semana, de su disnea habitual que se hace clase adicional ll - lll de la frecuencia y potencia de la tos productiva, Utiliza diariamente beta 2 inhalados de acción corta, que calman parcialmente sus síntomas. Esta es la tercera vez en el último año que presenta un cuadro de estas características. <br> Al examen se destaca: PA 155/100 CV central: normal. <br> PP: MAV disminuido, sibilancias difusas, tiempo espiratorio prolongado. <br> Trae una espirometría que muestra una FEV1/FVC < 70 y FEV1 del 50 % (del predicto) por broncodilatadores. <br> Con respecto a los tratamientos (crónico y agudo) que presenta esta usuaria:",
    "options": [
      "a. el tratamiento farmacológico del problema crónico que presenta esta usuaria se debe iniciar con corticoides inhalados.",
      "b. el tratamiento farmacológico del problema agudo que presenta esta usuaria se debe realizar con beta 2 inhalados + antibióticos.",
      "c. el tratamiento farmacológico del problema crónico que presenta esta usuaria se debe iniciar con corticoides inhalados + bromuro de ipratropio.",
      "d. el tratamiento farmacológico dei problema agudo que presenta esta usuaria se debe realizar con beta 2 inhalados, dejando según la evolución la indicación de antibióticos."
    ],
    "answer": [
      "b. el tratamiento farmacológico del problema agudo que presenta esta usuaria se debe realizar con beta 2 inhalados + antibióticos."
    ],
    "comment": "La paciente cursa una exacerbación de EPOC con aumento de la disnea y aumento de la frecuencia y de la purulencia de la tos productiva. Con esos criterios (aumento de disnea y de esputo, con purulencia) está indicado el tratamiento antibiótico desde el inicio, junto con broncodilatadores de acción corta inhalados (beta-2, con o sin anticolinérgico). No corresponde esperar la evolución para decidir (opción d). Respecto al tratamiento crónico, el tratamiento farmacológico de inicio en el EPOC son los broncodilatadores de acción prolongada (LAMA como tiotropio y/o LABA), y los corticoides inhalados no se usan como monoterapia de inicio, sino que se agregan en pacientes con exacerbaciones frecuentes o eosinofilia. Por eso las opciones a y c son incorrectas."
  },
  {
    "numb": 22,
    "id": 136,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "VIÑETA 5 <br> Mujer, 63 años. <br> AP: HTA mal controlada, tabaquista 20 cigarrillos día, niega otros problemas de salud. Portador de disnea sibilante CF - ll y tos crónica con producción regular de esputo. <br> Consulta con médico de referencia por aumento en la última semana, de su disnea habitual que se hace clase adicional ll - lll de la frecuencia y potencia de la tos productiva, Utiliza diariamente beta 2 inhalados de acción corta, que calman parcialmente sus síntomas. Esta es la tercera vez en el último año que presenta un cuadro de estas características. <br> Al examen se destaca: PA 155/100 CV central: normal. <br> PP: MAV disminuido, sibilancias difusas, tiempo espiratorio prolongado. <br> Trae una espirometría que muestra una FEV1/FVC < 70 y FEV1 del 50 % (del predicto) por broncodilatadores. <br> con respecto al tratamiento farmacológico de la exacerbación actual",
    "options": [
      "a. no se indica antibióticos para el cuadro que presenta; es una exacerbación leve y por tanto no tiene indicación",
      "b. la ciprofloxacina a dosis de 500 mg v/o cada 12hs por 14 días es el tratamiento de primera línea",
      "c. la azitromicina a dosis de 500 mg/d y luego 250 mg/d v/o por otros 4 días es el tratamiento de primera línea",
      "d. la asociación de amoxicilina clavulánico 875/125 mg v/o cada 12 hrs por 7 días es el tratamiento de primera línea"
    ],
    "answer": [
      "d. la asociación de amoxicilina clavulánico 875/125 mg v/o cada 12 hrs por 7 días es el tratamiento de primera línea"
    ],
    "comment": "Los gérmenes más frecuentes en las exacerbaciones infecciosas del EPOC son Haemophilus influenzae, Streptococcus pneumoniae y Moraxella catarrhalis. La amoxicilina-clavulánico (875/125 mg cada 12 horas por 7 días) cubre estos agentes y es el esquema de primera línea ambulatorio. La opción a es incorrecta: la paciente tiene criterios para antibiótico (aumento de disnea y de purulencia del esputo). La opción b es incorrecta: las quinolonas (ciprofloxacina) no son primera línea, se reservan para casos con factores de riesgo de Pseudomonas, y la duración habitual es de 5 a 7 días. La opción c es incorrecta: la azitromicina es una alternativa (por ejemplo en alergia a betalactámicos), no la primera línea."
  },
  {
    "numb": 23,
    "id": 137,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Neumonía aguda comunitaria e IRA baja",
    "question": "VIÑETA 6 <br> Paciente de 41 años, tabaquista, lupus en tto con Inmunosupresores desde hace 8 años sin otros antecedentes personales a destacar, consulta por cuadro de 3 días de rinorrea, odinofagia y malestar general. Hace 24 hrs agrega tos con expectoración mucopurulenta y fiebre de 39.0°C en una oportunidad. Al examen se destaca: Tax 38°C, eupneico, BF: faringe congestiva sin exudado. PP: escasos estertores subcrepitantes difusos, no sibilancias. No tirajes. <br> En relación al diagnóstico clínico en paciente:",
    "options": [
      "a. Para definir el diagnóstico es necesario realizar una RxTx de frente y perfil en 24 a 72hrs",
      "b. Por frecuencia es una infección respiratoria alta de probable etiología viral.",
      "c. Se trata de una infección respiratoria aguda baja de probable etiología viral.",
      "d. La RxTx sin foco de consolidación descarta una neumonía aguda comunitaria."
    ],
    "answer": [
      "c. Se trata de una infección respiratoria aguda baja de probable etiología viral."
    ],
    "comment": "El cuadro comenzó con síntomas de vía aérea superior (rinorrea, odinofagia) y luego agregó tos con expectoración y estertores difusos: compromete la vía aérea inferior, y sin signos de consolidación (estertores escasos, sin foco, eupneico, sin tirajes) se plantea una infección respiratoria aguda baja, probablemente una traqueobronquitis aguda de etiología viral, que es la causa más frecuente. La opción b es incorrecta: aunque las infecciones altas son las más frecuentes en general, este paciente ya tiene compromiso bajo. La opción a es incorrecta: el diagnóstico es clínico y la Rx se solicita según criterios clínicos, no en un plazo fijo de 24 a 72 horas. La opción d es incorrecta: una Rx sin consolidación, sobre todo en etapas tempranas o en inmunodeprimidos, no descarta del todo una neumonía; en este paciente (lupus con inmunosupresores) se debe mantener un umbral bajo de sospecha y reevaluar."
  },
  {
    "numb": 24,
    "id": 138,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Neumonía aguda comunitaria e IRA baja",
    "question": "VIÑETA 6 <br> Paciente de 41 años, tabaquista, lupus en tto con Inmunosupresores desde hace 8 años sin otros antecedentes personales a destacar, consulta por cuadro de 3 días de rinorrea, odinofagia y malestar general. Hace 24 hrs agrega tos con expectoración mucopurulenta y fiebre de 39.0°C en una oportunidad. Al examen se destaca: Tax 38°C, eupneico, BF: faringe congestiva sin exudado. PP: escasos estertores subcrepitantes difusos, no sibilancias. No tirajes. <br> Con respecto al paciente de esta viñeta:",
    "options": [
      "a. Debido al reciente inicio de la sintomatología, se debe citar al paciente en 72hrs para realizar Hisopado Nasofaríngeo para SarsCoV2.",
      "b. Los antitusígenos no cambian la evolución de este cuadro.",
      "c. Dado que es un cuadro respiratorio agudo leve, conocer antecedentes ambientales y epidemiológicos tiene escasa relevancia.",
      "d. El tratamiento sintomático en este paciente consiste en la hidratación, reposo relativo, Ibuprofeno 400mg cada 6 a 8hrs v/o y salmeterol 2 puff cada 12hrs."
    ],
    "answer": [
      "b. Los antitusígenos no cambian la evolución de este cuadro."
    ],
    "comment": "El tratamiento de las infecciones respiratorias agudas virales es sintomático: hidratación, reposo relativo y antitérmicos/analgésicos. Los antitusígenos, expectorantes y mucolíticos no modifican la evolución del cuadro ni acortan su duración. La opción a es incorrecta: no hay que esperar 72 horas, si se sospecha COVID-19 el hisopado se realiza ante los síntomas, y más aún en un paciente inmunodeprimido. La opción c es incorrecta: los antecedentes ambientales y epidemiológicos (contactos, viajes, brotes, exposiciones) son relevantes siempre, y más en inmunodeprimidos. La opción d es incorrecta: el salmeterol es un beta-2 de acción prolongada de uso crónico (no se usa en forma sintomática en un cuadro viral sin broncoespasmo; este paciente no tiene sibilancias)."
  },
  {
    "numb": 25,
    "id": 139,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Neumonía aguda comunitaria e IRA baja",
    "question": "En relación a la neumonía aguda comunitaria (NAC):",
    "options": [
      "a. El CURB65 es el score más utilizado en policlínicas del primer nivel de atención.",
      "b. Es la infección del parénquima pulmonar en paciente sin hospitalización en las dos últimas semanas cuyo principal agente etiológico es el S. pneumoniae resistente.",
      "c. La vacuna antigripal debe indicarse luego de los 65 años de edad, o luego de 5 años de la primera dosis si fue administrada antes de los 65 años.",
      "d. El signo que más se asocia al diagnóstico y riesgo de muerte por neumonía es la presencia de polipnea mayor a 30."
    ],
    "answer": [
      "d. El signo que más se asocia al diagnóstico y riesgo de muerte por neumonía es la presencia de polipnea mayor a 30."
    ],
    "comment": "La taquipnea (frecuencia respiratoria >30 por minuto) es el signo clínico que más se asocia al diagnóstico de neumonía y al riesgo de muerte, y es un criterio de gravedad (forma parte del CURB-65 / CRB-65). La opción a es incorrecta: el CURB-65 incluye urea, que requiere laboratorio, por eso en el primer nivel de atención se usa el CRB-65 (sin urea), basado en clínica. La opción b es incorrecta: el S. pneumoniae es el principal agente de la NAC, pero no se lo define como \"resistente\". La opción c es incorrecta: la vacuna antigripal es anual; lo que se indica a los 65 años (o en grupos de riesgo) es la vacuna antineumocócica, con un esquema de refuerzo."
  },
  {
    "numb": 26,
    "id": 140,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Neumonía aguda comunitaria e IRA baja",
    "question": "En relación a la Neumonía Aguda adquirida en la Comunidad:",
    "options": [
      "a. Se caracteriza por inflamación del árbol traqueobronquial y parénquima pulmonar, cuya etiología más frecuente es Haemophilus Influenzae.",
      "b. Una SatO2 < 92% se asocia a eventos adversos mayores en el manejo ambulatorio de los pacientes con neumonía.",
      "c. La RxTx es parte del diagnóstico, siendo necesario para el inicio del tratamiento",
      "d. El tratamiento empírico se basa en broncodilatadores, antibióticos y expectorantes/antitusígenos."
    ],
    "answer": [
      "b. Una SatO2 < 92% se asocia a eventos adversos mayores en el manejo ambulatorio de los pacientes con neumonía."
    ],
    "comment": "Una saturación de oxígeno menor a 92% (aire ambiente) es un marcador de gravedad que se asocia a peor evolución y a eventos adversos en el manejo ambulatorio, por lo que obliga a considerar la internación; por eso se debe medir la saturación en todo paciente con sospecha de neumonía. La opción a es incorrecta: la neumonía es una infección del parénquima pulmonar (alvéolos), y el agente más frecuente es Streptococcus pneumoniae, no el Haemophilus influenzae. La opción c es incorrecta: la Rx confirma el diagnóstico, pero en el primer nivel no es imprescindible para iniciar el tratamiento, que no debe retrasarse si la clínica es sugestiva. La opción d es incorrecta: el tratamiento empírico es antibiótico; los antitusígenos y expectorantes no están indicados."
  },
  {
    "numb": 27,
    "id": 141,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Tabaquismo y cesación tabáquica",
    "question": "VIÑETA 7 <br> Máximo 50 años. Vivía solo al momento de la consulta, viene con su hermana y sobrina. No tiene médico de referencia, no controles en salud. Derivado del segundo nivel de atención posterior a ingreso de CTI por 15 días tras sufrir accidente laboral con diagnóstico de hemoneumotórax izquierdo, fractura vertebral. De la consulta solicita abordaje para mantener abstinencia tabáquica. Fumado de tabaco y cigarrillo desde los 9 años, consumo promedio 30 cigarrillos por día. Posterior al ingreso (hace más de 30 días) no ha Vuelto a consumir tabaco, Tos y expectoración matinal diariamente, Deseo imperioso de fumar en situaciones puntuales: con el mate de la Mañana, posterior a almorzar o cenar. <br> Con respecto a la dependencia en el consumo de tabaco de este paciente:",
    "options": [
      "a. Realizar el test de Fagerstrom en este paciente no tiene utilidad porque está en abstinencia.",
      "b. El deseo de fumar con el mate de la mañana y después de las comidas orienta a una dependencia psicológica",
      "c. El test de Fagerstrom, para evaluar dependencia física, no toma en cuenta el número de cigarrillos que la persona fuma por día.",
      "d. Preguntar la hora del día en la que el paciente fumaba el 1er cigarrillo no aporta información útil en este momento."
    ],
    "answer": [
      "b. El deseo de fumar con el mate de la mañana y después de las comidas orienta a una dependencia psicológica"
    ],
    "comment": "El tabaquismo tiene tres componentes: la dependencia física (a la nicotina), la psicológica (conducta, emociones, deseo ante estímulos) y la social/conductual (hábitos, rituales y situaciones asociadas). El deseo imperioso de fumar ante situaciones puntuales y rutinarias (el mate de la mañana, después de comer) refleja una dependencia psicológica/conductual condicionada por el ambiente. La opción a es incorrecta: el test de Fagerström puede aplicarse sobre el consumo previo y orienta el tratamiento (por ejemplo la necesidad de terapia de reemplazo nicotínico). La opción c es incorrecta: el test sí incluye el número de cigarrillos por día. La opción d es incorrecta: el tiempo hasta el primer cigarrillo de la mañana es un indicador sensible de dependencia física, y es un ítem del Fagerström."
  },
  {
    "numb": 28,
    "id": 142,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "VIÑETA 7 <br> Máximo 50 años. Vivía solo al momento de la consulta, viene con su hermana y sobrina. No tiene médico de referencia, no controles en salud. Derivado del segundo nivel de atención posterior a ingreso de CTI por 15 días tras sufrir accidente laboral con diagnóstico de hemoneumotórax izquierdo, fractura vertebral. De la consulta solicita abordaje para mantener abstinencia tabáquica. Fumado de tabaco y cigarrillo desde los 9 años, consumo promedio 30 cigarrillos por día. Posterior al ingreso (hace más de 30 días) no ha Vuelto a consumir tabaco, Tos y expectoración matinal diariamente, Deseo imperioso de fumar en situaciones puntuales: con el mate de la Mañana, posterior a almorzar o cenar. <br> Con respecto a las enfermedades tabaco dependientes.",
    "options": [
      "a. El paciente tiene un indice paquete año mayor a 60,",
      "b. El paciente tiene un índice paquete año de 40.",
      "c. El paciente presenta una Enfermedad Pulmonar Obstructiva Crónica por presentar tos y expectoración matinal diarias",
      "d. El fumador pasivo no tiene mayor riesgo de morir por una enfermedad cardiovascular, pero sí puede sufrir enfermedades crónicas respiratorias"
    ],
    "answer": [
      "a. El paciente tiene un indice paquete año mayor a 60,"
    ],
    "comment": "El índice paquete-año se calcula como (cigarrillos por día ÷ 20) × años de consumo. El paciente fuma 30 cigarrillos por día (1,5 paquetes) desde los 9 años y hoy tiene 50 años, es decir, unos 41 años de consumo: 1,5 × 41 ≈ 61,5 paquetes-año, o sea, mayor a 60 (lo que implica un consumo muy intenso y alto riesgo de EPOC, cáncer de pulmón y enfermedad cardiovascular). La opción b es por tanto incorrecta. La opción c es incorrecta: la tos y la expectoración matinal sugieren bronquitis crónica, pero el diagnóstico de EPOC requiere confirmación con espirometría (VEF1/CVF <70% post broncodilatador). La opción d es incorrecta: el fumador pasivo también tiene mayor riesgo cardiovascular (cardiopatía isquémica, ACV), además del riesgo respiratorio."
  },
  {
    "numb": 29,
    "id": 143,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Tabaquismo y cesación tabáquica",
    "question": "VIÑETA 7 <br> Máximo 50 años. Vivía solo al momento de la consulta, viene con su hermana y sobrina. No tiene médico de referencia, no controles en salud. Derivado del segundo nivel de atención posterior a ingreso de CTI por 15 días tras sufrir accidente laboral con diagnóstico de hemoneumotórax izquierdo, fractura vertebral. De la consulta solicita abordaje para mantener abstinencia tabáquica. Fumado de tabaco y cigarrillo desde los 9 años, consumo promedio 30 cigarrillos por día. Posterior al ingreso (hace más de 30 días) no ha Vuelto a consumir tabaco, Tos y expectoración matinal diariamente, Deseo imperioso de fumar en situaciones puntuales: con el mate de la Mañana, posterior a almorzar o cenar. <br> Con respecto al modelo de etapas de cambio de Prochaska Y Diclemente,",
    "options": [
      "a. El paciente se encuentra en etapa de preparación, le indicará que concurra a un grupo terapéutico 1 mes.",
      "b. Maximo se encuentra en etapa de mantenimiento, le indicará control en 1 mes.",
      "c. Se usa para saber el grado de motivación para el cambio antes de realizar cualquier intervención para la cesación del tabaquismo.",
      "d. Son etapas por la que pasa el individuo en el proceso hacia el abandono del tabaquismo, manteniendo un orden sucesivo."
    ],
    "answer": [
      "c. Se usa para saber el grado de motivación para el cambio antes de realizar cualquier intervención para la cesación del tabaquismo."
    ],
    "comment": "El modelo transteórico de Prochaska y DiClemente describe las etapas de cambio (precontemplación, contemplación, preparación, acción, mantenimiento y recaída) y sirve para conocer la motivación de la persona y así adecuar la intervención a su momento. Por eso se evalúa antes de intervenir. La opción d es incorrecta: no es un proceso lineal y estrictamente sucesivo, sino cíclico (en espiral), y el paciente puede avanzar, retroceder o recaer y volver a empezar. Las opciones a y b son incorrectas: Máximo lleva más de 30 días sin fumar y ha dejado de fumar hace poco, por lo que está en etapa de acción (el mantenimiento se considera después de unos 6 meses de abstinencia) y no de preparación ni de mantenimiento."
  },
  {
    "numb": 30,
    "id": 144,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Neumonía aguda comunitaria e IRA baja",
    "question": "VIÑETA 7 <br> Máximo 50 años. Vivía solo al momento de la consulta, viene con su hermana y sobrina. No tiene médico de referencia, no controles en salud. Derivado del segundo nivel de atención posterior a ingreso de CTI por 15 días tras sufrir accidente laboral con diagnóstico de hemoneumotórax izquierdo, fractura vertebral. De la consulta solicita abordaje para mantener abstinencia tabáquica. Fumado de tabaco y cigarrillo desde los 9 años, consumo promedio 30 cigarrillos por día. Posterior al ingreso (hace más de 30 días) no ha Vuelto a consumir tabaco, Tos y expectoración matinal diariamente, Deseo imperioso de fumar en situaciones puntuales: con el mate de la Mañana, posterior a almorzar o cenar. <br> Con respecto al tratamiento de este paciente.",
    "options": [
      "a. La evidencia está a favor de recomendarle cigarrillos electrónicos, aunque presente leves riesgos.",
      "b. La terapia de reemplazo de nicotina no debería iniciarse durante la internación.",
      "c. La bupropión y la terapia de reemplazo nicotínico sería adecuados para este paciente.",
      "d. La evidencia está a favor de indicarle Alprazolam 1mg v/o cuando presente deseo de fumar."
    ],
    "answer": [
      "c. La bupropión y la terapia de reemplazo nicotínico sería adecuados para este paciente."
    ],
    "comment": "El tratamiento farmacológico de primera línea de la cesación tabáquica incluye la terapia de reemplazo nicotínico (parches, chicles, comprimidos), el bupropión y la vareniclina, asociados a abordaje psicológico y conductual. Dado su consumo muy alto (30 cigarrillos/día) y su dependencia, el bupropión y el reemplazo nicotínico son opciones adecuadas, solos o combinados. La opción a es incorrecta: no hay evidencia suficiente para recomendar los cigarrillos electrónicos como tratamiento y no son inocuos. La opción b es incorrecta: la terapia de reemplazo nicotínico puede y debe ofrecerse durante la internación para aliviar la abstinencia. La opción d es incorrecta: las benzodiazepinas no tienen indicación en la cesación tabáquica."
  },
  {
    "numb": 31,
    "id": 145,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Comunicación de malas noticias",
    "question": "VIÑETA 8 <br> María concurrió a la policlinica de Mastologia acompañada por su esposo, quien ya conoce los resultados de los estudios que se le realizaron. La paciente llega con resultados que confirman metástasis óseas. “Desde hace varias semanas me duele la cadera, me mejora cuando camino pero si me quedo quieta es horrible. Después de la operación de la mama marché muy bien, pero ahora algo me pasa. No es normal esto. Nunca había tenido dolor”. El médico ajusta la analgesia. Mientras éste sale del consultorio para buscar recetas el esposo sale a su encuentro y le solicita que no le informe los resultados a María. “Le pido por favor Dr., no le diga los resultados porque no lo va a tolerar”. <br> Con respecto al abordaje comunicacional, aplicando el modelo de Comunicación de Malas Noticias, ¿cuál es la primera medida que debe tomar en cuenta el médico?",
    "options": [
      "a. Derivar al paciente a la consulta con el psiquiatra para indagar ideas de muerte.",
      "b. Respetar la decisión del esposo y proponer una reunión familiar",
      "c. Indagar la percepción del paciente sobre la situación clínica actual.",
      "d. Acordar con la familia cuál es la mejor estrategia a seguir"
    ],
    "answer": [
      "c. Indagar la percepción del paciente sobre la situación clínica actual."
    ],
    "comment": "En los protocolos de comunicación de malas noticias (como SPIKES), tras preparar el entorno, el primer paso es explorar qué sabe y cómo percibe la paciente su situación (Percepción) y luego cuánto quiere saber (Invitación), para recién después compartir la información de forma gradual y empática. Aquí María ya muestra sospecha de que \"algo pasa\" y tiene derecho a ser informada. La opción b es incorrecta: la solicitud del esposo no puede prevalecer sobre el derecho de la paciente a conocer su diagnóstico (autonomía), ocultarlo es un pacto de silencio que daña la relación médico-paciente y la confianza. La opción d es incorrecta: la estrategia se define con la paciente, no solo con la familia (aunque se la puede involucrar con su consentimiento). La opción a es incorrecta: no hay indicios que justifiquen una derivación psiquiátrica inicial."
  },
  {
    "numb": 32,
    "id": 146,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "VIÑETA 9 <br> Paciente de sexo masculino, de 59, divorciado con 3 hijos varones (28, 25 y 23 años), vive solo. Primaria completa, realiza changas. Consumidor de 1 paquete de cigarrillos diarios desde hace 20 años y bebedor de 1 litro de vino diario. Intemado, cursando el post-operatorio de una cirugía por carcinoma de colon hace dos semanas. Desde entonces se encuentra en abstinencia del alcohol, manifestando en la entrevista: “Siempre me decían que no tomara más, que me iba a traer problemas. Desde que estoy acá no he tomado nada ni me tenté, yo qué sé… Fumar fumo, no me puedo aguantar. Solo tomamos una cerveza con mi hermano el otro dia. Lo del vino yo qué sé, me jodió la vida, tengo que poder, los médicos me van a ayudar“. <br> Identifique en qué etapa de la rueda del cambio se encuentra el paciente con respecto al alcoholismo.",
    "options": [
      "a. Contemplación.",
      "b. Mantenimiento.",
      "c. Pre-contemplación.",
      "d. Determinación (o preparación)"
    ],
    "answer": [
      "a. Contemplación."
    ],
    "comment": "En la contemplación la persona reconoce que tiene un problema y piensa en cambiar, pero está ambivalente y todavía no se ha comprometido con un plan concreto. El paciente admite que el alcohol \"le jodió la vida\", reconoce el problema y expresa la necesidad de cambiar (\"tengo que poder\"), pero a la vez se muestra ambivalente: tomó una cerveza con su hermano y minimiza. La abstinencia actual es forzada por la internación y no una decisión sostenida. No está en precontemplación (que implicaría negar el problema y no pensar en cambiar), ni en preparación (no hay plan concreto), ni en mantenimiento (que requiere un período prolongado de cambio sostenido)."
  },
  {
    "numb": 33,
    "id": 147,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "VIÑETA 9 <br> Paciente de sexo masculino, de 59, divorciado con 3 hijos varones (28, 25 y 23 años), vive solo. Primaria completa, realiza changas. Consumidor de 1 paquete de cigarrillos diarios desde hace 20 años y bebedor de 1 litro de vino diario. Intemado, cursando el post-operatorio de una cirugía por carcinoma de colon hace dos semanas. Desde entonces se encuentra en abstinencia del alcohol, manifestando en la entrevista: “Siempre me decían que no tomara más, que me iba a traer problemas. Desde que estoy acá no he tomado nada ni me tenté, yo qué sé… Fumar fumo, no me puedo aguantar. Solo tomamos una cerveza con mi hermano el otro dia. Lo del vino yo qué sé, me jodió la vida, tengo que poder, los médicos me van a ayudar“. <br> Cuál es la intervención más apropiada para este paciente en función de la etapa de la rueda del cambio en la que se encuentra?",
    "options": [
      "a. Proponerle incluir el tabaco como recurso motivador para el cambio.",
      "b. Mostrar las razones por las cuales cambiar la conducta de forma efectiva.",
      "c. Ayudar al paciente a identificar las dificultades para prevenir la recaída.",
      "d. Ayudar al paciente a orientar sus planteos para ejecutar el cambio."
    ],
    "answer": [
      "d. Ayudar al paciente a orientar sus planteos para ejecutar el cambio."
    ],
    "comment": "El paciente ya reconoce el problema y expresa deseo de cambiar: la intervención adecuada es reforzar esa motivación, resolver la ambivalencia y ayudarlo a transformar sus planteos en decisiones y acciones concretas (fijar metas, elegir estrategias, plantear apoyos). Las demás opciones corresponden a otras etapas: mostrar las razones para cambiar (b) es propio de la precontemplación; prevenir la recaída (c) es propio del mantenimiento; y la opción a es incorrecta porque el tabaco es otra adicción y no un recurso motivador para dejar el alcohol (además, el abordaje debe respetar su ritmo y no imponer cambios simultáneos que no pidió)."
  },
  {
    "numb": 34,
    "id": 148,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "La entrevista motivacional ayuda a resolver la ambivalencia que existe ante las conductas no saludables. ¿Qué debe hacer el médico durante la misma?",
    "options": [
      "a. Tratar de convencer al paciente utilizando argumentos racionales.",
      "b. Mostrar al paciente su conocimiento y manejo sobre el lema.",
      "c. Indagar los motivos del paciente para cambiar y las resistencias al cambio",
      "d. Tener en mente que la responsabilidad final del resultado es del médico."
    ],
    "answer": [
      "c. Indagar los motivos del paciente para cambiar y las resistencias al cambio"
    ],
    "comment": "La entrevista motivacional es un estilo de comunicación colaborativo y centrado en el paciente, cuyo objetivo es que sea la propia persona quien exprese sus razones para cambiar y resuelva su ambivalencia. El médico explora los motivos a favor y en contra del cambio (incluidas las resistencias), con preguntas abiertas, escucha reflexiva, empatía y sin confrontar. La opción a es incorrecta: tratar de convencer con argumentos racionales genera resistencia. La opción b es incorrecta: no se trata de exhibir conocimiento ni de adoptar un rol de experto autoritario. La opción d es incorrecta: la responsabilidad del cambio es del paciente, el médico es un facilitador."
  },
  {
    "numb": 35,
    "id": 149,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Psicoprofilaxis y ansiedad posquirúrgica",
    "question": "¿Cuál de las siguientes situaciones se asocia con mayor frecuencia al aumento de niveles de ansiedad luego de la cirugía?",
    "options": [
      "a. Malestar con el equipo de salud.",
      "b. Aumento de solicitud de analgésicos.",
      "c. Aumento de la estancia hospitalaria,",
      "d. Incertidumbre frente a la evolución."
    ],
    "answer": [
      "b. Aumento de solicitud de analgésicos."
    ],
    "comment": "En el posoperatorio la ansiedad y el dolor se potencian mutuamente: la ansiedad aumenta la percepción del dolor y el umbral doloroso disminuye, por lo que los pacientes ansiosos solicitan más analgésicos. El aumento de solicitud de analgésicos es la situación que más se asocia a ansiedad posquirúrgica. Las otras opciones (malestar con el equipo, estancia hospitalaria prolongada e incertidumbre) pueden ser consecuencias o factores relacionados, pero la ansiedad elevada se manifiesta más frecuentemente con mayor demanda de analgesia. Es un dato útil para detectar y tratar la ansiedad (información preoperatoria, apoyo emocional) y no solo aumentar la analgesia."
  },
  {
    "numb": 36,
    "id": 150,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "VIÑETA 10 <br> Durante el control en Salud de Santiago de 14 años de edad, surge que el adolescente ha consumido alcohol en los últimos meses. Si bien no de forma regular, lo hizo en varias oportunidades y asimismo refieren haber fumado marihuana algunas veces junto a sus compañeros de liceo. Dice Santiago: “No lo hago siempre, he probado por curiosidad, porque todos mis amigos lo hacen” <br> ¿Cómo calificaría el uso de sustancias de Santiago?",
    "options": [
      "a. Ocasional",
      "b. Experiencial",
      "c. Dependiente",
      "d. Habitual"
    ],
    "answer": [
      "b. Experiencial"
    ],
    "comment": "El consumo experimental (o experiencial) es el de las primeras experiencias con una sustancia, motivadas por curiosidad y por la presión o el ejemplo del grupo de pares, sin regularidad ni patrón establecido. Santiago lo hizo \"por curiosidad, porque todos mis amigos lo hacen\", algunas veces y no de forma regular. El consumo ocasional es el uso esporádico pero ya integrado, con cierta elección de la persona; el habitual implica uso frecuente y sostenido; y el dependiente implica compulsión, pérdida de control y deterioro en distintas áreas de la vida. Ninguno de estos corresponde al caso."
  },
  {
    "numb": 37,
    "id": 151,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "Las sustancias psicoactivas son susceptibles de generar tolerancia y dependencia ¿A qué hace referencia el término dependencia psíquica?",
    "options": [
      "a. A que el organismo sé habituó a la sustancia y necesita mantener un determinado nivel en sangre.",
      "b. Al uso de sustancias de forma recreativa, donde no se ven afectadas ninguna de sus áreas sociales.",
      "c. A la compulsión por experimentar un estado afectivo agradable o liberarse de un estado displacentero.",
      "d. A que el o cuerpo habituado a la presencia de una sustancia pueda estar sin consumir experimentando estados agradables."
    ],
    "answer": [
      "c. A la compulsión por experimentar un estado afectivo agradable o liberarse de un estado displacentero."
    ],
    "comment": "La dependencia psíquica es el impulso o compulsión a consumir una sustancia para obtener placer (un estado afectivo agradable) o para aliviar el malestar emocional (un estado displacentero), y se asocia al deseo intenso o craving. La opción a describe la dependencia física (adaptación del organismo, necesidad de mantener niveles de la sustancia y aparición de síndrome de abstinencia al suspenderla). La opción b describe el consumo recreativo, que no implica dependencia. La opción d está mal formulada: en la dependencia física, la ausencia de la sustancia produce malestar (abstinencia), no estados agradables."
  },
  {
    "numb": 40,
    "id": 152,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Adulto mayor (maltrato y suicidio)",
    "question": "¿Con qué frecuencia en Uruguay un adulto mayor decide quitarse la vida?",
    "options": [
      "a. Diariamente",
      "b. Cada 2 días",
      "c. Cada 7 días",
      "d. Cada 10 días"
    ],
    "answer": [
      "b. Cada 2 días"
    ],
    "comment": "En Uruguay las personas adultas mayores, en especial los varones de edad avanzada, tienen las tasas de suicidio más altas de todos los grupos etarios, y el país está entre los de mayor tasa de suicidio de la región. Según los datos de la materia, se registra un suicidio de una persona adulta mayor aproximadamente cada 2 días. Es un problema de salud pública prioritario: los factores de riesgo incluyen depresión, soledad, pérdida de roles y de seres queridos, enfermedades crónicas y dolor, y su abordaje requiere detección precoz de la depresión, evaluación del riesgo suicida en el primer nivel de atención y fortalecimiento de las redes de apoyo."
  },
  {
    "numb": 1,
    "id": 153,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1 </br> Paciente de sexo femenino, 40 años. Trabaja en un laboratorio. No fumadora. Asmática desde los 25 años con crisis esporádicas que trata con salbutamol a demanda y prednisona 40 mg por 3 días. Nunca internaciones por el asma. Concurre a control sin síntomas de exacerbación en el momento. </br> ¿Qué tratamiento indicaría?",
    "options": [
      "a. Fluticasona 125 mcg inhalado a demanda",
      "b. Salbutamol 100 mcg inhalado a demanda",
      "c. Fluticasona 250 mcg inhalado cada 12 hs",
      "d. Bromuro de ipratropio 40 mcg inhalado cada 12 hs"
    ],
    "answer": [
      "c. Fluticasona 250 mcg inhalado cada 12 hs"
    ],
    "comment": "La paciente presenta crisis asmáticas que requieren corticoides sistémicos (prednisona 40 mg), lo que indica inflamación bronquial persistente y riesgo futuro de exacerbaciones. Requiere tratamiento controlador diario con corticoide inhalado (CI) reglado (fluticasona 250 mcg cada 12 horas). No se indica fluticasona sola a demanda ni salbutamol en monoterapia por el mayor riesgo de crisis graves, y el ipratropio no es tratamiento de mantenimiento de primera línea en asma."
  },
  {
    "numb": 2,
    "id": 154,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1 </br> Paciente de sexo femenino, 40 años. Trabaja en un laboratorio. No fumadora. Asmática desde los 25 años con crisis esporádicas que trata con salbutamol a demanda y prednisona 40 mg por 3 días. Nunca internaciones por el asma. Concurre a control sin síntomas de exacerbación en el momento. </br> Con respecto al tratamiento con corticoides inhalados:",
    "options": [
      "a. Generan dependencia con su uso crónico",
      "b. Reducen el riesgo de crisis de asma",
      "c. Están contraindicados en el asma bien controlada",
      "d. Aumentan los síntomas de reflujo gastroesofágico"
    ],
    "answer": [
      "b. Reducen el riesgo de crisis de asma"
    ],
    "comment": "Los corticoides inhalados constituyen la base del tratamiento controlador del asma porque disminuyen la inflamación de la vía aérea, reducen la frecuencia y gravedad de las exacerbaciones (crisis), las hospitalizaciones y la mortalidad. No generan dependencia física, no están contraindicados en el asma controlada (mantienen el control) y no agravan el reflujo gastroesofágico."
  },
  {
    "numb": 3,
    "id": 155,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1 </br> Paciente de sexo femenino, 40 años. Trabaja en un laboratorio. No fumadora. Asmática desde los 25 años con crisis esporádicas que trata con salbutamol a demanda y prednisona 40 mg por 3 días. Nunca internaciones por el asma. Concurre a control sin síntomas de exacerbación en el momento. </br> Con respecto a los broncodilatadores de acción corta, señale la opción correcta:",
    "options": [
      "a. Su uso está contraindicado junto a los anticolinérgicos de acción corta",
      "b. El temblor y la taquicardia son efectos adversos frecuentes",
      "c. El uso de más de 600 dosis por año se asocia a menor riesgo de exacerbaciones",
      "d. Existe la presentación vía oral de salbutamol"
    ],
    "answer": [
      "b. El temblor y la taquicardia son efectos adversos frecuentes"
    ],
    "comment": "Los agonistas beta-2 adrenérgicos de acción corta (SABA, como el salbutamol) producen frecuentemente temblor fino distal y taquicardia por estimulación beta-adrenérgica. Pueden combinarse con anticolinérgicos de acción corta (ipratropio) en crisis moderadas-graves; y el uso excesivo (más de 3 inhaladores o 600 dosis/año) se asocia a mayor riesgo de exacerbaciones graves y mortalidad."
  },
  {
    "numb": 4,
    "id": 156,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1 </br> Paciente de sexo femenino, 40 años. Trabaja en un laboratorio. No fumadora. Asmática desde los 25 años con crisis esporádicas que trata con salbutamol a demanda y prednisona 40 mg por 3 días. Nunca internaciones por el asma. Concurre a control sin síntomas de exacerbación en el momento. </br> Sobre los síntomas de asma, señale la opción correcta:",
    "options": [
      "a. En general, los asmáticos manifiestan un síntoma a la vez",
      "b. Suelen aparecer o empeorar con las infecciones virales",
      "c. Raramente son desencadenados por ejercicio, risa, alérgenos y aire frío",
      "d. Suelen mejorar en la noche o al despertar"
    ],
    "answer": [
      "b. Suelen aparecer o empeorar con las infecciones virales"
    ],
    "comment": "Las infecciones virales respiratorias son uno de los desencadenantes más frecuentes de aparición y empeoramiento de los síntomas y crisis asmáticas. Típicamente coexisten varios síntomas (disnea, sibilancias, tos, opresión torácica), empeoran durante la noche o al despertar, y son desencadenados con frecuencia por ejercicio, risa, aire frío y alérgenos."
  },
  {
    "numb": 5,
    "id": 157,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1 </br> Paciente de sexo femenino, 40 años. Trabaja en un laboratorio. No fumadora. Asmática desde los 25 años con crisis esporádicas que trata con salbutamol a demanda y prednisona 40 mg por 3 días. Nunca internaciones por el asma. Concurre a control sin síntomas de exacerbación en el momento. </br> En relación al asma como enfermedad, señale lo correcto:",
    "options": [
      "a. Si el ejercicio es un desencadenante de exacerbación, debe evitarse",
      "b. Evitar los alérgenos desencadenantes suele ser una medida sencilla y económica de aplicar",
      "c. A quienes iniciaron síntomas en la edad adulta, se impone evaluar si se trata de un asma ocupacional",
      "d. Tratar el reflujo gastroesofágico asintomático es beneficioso para el control del asma"
    ],
    "answer": [
      "c. A quienes iniciaron síntomas en la edad adulta, se impone evaluar si se trata de un asma ocupacional"
    ],
    "comment": "Todo paciente con inicio del asma en la edad adulta (como esta paciente a los 25 años, que además trabaja en un laboratorio) debe ser evaluado para descartar asma ocupacional o agravada por el trabajo. El ejercicio no debe evitarse sino controlarse adecuadamente; la evitación completa de alérgenos suele ser difícil y costosa; y tratar el RGE asintomático no mejora el control del asma."
  },
  {
    "numb": 6,
    "id": 158,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 2 </br> 63 años, sexo femenino, trabaja en una fábrica. MC: Trae paraclínica solicitada por hallazgo de Creatininemia 1,2 y proteinuria aislada ++ en carné de salud hace 4 meses. De la paraclínica se destaca: Azoemia 55mg/dl, Creatininemia 1,11 mg/dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI; 52,8 ml/min/1,73m2. Resultado de Proteinuria de 24hs: 450mg. AP: Obesidad, DM2 diagnosticada hace 5 años, en tratamiento con Metformina 850 2 veces por día, última Hb glicosilada 8%. HTA sin tratamiento farmacológico, cifras habituales 140/90mmHg. </br> ¿Cómo realiza diagnóstico de enfermedad renal crónica en esta paciente?",
    "options": [
      "a. Solicitaría microalbuminuria para completar el diagnóstico",
      "b. Solicitaría creatininemia en 6 meses para completar el diagnóstico",
      "c. Solicitaría creatininemia en 3 meses para completar el diagnóstico",
      "d. Ya tiene diagnóstico con los resultados de hoy."
    ],
    "answer": [
      "d. Ya tiene diagnóstico con los resultados de hoy."
    ],
    "comment": "La enfermedad renal crónica (ERC) se define por la presencia de daño renal (p. ej., proteinuria/albuminuria) y/o descenso del filtrado glomerular (< 60 ml/min/1,73 m²) persistentes durante al menos 3 meses. La paciente ya presentaba creatininemia elevada y proteinuria hace 4 meses y hoy persiste con FG de 52,8 ml/min/1,73 m² y proteinuria de 450 mg/24 h, por lo que cumple criterios diagnósticos en esta consulta."
  },
  {
    "numb": 7,
    "id": 159,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 2 </br> 63 años, sexo femenino, trabaja en una fábrica. MC: Trae paraclínica solicitada por hallazgo de Creatininemia 1,2 y proteinuria aislada ++ en carné de salud hace 4 meses. De la paraclínica se destaca: Azoemia 55mg/dl, Creatininemia 1,11 mg/dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI; 52,8 ml/min/1,73m2. Resultado de Proteinuria de 24hs: 450mg. AP: Obesidad, DM2 diagnosticada hace 5 años, en tratamiento con Metformina 850 2 veces por día, última Hb glicosilada 8%. HTA sin tratamiento farmacológico, cifras habituales 140/90mmHg. </br> ¿Cuál sospecha que es la etiología del daño renal en esta paciente?",
    "options": [
      "a. Enfermedad glomerular primaria (Glomerulonefritis)",
      "b. Enfermedad glomerular secundaria (Nefropatía diabética)",
      "c. Enfermedad vascular (Nefropatía diabética)",
      "d. Enfermedad vascular (Nefropatía membranosa)"
    ],
    "answer": [
      "b. Enfermedad glomerular secundaria (Nefropatía diabética)"
    ],
    "comment": "Ante una paciente con diabetes mellitus tipo 2 mal controlada (HbA1c 8%), hipertensión arterial y obesidad que presenta proteinuria significativa y caída del filtrado glomerular, la causa más probable es una enfermedad glomerular secundaria: la nefropatía diabética (enfermedad renal diabética)."
  },
  {
    "numb": 8,
    "id": 160,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 2 </br> 63 años, sexo femenino, trabaja en una fábrica. MC: Trae paraclínica solicitada por hallazgo de Creatininemia 1,2 y proteinuria aislada ++ en carné de salud hace 4 meses. De la paraclínica se destaca: Azoemia 55mg/dl, Creatininemia 1,11 mg/dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI; 52,8 ml/min/1,73m2. Resultado de Proteinuria de 24hs: 450mg. AP: Obesidad, DM2 diagnosticada hace 5 años, en tratamiento con Metformina 850 2 veces por día, última Hb glicosilada 8%. HTA sin tratamiento farmacológico, cifras habituales 140/90mmHg. </br> ¿Qué medida de nefroprevención indicará en esta consulta?",
    "options": [
      "a. Suspender metformina",
      "b. Agregar un diurético",
      "c. Agregar un calcio antagonista",
      "d. Agregar un inhibidor de la enzima convertidora de angiotensina"
    ],
    "answer": [
      "d. Agregar un inhibidor de la enzima convertidora de angiotensina"
    ],
    "comment": "En pacientes con ERC proteinúrica, DM2 e HTA, el bloqueo del sistema renina-angiotensina-aldosterona con un IECA (o ARA-II) es la medida nefroprotectora de primera línea porque reduce la presión intraglomerular, disminuye la proteinuria y enlentece la progresión del daño renal. Con FG > 45 ml/min/1,73 m² no corresponde suspender la metformina (se suspende si FG < 30)."
  },
  {
    "numb": 9,
    "id": 161,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 2 </br> 63 años, sexo femenino, trabaja en una fábrica. MC: Trae paraclínica solicitada por hallazgo de Creatininemia 1,2 y proteinuria aislada ++ en carné de salud hace 4 meses. De la paraclínica se destaca: Azoemia 55mg/dl, Creatininemia 1,11 mg/dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI; 52,8 ml/min/1,73m2. Resultado de Proteinuria de 24hs: 450mg. AP: Obesidad, DM2 diagnosticada hace 5 años, en tratamiento con Metformina 850 2 veces por día, última Hb glicosilada 8%. HTA sin tratamiento farmacológico, cifras habituales 140/90mmHg. </br> Cuál será el objetivo terapéutico de Hemoglobina glicosilada en esta paciente?",
    "options": [
      "a. Hemoglobina glicosilada menor a 8%",
      "b. Hemoglobina glicosilada menor a 7,5%",
      "c. Hemoglobina glicosilada menor a 7%",
      "d. Hemoglobina glicosilada menor a 6,5%"
    ],
    "answer": [
      "c. Hemoglobina glicosilada menor a 7%"
    ],
    "comment": "En la mayoría de los adultos no gestantes con DM2 y enfermedad renal diabética (sin fragilidad extrema, expectativa de vida limitada ni alto riesgo de hipoglucemia), el objetivo general de control glucémico para prevenir progresión de complicaciones microvasculares es una HbA1c menor a 7%."
  },
  {
    "numb": 10,
    "id": 162,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Lumbalgia aguda",
    "question": "VIÑETA 3 </br> Hombre, 50 años, trabaja en empresa de mudanzas desde hace 15 años. MC: dolor lumbar. EA: Consulta en su policlínica con médico de referencia por dolor lumbar de 48 hrs de evolución, lateralizado a der, que aparece posterior a realizar un movimiento brusco de rotación de tronco mientras cargaba heladera para evitar que cayese. Refiere tener dolor de intensidad 4-5/10 que le impide realizar sus tareas laborales por lo que está en reposo en su casa desde el evento. Esto lo alivia. Además, relata dolor que le corre por detrás del muslo hasta el tercio medio. Niega parestesias. AP: HTA en tratamiento con dieta hiposódica y losartán 50 mg/d con buena respuesta. Niega problemas de salud relacionados con el aparato locomotor. Examen: Normolíneo. Buen estado general. QA y musc: impresiona una ligera escoliosis lumbar dextro-cóncava. Duele la palpación de la musculatura paravertebral a der. Neurológico: Lasegue homolateral negativo. Reflejos rotuliano y aquiliano presentes simétricos. </br> Este paciente es portador de una lumbalgia aguda inespecífica. En relación a esta entidad es correcto afirmar que:",
    "options": [
      "a. Es un cuadro frecuente, que requiere instaurar tratamiento para su resolución",
      "b. Es un cuadro de presentación patognomónica en personas mayores de 50 años",
      "c. Es un Cuadro frecuente, que puede resolverse sin mediar tratamiento específico",
      "d. Es un cuadro que requiere identificar la o las estructuras involucradas para su tratamiento"
    ],
    "answer": [
      "c. Es un Cuadro frecuente, que puede resolverse sin mediar tratamiento específico"
    ],
    "comment": "La lumbalgia aguda inespecífica es sumamente frecuente y autolimitada en la mayoría de los casos (la gran mayoría mejora espontáneamente en las primeras semanas). No se requiere identificar la estructura anatómica exacta causante del dolor para su manejo inicial."
  },
  {
    "numb": 11,
    "id": 163,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Lumbalgia aguda",
    "question": "VIÑETA 3 </br> Hombre, 50 años, trabaja en empresa de mudanzas desde hace 15 años. MC: dolor lumbar. EA: Consulta en su policlínica con médico de referencia por dolor lumbar de 48 hrs de evolución, lateralizado a der, que aparece posterior a realizar un movimiento brusco de rotación de tronco mientras cargaba heladera para evitar que cayese. Refiere tener dolor de intensidad 4-5/10 que le impide realizar sus tareas laborales por lo que está en reposo en su casa desde el evento. Esto lo alivia. Además, relata dolor que le corre por detrás del muslo hasta el tercio medio. Niega parestesias. AP: HTA en tratamiento con dieta hiposódica y losartán 50 mg/d con buena respuesta. Niega problemas de salud relacionados con el aparato locomotor. Examen: Normolíneo. Buen estado general. QA y musc: impresiona una ligera escoliosis lumbar dextro-cóncava. Duele la palpación de la musculatura paravertebral a der. Neurológico: Lasegue homolateral negativo. Reflejos rotuliano y aquiliano presentes simétricos. </br> Cuál es la etiología más probable que da origen al cuadro de este paciente?",
    "options": [
      "a. Por las características de su trabajo y la presentación clínica, tiene una alta chance de ser portador de una extrusión discal.",
      "b. Por las características de su trabajo y la presentación clínica, tiene una alta chance de ser portador de un canal estrecho lumbar.",
      "c. Por las características de su trabajo y la presentación clínica, las alteraciones músculo tendinosas y las alteraciones degenerativas son las más frecuentemente involucradas.",
      "d. Por los hallazgos del examen físico y la ausencia de antecedentes personales, la escoliosis - degenerativa del adulto es la causa más probable."
    ],
    "answer": [
      "c. Por las características de su trabajo y la presentación clínica, las alteraciones músculo tendinosas y las alteraciones degenerativas son las más frecuentemente involucradas."
    ],
    "comment": "En la lumbalgia mecánica aguda tras esfuerzo y en trabajadores manuales de mediana edad sin déficit neurológico ni irradiación radicular verdadera, la causa más frecuente corresponde a sobrecargas o distensiones músculo-tendinosas/ligamentarias y cambios degenerativos osteoarticulares."
  },
  {
    "numb": 12,
    "id": 164,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Lumbalgia aguda",
    "question": "VIÑETA 3 </br> Hombre, 50 años, trabaja en empresa de mudanzas desde hace 15 años. MC: dolor lumbar. EA: Consulta en su policlínica con médico de referencia por dolor lumbar de 48 hrs de evolución, lateralizado a der, que aparece posterior a realizar un movimiento brusco de rotación de tronco mientras cargaba heladera para evitar que cayese. Refiere tener dolor de intensidad 4-5/10 que le impide realizar sus tareas laborales por lo que está en reposo en su casa desde el evento. Esto lo alivia. Además, relata dolor que le corre por detrás del muslo hasta el tercio medio. Niega parestesias. AP: HTA en tratamiento con dieta hiposódica y losartán 50 mg/d con buena respuesta. Niega problemas de salud relacionados con el aparato locomotor. Examen: Normolíneo. Buen estado general. QA y musc: impresiona una ligera escoliosis lumbar dextro-cóncava. Duele la palpación de la musculatura paravertebral a der. Neurológico: Lasegue homolateral negativo. Reflejos rotuliano y aquiliano presentes simétricos. </br> En cuanto a la participación neurológica (raíz nerviosa lumbar) en este paciente:",
    "options": [
      "a. Que la maniobra de Lasegue sea negativa es incongruente, porque el paciente presenta una ciática.",
      "b. Que la maniobra de Lasegue sea negativa es congruente, porque el paciente no presenta una ciática.",
      "c. El dolor que llega hasta la mitad del muslo habla de la participación de la raíz L5.",
      "d. La ciática es un elemento clínico de baja sensibilidad y alta especificidad para el diagnóstico de participación de raíz nerviosa, presente en este paciente."
    ],
    "answer": [
      "b. Que la maniobra de Lasegue sea negativa es congruente, porque el paciente no presenta una ciática."
    ],
    "comment": "El dolor referido hasta el tercio medio posterior del muslo (sin sobrepasar la rodilla), en ausencia de parestesias y con reflejos simétricos, corresponde a un dolor somático referido y no a una ciática (radiculopatía). Por ello, es completamente congruente que la maniobra de Lasègue resulte negativa."
  },
  {
    "numb": 13,
    "id": 165,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Lumbalgia aguda",
    "question": "VIÑETA 3 </br> Hombre, 50 años, trabaja en empresa de mudanzas desde hace 15 años. MC: dolor lumbar. EA: Consulta en su policlínica con médico de referencia por dolor lumbar de 48 hrs de evolución, lateralizado a der, que aparece posterior a realizar un movimiento brusco de rotación de tronco mientras cargaba heladera para evitar que cayese. Refiere tener dolor de intensidad 4-5/10 que le impide realizar sus tareas laborales por lo que está en reposo en su casa desde el evento. Esto lo alivia. Además, relata dolor que le corre por detrás del muslo hasta el tercio medio. Niega parestesias. AP: HTA en tratamiento con dieta hiposódica y losartán 50 mg/d con buena respuesta. Niega problemas de salud relacionados con el aparato locomotor. Examen: Normolíneo. Buen estado general. QA y musc: impresiona una ligera escoliosis lumbar dextro-cóncava. Duele la palpación de la musculatura paravertebral a der. Neurológico: Lasegue homolateral negativo. Reflejos rotuliano y aquiliano presentes simétricos. </br> En relación a las recomendaciones que le daría a este paciente con respecto al tratamiento, es correcto afirmar que:",
    "options": [
      "a. El objetivo de esta etapa es proveer confort inicial mientras se intenta que se mantenga lo más activo posible en tanto que se espera su recuperación espontánea.",
      "b. La utilización de analgésicos comunes y AINES han demostrado una alta eficacia en acortar los tiempos de baja laboral.",
      "c. El reposo en cama, comparado con cualquier otra alternativa de tratamiento, es efectivo para disminuir el dolor y acelerar la recuperación y el retorno a las actividades ordinarias.",
      "d. El beneficio de realizar un programa de ejercicios y de reacondicionamiento físico después de las seis semanas del comienzo del cuadro tiene una evidencia sólida."
    ],
    "answer": [
      "a. El objetivo de esta etapa es proveer confort inicial mientras se intenta que se mantenga lo más activo posible en tanto que se espera su recuperación espontánea."
    ],
    "comment": "En la lumbalgia aguda inespecífica el pilar del manejo es el alivio sintomático inicial (confort) junto con la indicación de evitar el reposo en cama y mantenerse tan activo como el dolor lo permita, dado que el cuadro tiende a la resolución espontánea. El reposo prolongado empeora el pronóstico y retrasa la recuperación."
  },
  {
    "numb": 14,
    "id": 166,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Neumonía aguda comunitaria e IRA baja",
    "question": "VIÑETA 4 </br> Llega a la consulta espontánea en policlínica un señor de 68 años por tos. Refiere inicio desde hace 3 días acompañada de escasa rinorrea mucosa y astenia. Desde el comienzo era productiva, mucosa. Ayer fiebre que se controla con termómetro de 38,5° axilar. En la mañana de hoy agrega disnea con la tos. Apetito conservado, descansa bien. Vive en el barrio solo desde hace 30 años, buena relación con vecinos con quienes juega a las bochas todos los fines de semana. Nunca consultó en este servicio ni en ningún otro, niega antecedentes patológicos, no toma medicación, nunca fumó. Jubilado de chofer de ómnibus. Al examen: TAX 38.5°, lúcido, buen estado general, normocoloreado. PA 130/70 PP: 16 rpm, MAV presente bilateralmente en base derecha, cara posterior estertores crepitantes y subcrepitantes. Sin otros elementos a destacar en el examen físico. </br> En relación al diagnóstico clínico actual, cuál considera es el correcto?",
    "options": [
      "a. Traqueobronquitis purulenta",
      "b. Gripe",
      "c. Neumonía aguda comunitaria",
      "d. Tuberculosis pulmonar"
    ],
    "answer": [
      "c. Neumonía aguda comunitaria"
    ],
    "comment": "El cuadro agudo (3 días) de tos productiva, fiebre de 38,5 °C, disnea y hallazgo focal en la auscultación pulmonar (estertores crepitantes en base derecha) configura clínicamente una neumonía aguda comunitaria (NAC). La presencia de focos crepitantes diferencia la NAC de la gripe o la traqueobronquitis, y la evolución aguda descarta como primera hipótesis una tuberculosis."
  },
  {
    "numb": 15,
    "id": 167,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Neumonía aguda comunitaria e IRA baja",
    "question": "VIÑETA 4 </br> Llega a la consulta espontánea en policlínica un señor de 68 años por tos. Refiere inicio desde hace 3 días acompañada de escasa rinorrea mucosa y astenia. Desde el comienzo era productiva, mucosa. Ayer fiebre que se controla con termómetro de 38,5° axilar. En la mañana de hoy agrega disnea con la tos. Apetito conservado, descansa bien. Vive en el barrio solo desde hace 30 años, buena relación con vecinos con quienes juega a las bochas todos los fines de semana. Nunca consultó en este servicio ni en ningún otro, niega antecedentes patológicos, no toma medicación, nunca fumó. Jubilado de chofer de ómnibus. Al examen: TAX 38.5°, lúcido, buen estado general, normocoloreado. PA 130/70 PP: 16 rpm, MAV presente bilateralmente en base derecha, cara posterior estertores crepitantes y subcrepitantes. Sin otros elementos a destacar en el examen físico. </br> El tratamiento de elección para esta entidad sería:",
    "options": [
      "a. Amoxicilina 500mg cada 8hrs v/o por 5 días",
      "b. Amoxicilina/clavulánico 875 mg/125 mg v/o cada 12 hs por 5 días",
      "c. Amoxicilina/clavulánico 875 mg/125 mg + claritromicina 500 mg v/o cada 12 horas por 5 días",
      "d. Azitromicina 500 mg/d v/o por 7 días"
    ],
    "answer": [
      "b. Amoxicilina/clavulánico 875 mg/125 mg v/o cada 12 hs por 5 días"
    ],
    "comment": "Se trata de un paciente de 68 años sin criterios de gravedad (CURB-65 = 1 por la edad: lúcido, PA 130/70, FR 16 rpm), candidato a manejo ambulatorio. Según las pautas nacionales para adultos mayores de 65 años en el primer nivel de atención, se indica amoxicilina/ácido clavulánico 875/125 mg vía oral cada 12 horas durante 5 días. No se usa azitromicina en monoterapia por resistencia neumocócica ni dosis bajas de amoxicilina."
  },
  {
    "numb": 16,
    "id": 168,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA 4 </br> Llega a la consulta espontánea en policlínica un señor de 68 años por tos. Refiere inicio desde hace 3 días acompañada de escasa rinorrea mucosa y astenia. Desde el comienzo era productiva, mucosa. Ayer fiebre que se controla con termómetro de 38,5° axilar. En la mañana de hoy agrega disnea con la tos. Apetito conservado, descansa bien. Vive en el barrio solo desde hace 30 años, buena relación con vecinos con quienes juega a las bochas todos los fines de semana. Nunca consultó en este servicio ni en ningún otro, niega antecedentes patológicos, no toma medicación, nunca fumó. Jubilado de chofer de ómnibus. Al examen: TAX 38.5°, lúcido, buen estado general, normocoloreado. PA 130/70 PP: 16 rpm, MAV presente bilateralmente en base derecha, cara posterior estertores crepitantes y subcrepitantes. Sin otros elementos a destacar en el examen físico. </br> Transcurrido el cuadro respiratorio, que tuvo buena evolución, concurre a control. </br> ¿Qué acción de prevención de enfermedades realizaría en este paciente?",
    "options": [
      "a. Solicita Antígeno prostático como cribado de Cáncer de próstata.",
      "b. Indica control de cifras de Presión Arterial 1 ó 2 veces por semana hasta el próximo control.",
      "c. Solicita Rx Tx como control evolutivo de su cuadro respiratorio.",
      "d. Solicita glicemia en ayuno como cribado de Diabetes Mellitus."
    ],
    "answer": [
      "d. Solicita glicemia en ayuno como cribado de Diabetes Mellitus."
    ],
    "comment": "Al tratarse de un hombre de 68 años que nunca se ha realizado controles médicos, está indicado realizar tamizaje de diabetes mellitus mediante glucemia en ayunas. El PSA no se solicita de rutina sin decisión compartida; el paciente es normotenso en consultorio; y la radiografía de tórax de control no es necesaria en pacientes no fumadores con buena evolución clínica."
  },
  {
    "numb": 17,
    "id": 169,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA 4 </br> Llega a la consulta espontánea en policlínica un señor de 68 años por tos. Refiere inicio desde hace 3 días acompañada de escasa rinorrea mucosa y astenia. Desde el comienzo era productiva, mucosa. Ayer fiebre que se controla con termómetro de 38,5° axilar. En la mañana de hoy agrega disnea con la tos. Apetito conservado, descansa bien. Vive en el barrio solo desde hace 30 años, buena relación con vecinos con quienes juega a las bochas todos los fines de semana. Nunca consultó en este servicio ni en ningún otro, niega antecedentes patológicos, no toma medicación, nunca fumó. Jubilado de chofer de ómnibus. Al examen: TAX 38.5°, lúcido, buen estado general, normocoloreado. PA 130/70 PP: 16 rpm, MAV presente bilateralmente en base derecha, cara posterior estertores crepitantes y subcrepitantes. Sin otros elementos a destacar en el examen físico. </br> Transcurrido el cuadro respiratorio, que tuvo buena evolución, concurre a control. </br> ¿Qué herramienta utiliza para la valoración afectiva (ánimo) en este paciente?",
    "options": [
      "a. Escala de Yessavage",
      "b. Test de Pfeiffer",
      "c. Test Minimental",
      "d. Escala de Lawton y Brody"
    ],
    "answer": [
      "a. Escala de Yessavage"
    ],
    "comment": "La escala de Yesavage (Escala de Depresión Geriátrica) es el instrumento validado en la valoración geriátrica integral para evaluar la esfera afectiva/ánimo en personas mayores. Los test de Pfeiffer y Minimental evalúan la esfera cognitiva, y la escala de Lawton y Brody evalúa las actividades instrumentales de la vida diaria (funcionalidad)."
  },
  {
    "numb": 18,
    "id": 170,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA 4 </br> Llega a la consulta espontánea en policlínica un señor de 68 años por tos. Refiere inicio desde hace 3 días acompañada de escasa rinorrea mucosa y astenia. Desde el comienzo era productiva, mucosa. Ayer fiebre que se controla con termómetro de 38,5° axilar. En la mañana de hoy agrega disnea con la tos. Apetito conservado, descansa bien. Vive en el barrio solo desde hace 30 años, buena relación con vecinos con quienes juega a las bochas todos los fines de semana. Nunca consultó en este servicio ni en ningún otro, niega antecedentes patológicos, no toma medicación, nunca fumó. Jubilado de chofer de ómnibus. Al examen: TAX 38.5°, lúcido, buen estado general, normocoloreado. PA 130/70 PP: 16 rpm, MAV presente bilateralmente en base derecha, cara posterior estertores crepitantes y subcrepitantes. Sin otros elementos a destacar en el examen físico. </br> Transcurrido el cuadro respiratorio, que tuvo buena evolución, concurre a control. </br> En relación al control integral del adulto mayor:",
    "options": [
      "a. Es la atención centrada en las necesidades multidimensionales del cuidador y el entorno.",
      "b. Para su correcta realización requiere de un equipo multidisciplinario.",
      "c. Es obligatorio a nivel Nacional a partir de los 60 años (Decreto 159/006).",
      "d. Promueve el envejecimiento participativo."
    ],
    "answer": [
      "d. Promueve el envejecimiento participativo."
    ],
    "comment": "La atención integral de la persona mayor busca fomentar un envejecimiento activo, saludable y participativo, centrado en la propia persona mayor (no únicamente en el cuidador) y en su autonomía. Puede realizarse perfectamente en el primer nivel de atención por el médico de referencia sin exigir un equipo multidisciplinario en todos los casos, y el control no es obligatorio por dicho decreto."
  },
  {
    "numb": 19,
    "id": 171,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Distiroidismos (hipo e hipertiroidismo)",
    "question": "VIÑETA 5 </br> V.G sexo femenino, 50 años, viuda, vive sola. 3 hijos. MC: Control con paraclínica. EA: Concurre a control con Paraclínica que le indicó médica de familia por síntomas que presenta desde hace aproximadamente 3 meses de evolución luego que le robaran la casa, caracterizado por presentar irritabilidad, palpitaciones, astenia e intolerancia al calor. Refiere dificultad para realizar las tareas habituales y adelgazamiento en este último tiempo. También manifiesta preocupación porque hace 3 meses no tiene su menstruación. Refiere episodios de deposiciones líquidas, a veces semilíquidas, sin sangre ni pus, casi todos los días hace 1 mes y medio, sin fiebre, a veces acompañado de dolor abdominal tipo cólico que calma con deposiciones. AP: vitíligo y tabaquista en fase de precontemplación. Se le realizó paraclínica de control en donde tenía un TSH < 0.5 uU/ml. Al examen físico se destaca: Peso: 50kg Altura: 1,61m. IMC: 19,28 PA: 130/70mmHg. Piel y mucosas: Normocoloreada. Piel Cálida y húmeda. Ojos: retracción palpebral. Cuello: se palpa tiroides, o visible en la inspección. CV: 95 lpm, ruidos normofonéticos, Resto s/p. </br> Con respecto al diagnóstico clínico presuntivo del motivo de consulta en esta paciente:",
    "options": [
      "a. Posiblemente se debe a síntomas vinculados al climaterio.",
      "b. Se trata de crisis de pánico recurrentes",
      "c. Se debe plantear el diagnóstico de hipotiroidismo.",
      "d. Debe plantearse el diagnóstico de hipertiroidismo como causa de los síntomas"
    ],
    "answer": [
      "d. Debe plantearse el diagnóstico de hipertiroidismo como causa de los síntomas"
    ],
    "comment": "La paciente presenta manifestaciones clásicas de tirotoxicosis (irritabilidad, palpitaciones, intolerancia al calor, adelgazamiento, diarrea, amenorrea, piel cálida y húmeda, retracción palpebral, bocio y taquicardia relativa), antecedente de enfermedad autoinmune (vitíligo) y una TSH suprimida (< 0,5 uU/ml), lo que orienta claramente al diagnóstico de hipertiroidismo."
  },
  {
    "numb": 20,
    "id": 172,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Distiroidismos (hipo e hipertiroidismo)",
    "question": "VIÑETA 5 </br> V.G sexo femenino, 50 años, viuda, vive sola. 3 hijos. MC: Control con paraclínica. EA: Concurre a control con Paraclínica que le indicó médica de familia por síntomas que presenta desde hace aproximadamente 3 meses de evolución luego que le robaran la casa, caracterizado por presentar irritabilidad, palpitaciones, astenia e intolerancia al calor. Refiere dificultad para realizar las tareas habituales y adelgazamiento en este último tiempo. También manifiesta preocupación porque hace 3 meses no tiene su menstruación. Refiere episodios de deposiciones líquidas, a veces semilíquidas, sin sangre ni pus, casi todos los días hace 1 mes y medio, sin fiebre, a veces acompañado de dolor abdominal tipo cólico que calma con deposiciones. AP: vitíligo y tabaquista en fase de precontemplación. Se le realizó paraclínica de control en donde tenía un TSH < 0.5 uU/ml. Al examen físico se destaca: Peso: 50kg Altura: 1,61m. IMC: 19,28 PA: 130/70mmHg. Piel y mucosas: Normocoloreada. Piel Cálida y húmeda. Ojos: retracción palpebral. Cuello: se palpa tiroides, o visible en la inspección. CV: 95 lpm, ruidos normofonéticos, Resto s/p. </br> Con respecto a los síntomas y signos clínicos en esta paciente:",
    "options": [
      "a. La labilidad emocional no se utiliza para la agrupación sindromática ni en el diagnóstico clínico.",
      "b. La mayoría de los signos y síntomas conforman un síndrome ansioso, desencadenado por el robo.",
      "c. La retracción palpebral, Frecuencia cardiaca > 90 lpm, temblor fino, piel húmeda y cálida nos orienta al hipertiroidismo",
      "d. Los síntomas digestivos y la retracción palpebral son característicos de la enfermedad celíaca, probable en esta paciente"
    ],
    "answer": [
      "c. La retracción palpebral, Frecuencia cardiaca > 90 lpm, temblor fino, piel húmeda y cálida nos orienta al hipertiroidismo"
    ],
    "comment": "Signos adrenérgicos e hipermetabólicos como la retracción palpebral (hipertonía simpática del elevador del párpado o enfermedad de Graves), la frecuencia cardíaca > 90 lpm, el temblor fino y la piel húmeda y cálida son hallazgos semiológicos muy orientadores hacia el hipertiroidismo, permitiendo diferenciarlo de un cuadro puramente ansioso o digestivo."
  },
  {
    "numb": 21,
    "id": 173,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Distiroidismos (hipo e hipertiroidismo)",
    "question": "VIÑETA 5 </br> V.G sexo femenino, 50 años, viuda, vive sola. 3 hijos. MC: Control con paraclínica. EA: Concurre a control con Paraclínica que le indicó médica de familia por síntomas que presenta desde hace aproximadamente 3 meses de evolución luego que le robaran la casa, caracterizado por presentar irritabilidad, palpitaciones, astenia e intolerancia al calor. Refiere dificultad para realizar las tareas habituales y adelgazamiento en este último tiempo. También manifiesta preocupación porque hace 3 meses no tiene su menstruación. Refiere episodios de deposiciones líquidas, a veces semilíquidas, sin sangre ni pus, casi todos los días hace 1 mes y medio, sin fiebre, a veces acompañado de dolor abdominal tipo cólico que calma con deposiciones. AP: vitíligo y tabaquista en fase de precontemplación. Se le realizó paraclínica de control en donde tenía un TSH < 0.5 uU/ml. Al examen físico se destaca: Peso: 50kg Altura: 1,61m. IMC: 19,28 PA: 130/70mmHg. Piel y mucosas: Normocoloreada. Piel Cálida y húmeda. Ojos: retracción palpebral. Cuello: se palpa tiroides, o visible en la inspección. CV: 95 lpm, ruidos normofonéticos, Resto s/p. </br> En cuanto a la evaluación con paraclínica, para la confirmación diagnóstica se solicitará:",
    "options": [
      "a. Perfil endocrinológico completo y valoración de la función renal",
      "b. TSH y T4",
      "c. No es necesario la solicitud de paraclínica en este caso, ya que el diagnóstico es clínico",
      "d. La tomografía de cuello dada la precisión anatómica en el diagnóstico"
    ],
    "answer": [
      "b. TSH y T4"
    ],
    "comment": "La confirmación bioquímica del hipertiroidismo requiere determinar TSH (suprimida) junto con T4 libre (elevada en el hipertiroidismo clínico o normal en el subclínico, donde también puede solicitarse T3). La tomografía de cuello no es un estudio diagnóstico inicial de función tiroidea."
  },
  {
    "numb": 22,
    "id": 174,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Distiroidismos (hipo e hipertiroidismo)",
    "question": "VIÑETA 5 </br> V.G sexo femenino, 50 años, viuda, vive sola. 3 hijos. MC: Control con paraclínica. EA: Concurre a control con Paraclínica que le indicó médica de familia por síntomas que presenta desde hace aproximadamente 3 meses de evolución luego que le robaran la casa, caracterizado por presentar irritabilidad, palpitaciones, astenia e intolerancia al calor. Refiere dificultad para realizar las tareas habituales y adelgazamiento en este último tiempo. También manifiesta preocupación porque hace 3 meses no tiene su menstruación. Refiere episodios de deposiciones líquidas, a veces semilíquidas, sin sangre ni pus, casi todos los días hace 1 mes y medio, sin fiebre, a veces acompañado de dolor abdominal tipo cólico que calma con deposiciones. AP: vitíligo y tabaquista en fase de precontemplación. Se le realizó paraclínica de control en donde tenía un TSH < 0.5 uU/ml. Al examen físico se destaca: Peso: 50kg Altura: 1,61m. IMC: 19,28 PA: 130/70mmHg. Piel y mucosas: Normocoloreada. Piel Cálida y húmeda. Ojos: retracción palpebral. Cuello: se palpa tiroides, o visible en la inspección. CV: 95 lpm, ruidos normofonéticos, Resto s/p. </br> Con respecto al tratamiento en esta paciente:",
    "options": [
      "a. La indicación de 5mg/día de metimazol repartido en 2 a 3 veces al día es una de las opciones terapéuticas de inicio",
      "b. Los betabloqueantes son de primera elección",
      "c. Comenzar empíricamente con levotiroxina 25mg estaría indicado",
      "d. El tratamiento farmacológico es altamente efectivo aunque presenta una alta tasa de recaída."
    ],
    "answer": [
      "d. El tratamiento farmacológico es altamente efectivo aunque presenta una alta tasa de recaída."
    ],
    "comment": "Las tionamidas (como el metimazol) logran el control eutiroideo en la mayoría de los pacientes con enfermedad de Graves, pero tras su suspensión (habitualmente a los 12-18 meses) presentan una tasa elevada de recaída (40-50%). El metimazol se inicia en dosis mayores (10-30 mg/día en toma única), los betabloqueantes son solo sintomáticos y la levotiroxina es para el hipotiroidismo."
  },
  {
    "numb": 23,
    "id": 175,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "VIÑETA 6 </br> Juan, 35 años, Empleado administrativo. Casado, vive con su esposa y sus suegros, en la casa de éstos últimos. Motivo de Consulta: nerviosismo. Juan refiere que desde hace al menos seis meses ha estado experimentando una sensación constante de preocupación y nerviosismo, sin una causa aparente. Estos síntomas se han intensificado en las últimas semanas y le están dificultando llevar a cabo sus actividades diarias en el trabajo ya que no logra concentrarse. Refiere preocupación excesiva e incontrolable sobre múltiples aspectos de su vida (trabajo, salud, familia). Nota fatiga constante, a pesar de dormir suficientes horas y tensión muscular, especialmente en los hombros y el cuello. AEA: niega episodios similares previos. AP: No tabaquismo. Niega consumo de alcohol u otras drogas. No recibe medicamentos. Examen Físico: PA 120/80 mmHg. Buen estado general. Bien hidratado y perfundido. Cuello: eje bien centrado. No se ve ni se palpa glándula tiroides. Contractura de musculatura cervical y de hombros. CV: RR 80 lpm. Sin soplos. PP MAV presente bilateral. Resto del examen físico sin alteraciones. </br> Según el DSM-5, ¿cuánto tiempo deben estar presentes los síntomas de ansiedad y preocupación excesiva para considerar un diagnóstico de Trastorno de Ansiedad Generalizada?",
    "options": [
      "a. Al menos 1 mes",
      "b. Al menos 3 meses",
      "c. Al menos 6 meses",
      "d. Al menos 12 meses"
    ],
    "answer": [
      "c. Al menos 6 meses"
    ],
    "comment": "De acuerdo con los criterios diagnósticos del DSM-5, el Trastorno de Ansiedad Generalizada (TAG) requiere ansiedad y preocupación excesivas (anticipación aprensiva) sobre diversos sucesos o actividades, presentes la mayoría de los días durante un mínimo de 6 meses, asociadas a síntomas como inquietud, fatiga, dificultad para concentrarse, irritabilidad, tensión muscular o alteraciones del sueño."
  },
  {
    "numb": 24,
    "id": 176,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "VIÑETA 6 </br> Juan, 35 años, Empleado administrativo. Casado, vive con su esposa y sus suegros, en la casa de éstos últimos. Motivo de Consulta: nerviosismo. Juan refiere que desde hace al menos seis meses ha estado experimentando una sensación constante de preocupación y nerviosismo, sin una causa aparente. Estos síntomas se han intensificado en las últimas semanas y le están dificultando llevar a cabo sus actividades diarias en el trabajo ya que no logra concentrarse. Refiere preocupación excesiva e incontrolable sobre múltiples aspectos de su vida (trabajo, salud, familia). Nota fatiga constante, a pesar de dormir suficientes horas y tensión muscular, especialmente en los hombros y el cuello. AEA: niega episodios similares previos. AP: No tabaquismo. Niega consumo de alcohol u otras drogas. No recibe medicamentos. Examen Físico: PA 120/80 mmHg. Buen estado general. Bien hidratado y perfundido. Cuello: eje bien centrado. No se ve ni se palpa glándula tiroides. Contractura de musculatura cervical y de hombros. CV: RR 80 lpm. Sin soplos. PP MAV presente bilateral. Resto del examen físico sin alteraciones. </br> En cuanto al tratamiento de este usuario. ¿Qué conducta tomaría?",
    "options": [
      "a. Iniciará con recomendaciones no farmacológicas como actividad física regular y técnicas de relajación, postergando el inicio del tratamiento farmacológico.",
      "b. Indicaría medidas no farmacológicas y benzodiacepinas, como el alprazolam a dosis de 0,5mg frente a situaciones que desencadenan los síntomas de ansiedad",
      "c. Iniciaría un ISRS a dosis bajas para evitar efectos secundarios y consideraría una benzodiacepina de acción corta para aliviar síntomas y mejorar el descanso nocturno durante no más de 4 semanas.",
      "d. Por la intensidad de los síntomas actuales inicia ISRS a dosis máximas."
    ],
    "answer": [
      "c. Iniciaría un ISRS a dosis bajas para evitar efectos secundarios y consideraría una benzodiacepina de acción corta para aliviar síntomas y mejorar el descanso nocturno durante no más de 4 semanas."
    ],
    "comment": "Ante un TAG con repercusión funcional significativa (dificultad para trabajar y concentrarse), el tratamiento farmacológico de primera línea es un ISRS iniciado a dosis bajas (para minimizar efectos adversos iniciales e hiperactivación ansiosa) con titulación progresiva. Mientras el ISRS alcanza su efecto terapéutico (2-4 semanas), puede asociarse una benzodiacepina por un plazo breve (no mayor a 4 semanas) para evitar dependencia."
  },
  {
    "numb": 25,
    "id": 177,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "VIÑETA 6 </br> Juan, 35 años, Empleado administrativo. Casado, vive con su esposa y sus suegros, en la casa de éstos últimos. Motivo de Consulta: nerviosismo. Juan refiere que desde hace al menos seis meses ha estado experimentando una sensación constante de preocupación y nerviosismo, sin una causa aparente. Estos síntomas se han intensificado en las últimas semanas y le están dificultando llevar a cabo sus actividades diarias en el trabajo ya que no logra concentrarse. Refiere preocupación excesiva e incontrolable sobre múltiples aspectos de su vida (trabajo, salud, familia). Nota fatiga constante, a pesar de dormir suficientes horas y tensión muscular, especialmente en los hombros y el cuello. AEA: niega episodios similares previos. AP: No tabaquismo. Niega consumo de alcohol u otras drogas. No recibe medicamentos. Examen Físico: PA 120/80 mmHg. Buen estado general. Bien hidratado y perfundido. Cuello: eje bien centrado. No se ve ni se palpa glándula tiroides. Contractura de musculatura cervical y de hombros. CV: RR 80 lpm. Sin soplos. PP MAV presente bilateral. Resto del examen físico sin alteraciones. </br> ¿Cuándo volverá a citar a este paciente?",
    "options": [
      "a. En 2 semanas",
      "b. En 6 semanas",
      "c. En 8 semanas",
      "d. Luego de 2 semanas si no responde al tratamiento"
    ],
    "answer": [
      "a. En 2 semanas"
    ],
    "comment": "Al iniciar tratamiento con psicofármacos (ISRS y eventualmente benzodiacepinas), se recomienda realizar un control precoz a las 2 semanas para evaluar tolerancia, efectos adversos, adherencia terapéutica, respuesta inicial y reevaluar la necesidad de ajuste de dosis."
  },
  {
    "numb": 27,
    "id": 178,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "VIÑETA 6 </br> Juan, 35 años, Empleado administrativo. Casado, vive con su esposa y sus suegros, en la casa de éstos últimos. Motivo de Consulta: nerviosismo. Juan refiere que desde hace al menos seis meses ha estado experimentando una sensación constante de preocupación y nerviosismo, sin una causa aparente. Estos síntomas se han intensificado en las últimas semanas y le están dificultando llevar a cabo sus actividades diarias en el trabajo ya que no logra concentrarse. Refiere preocupación excesiva e incontrolable sobre múltiples aspectos de su vida (trabajo, salud, familia). Nota fatiga constante, a pesar de dormir suficientes horas y tensión muscular, especialmente en los hombros y el cuello. AEA: niega episodios similares previos. AP: No tabaquismo. Niega consumo de alcohol u otras drogas. No recibe medicamentos. Examen Físico: PA 120/80 mmHg. Buen estado general. Bien hidratado y perfundido. Cuello: eje bien centrado. No se ve ni se palpa glándula tiroides. Contractura de musculatura cervical y de hombros. CV: RR 80 lpm. Sin soplos. PP MAV presente bilateral. Resto del examen físico sin alteraciones. </br> Con respecto al tratamiento no farmacológico en este paciente qué recomendaciones serían beneficiosas",
    "options": [
      "a. Recomendar meditación y mindfulness ya que han demostrado ser beneficiosas",
      "b. Trabajar horas extras e intentar ponerse al día con el trabajo para disminuir la ansiedad",
      "c. Ignorar las preocupaciones y evitarlas con actividades que lo distraigan",
      "d. Actividad física extenuante al finalizar el día para mejorar el descanso en la noche."
    ],
    "answer": [
      "a. Recomendar meditación y mindfulness ya que han demostrado ser beneficiosas"
    ],
    "comment": "Las intervenciones basadas en mindfulness, meditación y técnicas de relajación cuentan con evidencia sólida para reducir la ansiedad, la rumiación y la tensión muscular en el TAG. Trabajar horas extras aumenta el estrés, la evitación cognitiva perpetúa el ciclo ansioso y el ejercicio extenuante nocturno puede dificultar el sueño."
  },
  {
    "numb": 28,
    "id": 179,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "VIÑETA 6 </br> Juan, 35 años, Empleado administrativo. Casado, vive con su esposa y sus suegros, en la casa de éstos últimos. Motivo de Consulta: nerviosismo. Juan refiere que desde hace al menos seis meses ha estado experimentando una sensación constante de preocupación y nerviosismo, sin una causa aparente. Estos síntomas se han intensificado en las últimas semanas y le están dificultando llevar a cabo sus actividades diarias en el trabajo ya que no logra concentrarse. Refiere preocupación excesiva e incontrolable sobre múltiples aspectos de su vida (trabajo, salud, familia). Nota fatiga constante, a pesar de dormir suficientes horas y tensión muscular, especialmente en los hombros y el cuello. AEA: niega episodios similares previos. AP: No tabaquismo. Niega consumo de alcohol u otras drogas. No recibe medicamentos. Examen Físico: PA 120/80 mmHg. Buen estado general. Bien hidratado y perfundido. Cuello: eje bien centrado. No se ve ni se palpa glándula tiroides. Contractura de musculatura cervical y de hombros. CV: RR 80 lpm. Sin soplos. PP MAV presente bilateral. Resto del examen físico sin alteraciones. </br> Con respecto a este mismo paciente, según la clasificación de Salvador y Pradere, ¿qué tipo de hogar describe mejor la situación de Juan de 35 años, quien está casado y que vive con su esposa y sus suegros?",
    "options": [
      "a. Hogar Biparental",
      "b. Hogar Extendido biparental",
      "c. Hogar monoparental",
      "d. Hogar Compuesto biparental"
    ],
    "answer": [
      "b. Hogar Extendido biparental"
    ],
    "comment": "Según la clasificación estructural de hogares de Salvador y Pradere, un hogar biparental que incluye además a otros parientes consanguíneos o políticos (en este caso, los suegros/padres de la esposa) corresponde a un hogar extendido biparental. Sería compuesto si incluyera personas sin vínculo de parentesco."
  },
  {
    "numb": 29,
    "id": 180,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "VIÑETA 6 </br> Juan, 35 años, Empleado administrativo. Casado, vive con su esposa y sus suegros, en la casa de éstos últimos. Motivo de Consulta: nerviosismo. Juan refiere que desde hace al menos seis meses ha estado experimentando una sensación constante de preocupación y nerviosismo, sin una causa aparente. Estos síntomas se han intensificado en las últimas semanas y le están dificultando llevar a cabo sus actividades diarias en el trabajo ya que no logra concentrarse. Refiere preocupación excesiva e incontrolable sobre múltiples aspectos de su vida (trabajo, salud, familia). Nota fatiga constante, a pesar de dormir suficientes horas y tensión muscular, especialmente en los hombros y el cuello. AEA: niega episodios similares previos. AP: No tabaquismo. Niega consumo de alcohol u otras drogas. No recibe medicamentos. Examen Físico: PA 120/80 mmHg. Buen estado general. Bien hidratado y perfundido. Cuello: eje bien centrado. No se ve ni se palpa glándula tiroides. Contractura de musculatura cervical y de hombros. CV: RR 80 lpm. Sin soplos. PP MAV presente bilateral. Resto del examen físico sin alteraciones. </br> Durante la consulta, el paciente expresa que su relación con su esposa se ha deteriorado debido al estrés por cuidar a sus suegros. ¿Cuál sería la mejor estrategia de intervención?",
    "options": [
      "a. Referir al paciente a terapia matrimonial",
      "b. Recomendar una terapia individual para el paciente",
      "c. Puede tratarse de una crisis normativa e intenta profundizar en la situación",
      "d. Sugiere la posibilidad de que la pareja se vaya a vivir a otro lugar"
    ],
    "answer": [
      "c. Puede tratarse de una crisis normativa e intenta profundizar en la situación"
    ],
    "comment": "El cuidado de padres ancianos es un evento esperable dentro del ciclo vital familiar (crisis normativa o evolutiva) que exige reacomodación de roles y límites. El abordaje inicial en el primer nivel consiste en explorar y profundizar en la situación familiar, validar la sobrecarga y buscar estrategias de apoyo antes de derivar o dar directivas como mudarse."
  },
  {
    "numb": 30,
    "id": 181,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "Sobre la influencia de las familias en el proceso de salud-enfermedad, cuál de las siguientes afirmaciones es correcta?",
    "options": [
      "a. Las familias no tienen ningún impacto en la salud de sus miembros",
      "b. Las dinámicas familiares pueden influir tanto positiva como negativamente en la salud de sus integrantes",
      "c. Sólo las relaciones conflictivas afectan la salud de los individuos",
      "d. Los hábitos familiares no tienen relación con la salud individual"
    ],
    "answer": [
      "b. Las dinámicas familiares pueden influir tanto positiva como negativamente en la salud de sus integrantes"
    ],
    "comment": "La familia actúa como determinante social y entorno próximo que influye bidireccionalmente en el proceso salud-enfermedad: puede ser un recurso protector (apoyo emocional, cuidados, hábitos saludables, adherencia) o un factor de riesgo/estrés cuando predominan dinámicas disfuncionales o hábitos nocivos."
  },
  {
    "numb": 31,
    "id": 182,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Migración y salud mental",
    "question": "A partir de los procesos migratorios de las familias y los efectos que estos pueden tener en la salud de sus integrantes, ¿Quiénes tendrían más riesgo de padecer trastornos mentales?",
    "options": [
      "a. Los adultos, padres inmigrantes, que están en nuevo territorio.",
      "b. Los hijos de inmigrantes, nacidos en un nuevo territorio.",
      "c. Los padres de adultos inmigrantes, que quedan en el lugar de origen.",
      "d. Los adultos mayores inmigrantes, que dejan a sus amigos."
    ],
    "answer": [
      "b. Los hijos de inmigrantes, nacidos en un nuevo territorio."
    ],
    "comment": "Correcta: b. De acuerdo con la bibliografía del curso sobre migración y salud mental familiar, los hijos de inmigrantes nacidos en el país receptor (segunda generación) presentan mayor vulnerabilidad psicopatológica debido a las tensiones identitarias, los conflictos de lealtad cultural entre las normas familiares de origen y la sociedad receptora, y las experiencias de discriminación o desarraigo simbólico (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 32,
    "id": 183,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Adulto mayor (maltrato y suicidio)",
    "question": "¿Cuál de las siguientes opciones indican los factores socioculturales que pueden afectar el riesgo de maltrato de las personas mayores?",
    "options": [
      "a. Problemas físicos que generen situación de discapacidad y dependencia.",
      "b. Representación de las personas mayores como frágiles y dependientes.",
      "c. Personas adultas mayores dependientes, que rechacen la ayuda de cualquier cuidador/ra.",
      "d. Dificultades interpersonales de larga data que se ven agravadas por la edad avanzada."
    ],
    "answer": [
      "b. Representación de las personas mayores como frágiles y dependientes."
    ],
    "comment": "Correcta: b. Dentro del modelo ecológico del maltrato hacia las personas mayores, los factores socioculturales remiten a representaciones sociales y estereotipos negativos (viejismo/edadismo) que conciben a las personas mayores como sujetos frágiles, pasivos o dependientes, legitimando la pérdida de autonomía y el maltrato. Las opciones a y c corresponden a factores individuales de la víctima y d a factores relacionales (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 33,
    "id": 184,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Depresión (adolescencia y adulto mayor)",
    "question": "La depresión es la enfermedad psiquiátrica más frecuente en personas mayores de 60 años. ¿Cuál de los siguientes Constituye un factor protector en la prevención primaria de la depresión en el adulto mayor?",
    "options": [
      "a. Sentimientos de autoestima elevada.",
      "b. Asistirá a controles regulares en salud.",
      "c. Tener una adecuada red de apoyo.",
      "d. Pertenecer a una familia nuclear."
    ],
    "answer": [
      "c. Tener una adecuada red de apoyo."
    ],
    "comment": "Contar con una red de apoyo social, familiar y comunitaria sólida es uno de los principales factores protectores frente a la depresión en la vejez, ya que amortigua el impacto de las pérdidas, la soledad no deseada y los cambios vitales propios de esta etapa."
  },
  {
    "numb": 34,
    "id": 185,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "Según la Encuesta Nacional sobre Consumo de Drogas en Población General Uruguaya, se estima que para todas las drogas el consumo, tanto en magnitud como en intensidad, es mayor en varones que en las mujeres, excepto para:",
    "options": [
      "a. Psicofármacos",
      "b. Marihuana",
      "c. Alcohol",
      "d. Tabaco"
    ],
    "answer": [
      "a. Psicofármacos"
    ],
    "comment": "En las Encuestas Nacionales sobre Consumo de Drogas en Población General de Uruguay (Junta Nacional de Drogas), el consumo de sustancias como alcohol, tabaco y marihuana es mayor en varones, siendo los psicofármacos (especialmente tranquilizantes/ansiolíticos y antidepresivos) la excepción con prevalencias significativamente mayores en mujeres."
  },
  {
    "numb": 35,
    "id": 186,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "Las Intervenciones Breves han mostrado ser efectivas para motivar a las personas que presentan consumos de riesgo a cambiar sus comportamientos en torno al mismo. ¿Cuáles son las ventajas de las intervenciones breves?",
    "options": [
      "a. Suefectividad respecto de los tratamientos especializados en salud mental.",
      "b. Es necesario contar con el acceso a clínicas especializadas para quienes consultan.",
      "c. Las realiza cualquier agente sanitario con sensibilidad y formación adecuada.",
      "d. Promueven encuentros preventivos y terapéuticos con usuarios de drogas."
    ],
    "answer": [
      "d. Promueven encuentros preventivos y terapéuticos con usuarios de drogas."
    ],
    "comment": "Correcta: d. Según los lineamientos de abordaje de consumos problemáticos en el primer nivel de atención, las intervenciones breves permiten promover encuentros preventivos y terapéuticos oportunos con personas que presentan consumos de riesgo o perjudiciales antes de que desarrollen dependencia grave. No requieren derivación obligatoria a clínicas especializadas ni sustituyen tratamientos de salud mental en casos severos (a, b y c incorrectas según la clave oficial).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 36,
    "id": 187,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Adherencia terapéutica",
    "question": "El concepto de adherencia terapéutica según la OMS ha sido actualizado en 2003, según pautas culturales y cambios en el sistema de salud. Los últimos aportes a la definición toman en cuenta los siguientes aspectos. Identifica el enunciado correcto.",
    "options": [
      "a. Incluyen el cumplimiento de la pauta farmacológica diseñada por el médico.",
      "b. El grado en el que el paciente se ajusta a las pautas del prescriptor.",
      "c. La forma en la que el paciente se adapta a las indicaciones.",
      "d. El acuerdo entre el paciente y su médico sobre las pautas a seguir."
    ],
    "answer": [
      "d. El acuerdo entre el paciente y su médico sobre las pautas a seguir."
    ],
    "comment": "Correcta: d. La OMS (2003) define la adherencia terapéutica como el grado en que la conducta de una persona (toma de medicación, dieta, cambios en el estilo de vida) se corresponde con las recomendaciones acordadas con un prestador de asistencia sanitaria. El cambio conceptual central radica en pasar de la obediencia o «cumplimiento» unilateral hacia una alianza y acuerdo mutuo entre paciente y profesional (a, b y c corresponden al modelo clásico de cumplimiento).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 37,
    "id": 188,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "Los principios de la entrevista motivacional son:",
    "options": [
      "a. Expresar empatía, interpelar la discrepancia, apostar al mantenimiento de los hábitos, respetar la autonomía.",
      "b. Expresar empatía, tener compasión, apoyar la autoeficacia, reducir la incertidumbre del cambio conductual.",
      "c. Expresar empatía, desarrollar las discrepancias, rodar con las resistencias, apoyar la autoeficacia.",
      "d. Expresar empatía, desarrollar herramientas para controlar la ambivalencia, cuidar la resistencia, apoyar el empoderamiento."
    ],
    "answer": [
      "c. Expresar empatía, desarrollar las discrepancias, rodar con las resistencias, apoyar la autoeficacia."
    ],
    "comment": "Correcta: c. Los cuatro principios fundamentales formulados por Miller y Rollnick para la entrevista motivacional son: 1) Expresar empatía, 2) Desarrollar las discrepancias (entre la conducta actual y los valores/metas del paciente), 3) Rodar con (acompañar) las resistencias sin confrontar directamente, y 4) Apoyar la autoeficacia (fomentar la confianza del paciente en su capacidad de cambio) (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 38,
    "id": 189,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Adherencia terapéutica",
    "question": "La formación de los estudiantes de medicina sobre adherencia terapéutica es importante porque:",
    "options": [
      "a. Los pacientes deben cumplir con las indicaciones médicas.",
      "b. Los tratamientos son cada vez menos efectivos.",
      "c. Porque hay que evitar las demandas médico-legales.",
      "d. Genera costos evitables para el sistema asistencial."
    ],
    "answer": [
      "d. Genera costos evitables para el sistema asistencial."
    ],
    "comment": "Correcta: d. La baja adherencia terapéutica es un problema de salud pública de gran magnitud que compromete la efectividad clínica de los tratamientos eficaces, empeora la morbilidad y mortalidad, y genera cuantiosos costos sanitarios evitables (reconsultas, hospitalizaciones innecesarias, estudios repetidos y desperdicio de medicación) para el sistema de salud (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 39,
    "id": 190,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "Juan tiene 58 años, fumador desde la adolescencia. “Empecé como una forma de sentirme grande, pero me di cuenta que al poco tiempo el cigarro me organizó la vida. Vivía en función del cigarro. Lo pude dejar a los 45 años, hasta hace dos meses que después que me despidieron del trabajo. No pude con la situación, no me lo esperaba. Tendría que dejar de fumar, ayuda con la ansiedad. ¡Esa es la verdad!”. Concurre a la consulta con el cirujano para evaluar posible cirugía de hernia \"que me viene complicando”. Ante la indicación de cesación de tabaquismo por la eventual cirugía, Juan refiere: “pah... lo dejaría obligado, lo he pensado… pero sé que justo en este momento no voy a poder”. </br> Sobre la viñeta - Identifica (según Prochaska y Di Clemente) la etapa de motivación para el cambio en la que Juan se encuentra en el momento de la consulta preoperatoria con el cirujano.",
    "options": [
      "a. Mantenimiento.",
      "b. Contemplación.",
      "c. Pre-contemplacion.",
      "d. Determinación."
    ],
    "answer": [
      "b. Contemplación."
    ],
    "comment": "Juan reconoce que fumar es un problema y ha pensado en dejarlo ('tendría que dejar de fumar', 'lo he pensado'), pero expresa claramente ambivalencia y percibe que aún no puede dar el paso en este momento ('pero sé que justo en este momento no voy a poder'). Esto caracteriza a la etapa de contemplación del modelo transteórico de Prochaska y Di Clemente."
  },
  {
    "numb": 40,
    "id": 191,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "Juan tiene 58 años, fumador desde la adolescencia. “Empecé como una forma de sentirme grande, pero me di cuenta que al poco tiempo el cigarro me organizó la vida. Vivía en función del cigarro. Lo pude dejar a los 45 años, hasta hace dos meses que después que me despidieron del trabajo. No pude con la situación, no me lo esperaba. Tendría que dejar de fumar, ayuda con la ansiedad. ¡Esa es la verdad!”. Concurre a la consulta con el cirujano para evaluar posible cirugía de hernia \"que me viene complicando”. Ante la indicación de cesación de tabaquismo por la eventual cirugía, Juan refiere: “pah... lo dejaría obligado, lo he pensado… pero sé que justo en este momento no voy a poder”. </br> Sobre la viñeta - ¿Qué intervenciones recomendarías según la etapa de motivación para el cambio identificada?",
    "options": [
      "a. Trabajar sobre la prevención de recaídas.",
      "b. Identificar los riesgos de mantener la conducta.",
      "c. Mostrar la ambivalencia de la conducta.",
      "d. Hacer foco en la cirugía y dejar de lado la cesación."
    ],
    "answer": [
      "c. Mostrar la ambivalencia de la conducta."
    ],
    "comment": "En la etapa de contemplación, la intervención central consiste en explorar y visibilizar la ambivalencia (sopesando los pros y los contras de mantener la conducta versus cambiarla) y reforzar la autoeficacia recordando logros previos (ya logró dejar de fumar a los 45 años). La prevención de recaídas corresponde al mantenimiento, y en precontemplación se trabaja más en sensibilizar sobre riesgos."
  },
  {
    "numb": 1,
    "id": 192,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Hematológico",
    "TEMA": "Anemias y anemia ferropénica",
    "question": "VIÑETA 1: Mujer 65 años. MC: mareos y diarrea. EA: comienza hace 2-3 meses con mareos, fosfenos, acufenos, palpitaciones. Agrega fatigabilidad que ha venido aumentando. Refiere que sus familiares la notan más pálida. TU: normal. TDB: actualmente cursando diarrea, sin elementos patológicos. Los episodios de diarrea alternan con episodios de constipación. AP: hemorroides. Al examen: PyM: palidez cutáneo mucosa, no ictericia, piel cálida sin lesiones. Faneras: uñas quebradizas, coiloniquias, cabello fino, poco abundante. BF: lengua fina, depapilada, resto sin particularidades. Cuello: bocio g2. CV: RR 90 cpm, soplo sistólico en punta, sin irradiaciones. PA 130/70. Abd: blando, depresible, indoloro, sin visceromegalias.\n\nCon respecto al diagnóstico sindromático y al síndrome anémico en esta usuaria:",
    "options": [
      "a. el sd anémico está compuesto por palidez de piel y mucosas y manifestaciones musculares, cardiovasculares y neurológicas.",
      "b. las manifestaciones neurológicas acompañan al sd anémico, pero no forman parte de éste.",
      "c. las manifestaciones musculares acompañan al sd anémico, pero no forman parte de éste.",
      "d. la coiloniquia y la glositis forman parte del sd anémico."
    ],
    "answer": [
      "a. el sd anémico está compuesto por palidez de piel y mucosas y manifestaciones musculares, cardiovasculares y neurológicas."
    ],
    "comment": "Correcta: a. El síndrome anémico funcional comprende la palidez cutáneo-mucosa junto con manifestaciones compensatorias e hipóxicas en distintos sistemas: musculares (astenia, fatigabilidad), cardiovasculares (palpitaciones, taquicardia, soplo sistólico funcional) y neurológicas (mareos, acúfenos, fosfenos). La coiloniquia y la glositis atrófica son signos específicos de ferropenia, no del síndrome anémico general (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 2,
    "id": 193,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Hematológico",
    "TEMA": "Anemias y anemia ferropénica",
    "question": "VIÑETA 1: Mujer 65 años. MC: mareos y diarrea. EA: comienza hace 2-3 meses con mareos, fosfenos, acufenos, palpitaciones. Agrega fatigabilidad que ha venido aumentando. Refiere que sus familiares la notan más pálida. TU: normal. TDB: actualmente cursando diarrea, sin elementos patológicos. Los episodios de diarrea alternan con episodios de constipación. AP: hemorroides. Al examen: PyM: palidez cutáneo mucosa, no ictericia, piel cálida sin lesiones. Faneras: uñas quebradizas, coiloniquias, cabello fino, poco abundante. BF: lengua fina, depapilada, resto sin particularidades. Cuello: bocio g2. CV: RR 90 cpm, soplo sistólico en punta, sin irradiaciones. PA 130/70. Abd: blando, depresible, indoloro, sin visceromegalias.\n\nCon respecto al diagnóstico clínico presuntivo de esta usuaria:",
    "options": [
      "a. el primer diagnóstico a plantear es anemia microcítica hipersiderémica.",
      "b. el primer diagnóstico a plantear es anemia microcítica hiposiderémica",
      "c. el primer diagnóstico a plantear es hipotiroidismo",
      "d. el primer diagnóstico a plantear es anemia por hemorroides"
    ],
    "answer": [
      "b. el primer diagnóstico a plantear es anemia microcítica hiposiderémica"
    ],
    "comment": "Correcta: b. La presencia de síndrome anémico asociado a signos epiteliales y de faneras característicos de ferropenia (coiloniquia, uñas quebradizas, cabello fino y lengua depapilada/glositis) orienta como primer diagnóstico a una anemia ferropénica (microcítica e hiposiderémica). Aunque tiene hemorroides, a los 65 años con alteración del tránsito digestivo bajo debe estudiarse etiología digestiva completa y no atribuirlo sin más a hemorroides (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 3,
    "id": 194,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Hematológico",
    "TEMA": "Anemias y anemia ferropénica",
    "question": "VIÑETA 1: Mujer 65 años. MC: mareos y diarrea. EA: comienza hace 2-3 meses con mareos, fosfenos, acufenos, palpitaciones. Agrega fatigabilidad que ha venido aumentando. Refiere que sus familiares la notan más pálida. TU: normal. TDB: actualmente cursando diarrea, sin elementos patológicos. Los episodios de diarrea alternan con episodios de constipación. AP: hemorroides. Al examen: PyM: palidez cutáneo mucosa, no ictericia, piel cálida sin lesiones. Faneras: uñas quebradizas, coiloniquias, cabello fino, poco abundante. BF: lengua fina, depapilada, resto sin particularidades. Cuello: bocio g2. CV: RR 90 cpm, soplo sistólico en punta, sin irradiaciones. PA 130/70. Abd: blando, depresible, indoloro, sin visceromegalias.\n\nCon respecto al diagnóstico diferencial más probable en esta usuaria:",
    "options": [
      "a. Podríamos plantear una anemia por carencia de vit b12 por los datos aportados, sobre todo en el examen físico.",
      "b. Podríamos plantear una anemia de los procesos inflamatorios, dados los elementos hallados en el examen de mucosas y faneras.",
      "c. Por algunos datos aportados en la historia, se podría plantear como diagnóstico diferencial una disfunción o sustitución medular.",
      "d. Dados los signos y síntomas que presenta esta usuaria, la anemia hemolítica no es el primer diagnóstico diferencial a plantear."
    ],
    "answer": [
      "d. Dados los signos y síntomas que presenta esta usuaria, la anemia hemolítica no es el primer diagnóstico diferencial a plantear."
    ],
    "comment": "Correcta: d. La paciente no presenta ictericia, coluria ni esplenomegalia (elementos característicos de hemólisis), por lo que la anemia hemolítica no es un diagnóstico diferencial inicial prioritario. En cambio, la coiloniquia es típica de ferropenia (no de déficit de B12 ni de procesos inflamatorios) y no existen citopenias de otras series ni visceromegalias que orienten de entrada a sustitución medular (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 4,
    "id": 195,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Hematológico",
    "TEMA": "Anemias y anemia ferropénica",
    "question": "VIÑETA 1: Mujer 65 años. MC: mareos y diarrea. EA: comienza hace 2-3 meses con mareos, fosfenos, acufenos, palpitaciones. Agrega fatigabilidad que ha venido aumentando. Refiere que sus familiares la notan más pálida. TU: normal. TDB: actualmente cursando diarrea, sin elementos patológicos. Los episodios de diarrea alternan con episodios de constipación. AP: hemorroides. Al examen: PyM: palidez cutáneo mucosa, no ictericia, piel cálida sin lesiones. Faneras: uñas quebradizas, coiloniquias, cabello fino, poco abundante. BF: lengua fina, depapilada, resto sin particularidades. Cuello: bocio g2. CV: RR 90 cpm, soplo sistólico en punta, sin irradiaciones. PA 130/70. Abd: blando, depresible, indoloro, sin visceromegalias.\n\nCon respecto a la paraclínica y al tratamiento en esta usuaria:",
    "options": [
      "a. el hemograma nos podrá confirmar la anemia por la disminución de la hemoglobina, el VCM entre 80 y 100, y la HCM menor a 22",
      "b. la reticulocitosis estará normal o baja por ser una anemia arregenerativa",
      "c. si al examen físico se constatan las hemorroides, clínicamente no está indicado continuar con estudios buscando etiología.",
      "d. el tratamiento se realiza con hierro elemental 60 a 120 mg/d, hasta normalizar la cifra de hemoglobina en el hemograma."
    ],
    "answer": [
      "b. la reticulocitosis estará normal o baja por ser una anemia arregenerativa"
    ],
    "comment": "Correcta: b. La anemia ferropénica es una anemia carencial de tipo arregenerativo (central por déficit de sustrato), por lo que el recuento de reticulocitos se encuentra normal o disminuido. El VCM esperado es <80 fL (microcítica, no 80–100), en una mujer de 65 años con cambio del ritmo evacuatorio siempre debe descartarse patología digestiva orgánica (ej. cáncer colorrectal o enfermedad celíaca) aunque tenga hemorroides, y el hierro oral debe mantenerse 3 a 6 meses más tras normalizar la hemoglobina para reponer los depósitos de ferritina (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 5,
    "id": 196,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Psoriasis",
    "question": "VIÑETA 2: José Pedro, 16 años, vive en zona rural de Florida. Es estudiante de bachillerato. No presenta antecedentes patológicos personales ni familiares a destacar. Consulta en su centro de salud de proximidad por presentar lesiones en piel. Las mismas se han desarrollado en forma crónica desde hace meses, con remisiones. Tuvo leve mejoría en el verano. Motiva su consulta el aumento en las áreas afectadas y la aparición en nuevas áreas. Las primeras lesiones aparecieron en codos. Actualmente aumentaron de tamaño y agrega en rodillas y pabellones auriculares. Relaciona el aumento de lesiones en coincidencia con estresores, parciales y exámenes. Examen físico: las lesiones son placas eritematosas y descamativas, bien delimitadas con escamas, simétricas gris plateadas. Se plantea el diagnóstico de Psoriasis.\n\nEntre los factores desencadenantes o exacerbantes de un brote de Psoriasis se destacan:",
    "options": [
      "a. Uso de fármacos (como sales de litio y antiinflamatorios no esteroideos), trastornos metabólicos y Micosis del género Malassezia",
      "b. Trastornos metabólicos, dermatitis por estafilococo epidermidis y estrés emocional",
      "c. Micosis del género Malassezia, estrés emocional y trastornos metabólicos",
      "d. Estrés emocional, uso de fármacos (como sales de litio y antiinflamatorios no esteroideos), y traumatismos locales."
    ],
    "answer": [
      "d. Estrés emocional, uso de fármacos (como sales de litio y antiinflamatorios no esteroideos), y traumatismos locales."
    ],
    "comment": "Correcta: d. Los factores desencadenantes y exacerbantes clásicos de los brotes de psoriasis incluyen el estrés emocional, ciertos fármacos (sales de litio, betabloqueantes, AINEs, antimaláricos, supresión brusca de corticoides sistémicos), infecciones (como faringitis estreptocócica en la psoriasis en gotas) y traumatismos locales cutáneos (fenómeno isomórfico de Koebner). Las micosis por Malassezia se asocian a dermatitis seborreica o pitiriasis versicolor, no a psoriasis (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 6,
    "id": 197,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Psoriasis",
    "question": "VIÑETA 2: José Pedro, 16 años, consulta por placas eritematosas y descamativas bien delimitadas con escamas gris plateadas en codos, rodillas y pabellones auriculares. Se plantea el diagnóstico de Psoriasis.\n\nSobre la Psoriasis elige la opción correcta:",
    "options": [
      "a. Las faneras (uñas) tienen una afectación poco frecuente.",
      "b. Si bien el diagnóstico es fundamentalmente clínico, en algunas oportunidades se debe realizar biopsia",
      "c. Es una enfermedad que tiene una relación 3/1, con mayor prevalencia en el sexo masculino.",
      "d. En la artritis psoriásica el factor reumatoideo es positivo (artritis seropositiva)."
    ],
    "answer": [
      "b. Si bien el diagnóstico es fundamentalmente clínico, en algunas oportunidades se debe realizar biopsia"
    ],
    "comment": "Correcta: b. El diagnóstico de la psoriasis es esencialmente clínico por la morfología y topografía característica de sus placas; sin embargo, en presentaciones atípicas o dudas diagnósticas puede requerirse biopsia cutánea para confirmación histopatológica. La afectación ungueal es frecuente (hasta 30–50% de los casos), afecta por igual a ambos sexos (relación 1:1) y la artritis psoriásica es una espondiloartropatía seronegativa con factor reumatoideo negativo (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 7,
    "id": 198,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Acné",
    "question": "VIÑETA 3: Adolescente 13 años. Concurre a consulta con su madre. Preocupados porque siente discriminación por parte de sus compañeros por las lesiones que presenta en la piel de cara y cuello. Se diagnostica acné moderado a severo.\n\nRespecto al acné:",
    "options": [
      "a. No se ha demostrado relación entre el uso de fármacos con la aparición de acné o sus exacerbaciones.",
      "b. Las lesiones típicas en el acné moderado son: comedones, pápulas y algunas pústulas.",
      "c. Los quistes, nódulos, abscesos y escarificación son lesiones típicas del acné en un paciente con HIV.",
      "d. En la etiopatogenia del acné el factor más relevante es la hiperqueratinización del folículo piloso"
    ],
    "answer": [
      "b. Las lesiones típicas en el acné moderado son: comedones, pápulas y algunas pústulas."
    ],
    "comment": "Correcta: b. Según su gravedad clínica, el acné leve presenta predominio de comedones, el acné moderado combina comedones con lesiones inflamatorias como pápulas y algunas pústulas, y el acné severo agrega nódulos, quistes, abscesos y cicatrices (no es exclusivo de VIH). Diversos fármacos (corticoides, litio, andrógenos) sí desencadenan acné, y su patogenia es multifactorial con papel central del aumento de secreción sebácea andrógeno-dependiente junto con hiperqueratinización, Cutibacterium acnes e inflamación (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 8,
    "id": 199,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Micosis superficiales (Pitiriasis versicolor e intertrigo)",
    "question": "VIÑETA 4: Julia tiene 60 años. Concurre a su policlínica para solicitar medicamentos que recibe para el tratamiento farmacológico de su diabetes tipo 2. Refiere prurito submamario. En el examen físico se observan placas eritematosas, piel macerada y descamación periférica en ambos pliegues submamarios.\n\nSobre las micosis cutáneas:",
    "options": [
      "a. La Pitiriasis versicolor es una patología poco frecuente de la piel y es el diagnóstico correcto en este caso.",
      "b. El planteo diagnóstico correcto en este caso es el de intertrigo del pliegue submamario.",
      "c. Las infecciones fúngicas de la piel y faneras representan un motivo de consulta poco frecuente dentro de las consultas dermatológicas en el primer nivel de atención.",
      "d. Por su edad y ser diabética, esta paciente tiene riesgo de evolucionar a una micosis sistémica como complicación de este cuadro."
    ],
    "answer": [
      "b. El planteo diagnóstico correcto en este caso es el de intertrigo del pliegue submamario."
    ],
    "comment": "Correcta: b. Las placas eritematosas, húmedas, maceradas y con descamación periférica en pliegues submamarios de una paciente con diabetes mellitus corresponden clínicamente a un intertrigo candidiásico del pliegue submamario. Las micosis superficiales son sumamente frecuentes en atención primaria, no corresponden a pitiriasis versicolor y una candidiasis cutánea localizada en una diabética ambulatoria no evoluciona habitualmente a micosis sistémica invasiva (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 9,
    "id": 200,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 5: Varón 25 años. Niega antecedente de ITS. Comienza hace 1 semana con lesiones en tronco que se extienden a los cuatro miembros, no pruriginosas, no reconoce desencadenante de contacto y niega exposición a alergenos. Al examen presenta pápulas eritematosas en tronco y miembros, algunas confluyen. Presenta lesiones en palmas. Realiza test rápido de sífilis con resultado positivo y test de VIH negativo.\n\nEn relación a este resultado:",
    "options": [
      "a. Se trata de un test antigénico muy sensible para la sífilis.",
      "b. Se trata de un test treponémico que permite realizar seguimiento de la sífilis.",
      "c. Se trata de un test de anticuerpos treponémicos que no distingue infección actual de pasada.",
      "d. Frente a este resultado es necesario solicitar test confirmatorio en sangre."
    ],
    "answer": [
      "c. Se trata de un test de anticuerpos treponémicos que no distingue infección actual de pasada."
    ],
    "comment": "Correcta: c. Las pruebas rápidas de sífilis detectan anticuerpos treponémicos específicos contra Treponema pallidum; debido a la «cicatriz serológica» (suelen permanecer positivas de por vida tras una infección tratada), no diferencian una infección activa de una pasada ni sirven para el seguimiento terapéutico (el seguimiento se realiza con pruebas no treponémicas cuantitativas como VDRL/RPR). Ante un cuadro clínico florido de sífilis secundaria (exantema papular con compromiso palmoplantar) y test rápido positivo, no se demora el tratamiento esperando otra confirmación (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 10,
    "id": 201,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA 5: Varón 25 años. Niega antecedente de ITS. Comienza hace 1 semana con lesiones en tronco que se extienden a los cuatro miembros, no pruriginosas, no reconoce desencadenante de contacto y niega exposición a alergenos. Al examen presenta pápulas eritematosas en tronco y miembros, algunas confluyen. Presenta lesiones en palmas. Realiza test rápido de sífilis con resultado positivo y test de VIH negativo.\n\n¿Cuál es la conducta adecuada?",
    "options": [
      "a. Penicilina benzatínica 2.400.000 U por 3 dosis im.",
      "b. Penicilina benzatínica 1.200.000 U por 3 dosis im.",
      "c. Penicilina benzatínica im según resultado de VDRL.",
      "d. Penicilina benzatínica 2.400.000 una dosis im."
    ],
    "answer": [
      "d. Penicilina benzatínica 2.400.000 una dosis im."
    ],
    "comment": "Correcta: d. El paciente presenta una sífilis secundaria (sífilis temprana, de menos de 1 año de evolución) manifestada por exantema maculopapular generalizado con afectación palmar y test treponémico positivo. El tratamiento de elección es penicilina G benzatínica 2.400.000 UI por vía intramuscular en dosis única (el esquema de 3 dosis semanales se reserva para sífilis latente tardía o de duración desconocida, y no debe diferirse el tratamiento esperando el VDRL basal) (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 11,
    "id": 202,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Hiperplasia prostática benigna",
    "question": "VIÑETA 6: Varón 72 años, HTA crónica con buen control de cifras tensionales, DM2 en tratamiento con metformina 850mg cada 12hs, última HbA1c 7,2%. MC: dificultad al orinar. Refiere hace un par de meses, dificultad en el inicio de la micción, debe realizar más fuerza y en ocasiones compresión de hipogastrio para poder orinar. Refiere además chorro débil, le ha pasado de orinar el piso por este motivo. No hematuria, no orinas espumosas. No incontinencia. Examen físico: buen estado general. Normocoloreado. ABD: blando, depresible, leve dolor a la palpación de hipogastrio y refiere ganas de orinar.\n\nCon respecto a la sintomatología del paciente:",
    "options": [
      "a. Orienta a la presencia de un proceso inflamatorio crónico como es la prostatitis",
      "b. Dado el antecedente de DM2 pensamos en disfunción autonómica (vejiga neurógena)",
      "c. Orienta a síntomas obstructivos como pueden verse en la hiperplasia prostática",
      "d. Orientan a patología neoplásica de la próstata"
    ],
    "answer": [
      "c. Orienta a síntomas obstructivos como pueden verse en la hiperplasia prostática"
    ],
    "comment": "Correcta: c. La vacilación o dificultad para iniciar la micción, la necesidad de pujo abdominal, el chorro urinario débil y el goteo/residuo vesical en un varón de 72 años constituyen síntomas clásicos del tracto urinario inferior de tipo obstructivo (vaciado), altamente sugestivos de hiperplasia prostática benigna. No presenta fiebre ni síndrome miccional irritativo de prostatitis, ni elementos de alarma neoplásica como hematuria o baja de peso (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 12,
    "id": 203,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Hiperplasia prostática benigna",
    "question": "VIÑETA 6: Varón 72 años, HTA crónica, DM2 bien controlada. MC: dificultad al orinar (dificultad en el inicio de la micción, pujo, chorro débil). ABD: leve dolor a la palpación de hipogastrio y ganas de orinar.\n\nQué conducta tomaría con este paciente?",
    "options": [
      "a. Solicitaría interconsulta con urólogo para confirmar diagnóstico",
      "b. Solicitaría ecografía aparato urinario con medición de residuo postmiccional",
      "c. Solicitaría PSA para diagnóstico positivo de neoplasia prostática",
      "d. Indicaría urocultivo y hemograma e iniciaría tratamiento antibiótico"
    ],
    "answer": [
      "b. Solicitaría ecografía aparato urinario con medición de residuo postmiccional"
    ],
    "comment": "Correcta: b. En el abordaje inicial en primer nivel de atención de un paciente con síntomas obstructivos del tracto urinario inferior y molestia hipogástrica sugestiva de retención urinaria parcial, corresponde solicitar ecografía reno-vesico-prostática con medición de residuo postmiccional (junto con examen general de orina y función renal) para valorar tamaño prostático, vaciamiento vesical y eventual repercusión alta. El PSA no confirma cáncer por sí solo, no hay infección que justifique antibiótico empírico y la derivación a urología no es el primer paso sin valoración inicial (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 13,
    "id": 204,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 7: 89 años, vive con una cuidadora. AP: HTA en tto con Losartán 50, Amlodipina 5. Palpitaciones en tto con Bisoprolol 5mg/d. Deterioro cognitivo leve. Fue vista en domicilio hace 15 días, la cuidadora refería declinación funcional: dormía más, hablaba menos, no quería salir a caminar. Al Examen Físico presentaba lengua seca, FC 48 cpm, PA 140/80. Se solicitó paraclínica de control. Hoy su hijo trae resultados: Creatininemia 1,60, Azoemia 0,74, ionograma normal. Proteínas en orina 0,16 g/l. Filtrado Glomerular estimado según fórmula de CKD-EPI 28,3ml/min/1,73m2.\n\nEn cuanto al manejo de esta paciente en esta consulta, marque la opción correcta:",
    "options": [
      "a. Solicitará una ecografía de aparato urinario urgente",
      "b. Solicitará una proteinuria de 24 horas y un clearance de creatinina urgentes",
      "c. Indicará internación para realizar hemodiálisis",
      "d. Identificará los factores reversibles y repetirá la Creatininemia"
    ],
    "answer": [
      "d. Identificará los factores reversibles y repetirá la Creatininemia"
    ],
    "comment": "Correcta: d. Ante una paciente de 89 años con deterioro del filtrado glomerular (28,3 ml/min/1,73 m²) y signos clínicos claros de deshidratación (lengua seca) y bradicardia sintomática/declinación funcional (FC 48 lpm bajo bisoprolol), la conducta prioritaria es identificar y corregir los factores reversibles de injuria renal (reposición hídrica, revisión y ajuste farmacológico de antihipertensivos/betabloqueantes) y repetir la creatininemia para evaluar recuperación basal. No tiene criterios de hemodiálisis de urgencia ni requiere estudios urgentes invasivos antes de corregir la depleción de volumen (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 14,
    "id": 205,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 7: 89 años, declinación funcional, lengua seca, FC 48 cpm, PA 140/80. Creatininemia 1,60, Azoemia 0,74, ionograma normal. Proteínas en orina 0,16 g/l. Filtrado Glomerular estimado según fórmula de CKD-EPI 28,3ml/min/1,73m2.\n\nCon respecto al diagnóstico de Enfermedad renal crónica (ERC) y su estadificación:",
    "options": [
      "a. La ERC se define por el valor de FG calculado según fórmula de CKD-EPI",
      "b. La paciente presenta una Enfermedad Renal Crónica en etapa 4.",
      "c. Para confirmar el diagnóstico de ERC buscará en la historia clínica previa una creatininemia alterada más alguna anormalidad estructural.",
      "d. Para confirmar el diagnóstico de ERC debemos solicitar nueva Creatininemia en 4 a 6 semanas."
    ],
    "answer": [
      "c. Para confirmar el diagnóstico de ERC buscará en la historia clínica previa una creatininemia alterada más alguna anormalidad estructural."
    ],
    "comment": "Correcta: c. Un único valor de FG <60 ml/min/1,73 m² en una paciente con signos de deshidratación puede corresponder a una injuria renal aguda o reagudizada; para confirmar ERC se requiere demostrar cronicidad (≥3 meses), por lo que debe revisarse la historia clínica previa en busca de alteraciones previas de la creatininemia, marcadores de daño o anomalías estructurales (o bien repetir la medición pasados al menos 3 meses, no a las 4-6 semanas) (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 15,
    "id": 206,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 7: 89 años, AP: HTA en tto con Losartán 50, Amlodipina 5, Bisoprolol 5mg/d. Lengua seca, FC 48 cpm, PA 140/80. Creatininemia 1,60, Azoemia 0,74, Proteínas en orina 0,16 g/l, FG CKD-EPI 28,3ml/min/1,73m2.\n\nRespecto a los factores de riesgo de ERC y a los factores reversibles de agravación de ERC en esta paciente:",
    "options": [
      "a. La deshidratación y toxicidad medicamentosa pueden ser factores reversibles de ERC",
      "b. Los factores de riesgo de ERC que presenta esta paciente es la hipertensión arterial y proteinuria de 0,16 g/l.",
      "c. Un factor de riesgo de ERC que presenta esta paciente es la deshidratación",
      "d. Esta paciente no presenta factores reversibles de agravación de ERC identificados hasta el momento"
    ],
    "answer": [
      "a. La deshidratación y toxicidad medicamentosa pueden ser factores reversibles de ERC"
    ],
    "comment": "Correcta: a. La deshidratación (depleción de volumen con caída del flujo plasmático renal) y la nefrotoxicidad o alteración hemodinámica por fármacos (como ARA-II en contexto de hipovolemia o AINEs) constituyen causas reversibles clásicas de deterioro agudo sobre una ERC previa. Una proteinuria aislada de 0,16 g/l es leve/límite y la deshidratación es un factor agravante reversible, no un factor de riesgo crónico de base (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 16,
    "id": 207,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA 7: 89 años, AP: HTA en tto con Losartán 50, Amlodipina 5. Palpitaciones en tto con Bisoprolol 5mg/d. Declinación funcional: dormía más, hablaba menos, no quería salir a caminar. Al Examen Físico lengua seca, FC 48 cpm, PA 140/80. FG CKD-EPI 28,3ml/min/1,73m2.\n\nRespecto al tratamiento farmacológico de esta paciente, Ud:",
    "options": [
      "a. Suspenderá el Losartán por riesgo de hipopotasemia",
      "b. Suspenderá el Bisoprolol que puede estar causando bradicardia y declinación funcional",
      "c. Aumentará la dosis de Amlodipina a 10mg/día y suspenderá el Losartán",
      "d. Agregará un diurético como Hidroclorotiazida para lograr mejor control de cifras de PA"
    ],
    "answer": [
      "b. Suspenderá el Bisoprolol que puede estar causando bradicardia y declinación funcional"
    ],
    "comment": "Correcta: b. La paciente presenta bradicardia marcada (48 cpm) asociada a somnolencia, hipoactividad y declinación funcional mientras recibe bisoprolol 5 mg/día (betabloqueante con excreción parcialmente renal que puede acumularse al caer el FG), por lo que debe suspenderse o reducirse de inmediato. El losartán produce hiperpotasemia (no hipopotasemia), su PA de 140/80 mmHg es adecuada para 89 años y agregar un diurético empeoraría la deshidratación y la caída del FG (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 17,
    "id": 208,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Promoción de la salud y niveles de prevención",
    "question": "La estrategia de Promoción de Salud:",
    "options": [
      "a. Es un conjunto de técnicas de screening que se seleccionan según el sexo y el ciclo vital individual.",
      "b. Está destinada a la detección precoz de las enfermedades, en la etapa preclínica o asintomática.",
      "c. Es un conjunto de actividades destinadas a la rehabilitación de la enfermedad.",
      "d. Es un proceso que permite a las personas mejorar la salud proporcionándoles los medios necesarios."
    ],
    "answer": [
      "d. Es un proceso que permite a las personas mejorar la salud proporcionándoles los medios necesarios."
    ],
    "comment": "Correcta: d. Según la definición clásica de la Carta de Ottawa (OMS, 1986), la promoción de la salud consiste en proporcionar a los pueblos los medios necesarios para mejorar su salud y ejercer un mayor control sobre la misma. El screening o detección precoz en etapa preclínica corresponde a la prevención secundaria, y la rehabilitación a la prevención terciaria (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 18,
    "id": 209,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Control en salud (adolescente y adulto)",
    "question": "Respecto al control de Salud del/a Adolescente:",
    "options": [
      "a. Debe concurrir acompañado de un adulto a la consulta para ser atendido, aunque luego puede salir.",
      "b. Se registra en el carné adolescente a partir de los 14 años.",
      "c. Dado que es un período de crecimiento rápido pueden aparecer patologías del aparato locomotor.",
      "d. Se deben registrar los VI estadios de Tanner"
    ],
    "answer": [
      "c. Dado que es un período de crecimiento rápido pueden aparecer patologías del aparato locomotor."
    ],
    "comment": "Correcta: c. Durante el empuje puberal de crecimiento rápido en la adolescencia es fundamental examinar el aparato locomotor (columna vertebral para escoliosis, caderas, rodillas como enfermedad de Osgood-Schlatter) ya que son frecuentes las alteraciones musculoesqueléticas en esta etapa. El/la adolescente tiene derecho a consultar sin acompañante adulto por autonomía progresiva, el carné del adolescente rige desde los 10-12 años, y la escala de Tanner consta de 5 estadios (I a V), no 6 (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 19,
    "id": 210,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Control en salud (adolescente y adulto)",
    "question": "Respecto al control de Salud del adulto:",
    "options": [
      "a. Se trata de una serie de procedimientos paraclínicos que se solicitan según edad y sexo",
      "b. Se recomienda el tamizaje anual de la diabetes mellitus (DM) mediante la glucemia en ayunas en la población de riesgo",
      "c. La hemoglobina glicosilada es la prueba actualmente recomendada para el tamizaje de la DM",
      "d. Existe fuerte evidencia que apoya el tamizaje universal de la DM"
    ],
    "answer": [
      "b. Se recomienda el tamizaje anual de la diabetes mellitus (DM) mediante la glucemia en ayunas en la población de riesgo"
    ],
    "comment": "Correcta: b. En el control en salud del adulto, el tamizaje oportunista de diabetes mellitus tipo 2 se recomienda en personas con factores de riesgo cardiovascular o metabólico (sobrepeso/obesidad, HTA, dislipemia, antecedentes familiares, etc.) mediante glucemia en ayunas (y en el medio nacional no se emplea HbA1c como tamizaje inicial de primera línea ni existe evidencia sólida para tamizaje universal indiscriminado); además, el control en salud es una instancia clínica integral y no un mero pedido rutinario de exámenes (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 20,
    "id": 211,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "Respecto al control en Salud del adulto mayor:",
    "options": [
      "a. El Carné del Adulto Mayor es un instrumento para asegurar la continuidad de la atención y para la toma de decisiones",
      "b. Los síndromes geriátricos evaluados en el control son: caídas, depresión, ansiedad, deterioro cognitivo e incontinencia.",
      "c. Los síndromes geriátricos se exploran una vez, y solo se re evalúan en sucesivas consultas, aquellos ítems que no fueron normales",
      "d. La depresión en el adulto mayor se evalúa con el test de Pfeiffer"
    ],
    "answer": [
      "a. El Carné del Adulto Mayor es un instrumento para asegurar la continuidad de la atención y para la toma de decisiones"
    ],
    "comment": "Correcta: a. El Carné de Salud del Adulto Mayor del MSP es una herramienta clínica diseñada para realizar la valoración geriátrica integral, facilitar el registro longitudinal, asegurar la continuidad asistencial entre niveles y orientar la toma de decisiones. Los síndromes geriátricos deben reevaluarse periódicamente en los controles sucesivos, la ansiedad no es uno de los 5 ítems clásicos del esquema del carné (que incluye visión, audición, caídas, incontinencia, estado cognitivo/afectivo/funcional) y el test de Pfeiffer evalúa el estado cognitivo, no la depresión (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 21,
    "id": 212,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Agudeza visual, Snellen y ambliopía",
    "question": "En cuanto al control oftalmológico del adulto sano:",
    "options": [
      "a. En general no se realiza detección temprana de patologías oculares, dado que estas comienzan aparecer en promedio a partir de los 50 años.",
      "b. Incluye la medición de la agudeza visual a través del método de optotipos de Snellen",
      "c. Aquellas personas que utilizan anteojos se los deben quitar para medir la agudeza visual para que la sensibilidad de la prueba se mantenga",
      "d. Se debe realizar a la distancia que marca el optotipo, con buena iluminación, y con ambos ojos abiertos para valorar la visión global de la persona"
    ],
    "answer": [
      "b. Incluye la medición de la agudeza visual a través del método de optotipos de Snellen"
    ],
    "comment": "Correcta: b. En el examen físico del control de salud del adulto se incluye la valoración de la agudeza visual mediante la cartilla de optotipos de Snellen. Debe realizarse evaluando cada ojo por separado (ocluyendo el contralateral sin comprimir el globo ocular) y con la corrección óptica habitual (anteojos) si la persona los utiliza para visión lejana (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 22,
    "id": 213,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Urgencias oftalmológicas y uveítis anterior",
    "question": "En cuanto a las urgencias oftalmológicas:",
    "options": [
      "a. El ojo rojo constituye una urgencia dado que puede ser expresión de una patología grave subyacente",
      "b. La persona con disminución de la agudeza visual, aunque sea progresiva y de varios meses de evolución, debe ser referida para valoración inmediata por oftalmología",
      "c. El dolor ocular intenso que se acompaña de visión borrosa de instalación brusca constituye una urgencia.",
      "d. El pterigión es una entidad severa y rápidamente evolutiva que puede comprometer la función ocular."
    ],
    "answer": [
      "c. El dolor ocular intenso que se acompaña de visión borrosa de instalación brusca constituye una urgencia."
    ],
    "comment": "Correcta: c. El dolor ocular intenso acompañado de disminución brusca o visión borrosa aguda (así como fotofobia marcada, pupila arreactiva o pérdida súbita de visión) constituye un signo de alarma de urgencia oftalmológica (ej. glaucoma agudo de ángulo cerrado, queratitis grave o uveítis) que requiere derivación inmediata. El ojo rojo aislado no siempre es urgencia (ej. conjuntivitis o hemorragia subconjuntival), la pérdida visual crónica progresiva se deriva de forma coordinada/priorizada y el pterigión es de evolución lenta y benigna (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 23,
    "id": 214,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Ojo rojo y patología palpebral (Orzuelo y chalazión)",
    "question": "En cuanto a los problemas oftalmológicos en el PNA:",
    "options": [
      "a. Son poco frecuentes por lo requieren entrenamiento específico para abordarlas correctamente.",
      "b. Las blefaritis micóticas son frecuentes y su tratamiento implica la utilización de antimicóticos sistémicos.",
      "c. El chalazión es una inflamación aguda del párpado, muy frecuente, que se trata habitualmente con compresas tibias y antibióticos tópicos.",
      "d. El chalazión se debe a una inflamación glandular crónica que constituye un lipogranuloma."
    ],
    "answer": [
      "d. El chalazión se debe a una inflamación glandular crónica que constituye un lipogranuloma."
    ],
    "comment": "Correcta: d. El chalazión es una lesión nodular crónica y estéril del párpado originada por la obstrucción del conducto de una glándula de Meibomio, que genera una inflamación lipogranulomatosa crónica. Se diferencia del orzuelo (que es una infección aguda habitualmente estafilocócica). Las consultas oftalmológicas son frecuentes en el PNA y las blefaritis habituales son seborreicas o bacterianas, no micóticas (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 24,
    "id": 215,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Ojo rojo y patología palpebral (Orzuelo y chalazión)",
    "question": "En cuanto a las entidades que pueden producir ojo rojo:",
    "options": [
      "a. Una de las causas más frecuentes son las hemorragias subconjuntivales que pueden ser causadas por aumento de la presión venosa ocular",
      "b. La conjuntivitis habitualmente se asocia a ojo rojo por el aumento de la presión arterial intraocular.",
      "c. Las secreciones oculares excesivas frecuentes en las conjuntivitis generan aparición de halos alrededor de las luces.",
      "d. Es habitual que el ojo rojo se asocie a dolor ocular y disminución de la agudeza visual dado el gran componente inflamatorio que presenta."
    ],
    "answer": [
      "a. Una de las causas más frecuentes son las hemorragias subconjuntivales que pueden ser causadas por aumento de la presión venosa ocular"
    ],
    "comment": "Correcta: a. La hemorragia subconjuntival (hiposfagma) es una causa muy frecuente de ojo rojo localizado, indoloro y sin afectación visual, producida habitualmente por ruptura de pequeños capilares conjuntivales ante aumentos bruscos de la presión venosa (maniobras de Valsalva, tos, vómitos, esfuerzos). La conjuntivitis no eleva la presión intraocular, la visión de halos alrededor de las luces orienta a edema corneal por glaucoma agudo, y la presencia de dolor y baja agudeza visual son signos de alarma atípicos en ojo rojo banal (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 25,
    "id": 216,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Hombro doloroso y capsulitis adhesiva",
    "question": "El hombro doloroso es un problema de salud frecuente en las consultas del Primer Nivel de Atención. En relación al rendimiento del examen físico podemos decir que:",
    "options": [
      "a. La exploración física tiene una baja sensibilidad para el diagnóstico del hombro doloroso, que es principalmente radiológico.",
      "b. La exploración física continúa siendo la llave para el diagnóstico del hombro doloroso, que es principalmente clínico.",
      "c. La exploración física tiene una baja sensibilidad para el diagnóstico del hombro doloroso, para lo que se necesita complementar con ecografía.",
      "d. La exploración física continúa siendo la llave para el diagnóstico del hombro doloroso, que requiere complementarse con ecografía."
    ],
    "answer": [
      "b. La exploración física continúa siendo la llave para el diagnóstico del hombro doloroso, que es principalmente clínico."
    ],
    "comment": "Correcta: b. En el primer nivel de atención, el diagnóstico sindromático y topográfico del hombro doloroso es fundamentalmente clínico mediante una anamnesis dirigida y una exploración física sistemática (inspección, palpación, movilidad activa, pasiva y maniobras contra resistencia). Los estudios de imagen como radiografía o ecografía no se requieren de rutina en la valoración inicial salvo sospecha de trauma, bandera roja o mala evolución tras tratamiento conservador (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 26,
    "id": 217,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Hombro doloroso y capsulitis adhesiva",
    "question": "En cuanto al examen físico del hombro:",
    "options": [
      "a. Un patrón funcional articular presenta una movilidad activa limitada por dolor y pasiva normal.",
      "b. Un patrón funcional periarticular presenta una movilidad activa limitada por dolor y pasiva normal.",
      "c. Un patrón funcional periarticular presenta movilidad pasiva y activa normales.",
      "d. Un patrón funcional articular presenta una movilidad pasiva limitada por dolor y activa normal."
    ],
    "answer": [
      "b. Un patrón funcional periarticular presenta una movilidad activa limitada por dolor y pasiva normal."
    ],
    "comment": "Correcta: b. En la semiología del hombro, las lesiones periarticulares (tendinopatías del manguito rotador, bursitis subacromial) producen un patrón donde la movilidad activa está limitada o desencadena dolor al contraerse las estructuras tendinomusculares, mientras que la movilidad pasiva se conserva completa o casi normal. En cambio, un patrón articular (artritis, capsulitis adhesiva, artrosis) limita tanto la movilidad activa como la pasiva en todos los planos (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 27,
    "id": 218,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Hombro doloroso y capsulitis adhesiva",
    "question": "En cuanto a las maniobras específicas de hombro:",
    "options": [
      "a. En la maniobra del arco doloroso medio, aparece dolor a la movilización activa entre los 60 y los 100°- 120°, y orienta a patología acromioclavicular.",
      "b. En la maniobra del arco doloroso superior, aparece dolor a partir de 160° y orienta a tendinitis del supraespinoso o bursitis subacromial.",
      "c. En las maniobras resistidas, el paciente intenta poner en movimiento un músculo y el explorador impide que se realice el movimiento, apareciendo dolor en la patología con patrón funcional articular.",
      "d. En la maniobra del brazo caído (o drop arm test), se parte de una abducción pasiva de 180° y luego un descenso lento del brazo que cae bruscamente hacia el tórax a los 90° por rotura del supraespinoso."
    ],
    "answer": [
      "d. En la maniobra del brazo caído (o drop arm test), se parte de una abducción pasiva de 180° y luego un descenso lento del brazo que cae bruscamente hacia el tórax a los 90° por rotura del supraespinoso."
    ],
    "comment": "Correcta: d. El test del brazo caído (drop arm test) evalúa la integridad del tendón del supraespinoso: al descender lentamente el brazo desde una abducción de 180° (o 90°-180°), el paciente no logra sostenerlo y cae bruscamente alrededor de los 90° por rotura completa del supraespinoso. El arco doloroso medio (60°-120°) orienta a conflicto subacromial/supraespinoso, el arco superior (>160°) a articulación acromioclavicular, y las maniobras resistidas provocan dolor en patología periarticular (tendinosa), no articular (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 28,
    "id": 219,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Hombro doloroso y capsulitis adhesiva",
    "question": "En cuanto a la capsulitis adhesiva y el hombro congelado:",
    "options": [
      "a. Predomina en hombres por encima de los 50 años y el 25 % es bilateral",
      "b. Predomina en mujeres por debajo de los 50 años y el 15 % es bilateral",
      "c. La presencia de Diabetes Mellitus constituye un factor de riesgo para la aparición de esta entidad.",
      "d. Primero aparece limitación de los movimientos activos y pasivos; después en un tiempo variable agrega dolor."
    ],
    "answer": [
      "c. La presencia de Diabetes Mellitus constituye un factor de riesgo para la aparición de esta entidad."
    ],
    "comment": "Correcta: c. La diabetes mellitus (junto con patología tiroidea e inmovilización prolongada) es un reconocido factor de riesgo fuertemente asociado a la capsulitis adhesiva u hombro congelado. Esta entidad predomina en mujeres entre los 40 y 60 años y evoluciona clásicamente en tres fases: primero dolor intenso («fase dolorosa o de congelamiento»), luego rigidez con limitación marcada de la movilidad activa y pasiva, y finalmente recuperación progresiva (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 29,
    "id": 220,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Patología de rodilla y gonartrosis",
    "question": "Las afecciones de la rodilla constituyen una de las principales causas de consulta médica, tanto en Atención Primaria como en Atención Especializada, así como una importante limitación funcional del paciente al trastornar la marcha.\n\nEn cuanto al Síndrome Rotuliano:",
    "options": [
      "a. Tiene como síntoma el dolor por detrás y en los bordes laterales de la rótula que aumenta al subir, y sobre todo al bajar escaleras.",
      "b. Tiene como síntoma el dolor por detrás y en los bordes laterales de la rótula que aumenta al bajar, y sobre todo al subir escaleras.",
      "c. La condromalacia de rótula es una degeneración prematura del cartílago rotuliano o “cartílago blando”; a diferencia de la artrosis no es causa de síndrome rotuliano.",
      "d. La presencia de un choque rotuliano, que es determinado por la presencia de líquido sinovial entre la rótula y los cóndilos femorales, es patognomónico de este síndrome."
    ],
    "answer": [
      "a. Tiene como síntoma el dolor por detrás y en los bordes laterales de la rótula que aumenta al subir, y sobre todo al bajar escaleras."
    ],
    "comment": "Correcta: a. El síndrome femoropatelar o rotuliano se caracteriza por gonalgia anterior localizada detrás y en los bordes de la rótula, que empeora típicamente al subir y, de modo muy característico, sobre todo al bajar escaleras o pendientes (mayor carga compresiva patelofemoral) y tras estar sentado con la rodilla flexionada. La condromalacia rotuliana sí es una causa frecuente de síndrome rotuliano y el choque rotuliano solo indica derrame articular inespecífico (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 30,
    "id": 221,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Patología de rodilla y gonartrosis",
    "question": "Las afecciones de la rodilla constituyen una de las principales causas de consulta médica, tanto en Atención Primaria como en Atención Especializada, así como una importante limitación funcional del paciente al trastornar la marcha.\n\nEn relación al Síndrome Meniscal:",
    "options": [
      "a. En las lesiones agudas, la etiología post traumática más frecuente se da por hiperflexión de la rodilla con traumatismo anterior.",
      "b. En las lesiones agudas, la etiología postraumática más frecuente se da por extensión de la rodilla, en combinación con rotación forzada y el pie fijo en el suelo.",
      "c. En las lesiones agudas postraumáticas, el menisco externo se lesiona de 6 a 8 veces más que el interno.",
      "d. Tanto sea agudo o crónico, se caracteriza por la ausencia de afectación de la movilidad activa de la articulación"
    ],
    "answer": [
      "b. En las lesiones agudas, la etiología postraumática más frecuente se da por extensión de la rodilla, en combinación con rotación forzada y el pie fijo en el suelo."
    ],
    "comment": "Correcta: b. El mecanismo clásico de lesión meniscal traumática aguda ocurre al realizar un giro o rotación forzada sobre la rodilla en semiflexión/extensión con el pie fijo apoyado en el suelo (frecuente en deportes como fútbol o básquetbol). El menisco interno se lesiona con mucha mayor frecuencia que el externo por su menor movilidad y fijación capsular, y suele provocar bloqueo o limitación dolorosa de la extensión (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 31,
    "id": 222,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Dolor (semiología, dimensiones y dolor crónico)",
    "question": "María, 17 años, procedente de Montevideo, ingresa a emergencia, valorado por el médico de guardia la paciente refiere dolor de base 4 o 5/10 (EVA) y aumenta a 10/10 (EVA). El dolor inició hace más de 12 horas, no calma con AINES. Es acá, “señala fosa ilíaca derecha” La paciente en las últimas doce horas agregó náuseas, vómitos y calambres a nivel abdominal. “El dolor es en esta zona (abdomen), a veces me viene con más fuerza cuando camino, es desesperante Dr., muy, muy doloroso, no puedo evitar llorar del dolor”.\n\nCon los datos de la historia, identifica las características del Dolor que presenta María:",
    "options": [
      "a. Agudo, tipo cólico, somático",
      "b. Crónico, tipo puntada, visceral",
      "c. Agudo, tipo quemazón, neuropático",
      "d. Agudo, tipo puntada, periférico"
    ],
    "answer": [
      "a. Agudo, tipo cólico, somático"
    ],
    "comment": "Correcta: a. El dolor es agudo (>12 horas de evolución), presenta componente cólico («calambres a nivel abdominal») y características somáticas/parietales claras: la paciente lo localiza con precisión señalando la fosa ilíaca derecha y refiere que se intensifica al caminar (irritación peritoneal parietal, típico de apendicitis aguda). No es crónico ni neuropático (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 32,
    "id": 223,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Dolor (semiología, dimensiones y dolor crónico)",
    "question": "María, 17 años, ingresa a emergencia por dolor abdominal intenso en fosa ilíaca derecha. Refiere: “es desesperante Dr., muy, muy doloroso, no puedo evitar llorar del dolor”.\n\nIdentifica en la viñeta según Melzack y Casey (1986) la categoría que describe la paciente en su discurso y que corresponde a la experiencia de dolor:",
    "options": [
      "a. Sensitiva",
      "b. Motivacional -afectiva",
      "c. Cognitiva – evaluativa",
      "d. Sensorial -discriminativa"
    ],
    "answer": [
      "b. Motivacional -afectiva"
    ],
    "comment": "Correcta: b. En el modelo tridimensional del dolor de Melzack y Casey, la dimensión motivacional-afectiva refleja la cualidad displacentera, el sufrimiento emocional, la desesperación y la respuesta conductual de angustia o huida («es desesperante Dr., no puedo evitar llorar del dolor»). La dimensión sensorial-discriminativa informa localización, duración e intensidad física, y la cognitiva-evaluativa refiere a la valoración, significado y creencias sobre el dolor (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 33,
    "id": 224,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Adherencia terapéutica",
    "question": "Establece el factor que favorece en la adherencia terapéutica según la OMS:",
    "options": [
      "a. Enfermedad de lenta evolución",
      "b. Enfermedad de alta complejidad",
      "c. Enfermedad con presencia de síntomas",
      "d. Enfermedad con ausencia de síntomas"
    ],
    "answer": [
      "c. Enfermedad con presencia de síntomas"
    ],
    "comment": "Correcta: c. Dentro de los factores relacionados con la enfermedad descritos por la OMS, la presencia de síntomas evidentes que generan malestar al paciente (y mejoran con el tratamiento) favorece significativamente la adherencia terapéutica. Por el contrario, las enfermedades crónicas asintomáticas (como HTA o dislipemia), de evolución lenta o con regímenes terapéuticos complejos suelen asociarse a menor adherencia (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 34,
    "id": 225,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Psicoprofilaxis y ansiedad posquirúrgica",
    "question": "La intervención preoperatoria precoz y planificada por el equipo médico recomendada por la bibliografía se centra en tres áreas:",
    "options": [
      "a. psicoterapéutica, cognitivista, psicoanalítica",
      "b. farmacológica, cognitivista, psicoanalítica",
      "c. psicoterapéutica, educativa, farmacológica",
      "d. educativas, farmacológicas, psiquiátrica"
    ],
    "answer": [
      "c. psicoterapéutica, educativa, farmacológica"
    ],
    "comment": "Correcta: c. La psicoprofilaxis quirúrgica (intervención preoperatoria integral para reducir la ansiedad y mejorar la recuperación posoperatoria) se estructura clásicamente en tres áreas complementarias: el área educativa (información clara y ajustada sobre el procedimiento y la recuperación), el área psicoterapéutica (contención emocional, elaboración de miedos, técnicas de relajación) y el área farmacológica cuando está indicada (premedicación ansiolítica/analgésica) (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 35,
    "id": 226,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "Identifica el objetivo de la entrevista motivacional en los pacientes hospitalarios:",
    "options": [
      "a. Brindar información para lograr cambios en la etapa de pre contemplación",
      "b. Motivar a los pacientes crónicos a cambiar conductas y estilos de vida",
      "c. Motivar a los pacientes que tienen trastornos en el ánimo para cambiar conductas",
      "d. Incentivar la ambivalencia y la motivación en la etapa de determinación."
    ],
    "answer": [
      "b. Motivar a los pacientes crónicos a cambiar conductas y estilos de vida"
    ],
    "comment": "Correcta: b. La entrevista motivacional es una herramienta clínica centrada en el paciente orientada principalmente a promover y fortalecer la motivación intrínseca para el cambio de conductas de riesgo y estilos de vida en pacientes con enfermedades crónicas (adherencia, alimentación, actividad física, cesación tabáquica). No se limita a brindar información ni a incentivar la ambivalencia en determinación (etapa en la que ya se definió actuar) (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 36,
    "id": 227,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "El pasaje de una etapa a la otra de la vida familiar puede ser potencialmente generador de estrés en dicho grupo. ¿Cómo se denomina esta secuencia de fases que se da con el transcurso del tiempo en una familia?",
    "options": [
      "a. Estructura familiar",
      "b. Organización familiar",
      "c. Ciclo vital familiar",
      "d. Funcionalidad familiar"
    ],
    "answer": [
      "c. Ciclo vital familiar"
    ],
    "comment": "Correcta: c. El ciclo vital familiar (CVF) designa la secuencia evolutiva previsible de etapas y transiciones que atraviesa una familia a lo largo del tiempo (formación de pareja, crianza, hijos escolares, adolescencia, desprendimiento/nido vacío, vejez), cuyos pasajes implican crisis normativas potencialmente estresantes que exigen reacomodamiento de roles y límites (a, b y d refieren a dimensiones estructurales o funcionales sincrónicas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 37,
    "id": 228,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "¿A qué hacen referencia los vínculos amalgamados en una familia?",
    "options": [
      "a. Relacionamiento impermeable con límites rígidos.",
      "b. Relacionamiento dependiente y límites difusos.",
      "c. Relacionamiento consolidado y límites claros.",
      "d. Relacionamiento simbiótico y límites inexistentes."
    ],
    "answer": [
      "b. Relacionamiento dependiente y límites difusos."
    ],
    "comment": "Correcta: b. Según la terapia familiar estructural de Salvador Minuchin, las familias con vínculos amalgamados (aglutinadas) presentan límites internos difusos o excesivamente permeables y un alto grado de sobreimplicación emocional y dependencia mutua, lo que dificulta la diferenciación y autonomía individual de sus miembros. Los límites rígidos corresponden a familias desligadas, y los límites claros a un funcionamiento saludable (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 38,
    "id": 229,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Migración y salud mental",
    "question": "José Antonio (36 años) y María Teresa (33 años) son procedentes de Venezuela. Actualmente José Antonio trabaja de repartidor en una cadena de delivery y María Teresa trabaja en un salón de belleza. Él es ingeniero químico y ella contadora. En su país de origen trabajaban en importantes empresas. Ambos fueron desvinculados de sus puestos laborales. Al comienzo vendieron su casa y auto para solventar los gastos. Al ver que la situación económica y política de su país seguía de la misma forma, decidieron migrar hacia Uruguay (hace tres meses). En los procesos migratorios se toman en consideración siete duelos. Según los datos visualizados en la viñeta ¿cuál de los siguientes duelos podría estar atravesando José Antonio y María Teresa?",
    "options": [
      "a. Lengua y tradiciones.",
      "b. Estatus social",
      "c. Cultura y rituales.",
      "d. Familia y amigos."
    ],
    "answer": [
      "b. Estatus social"
    ],
    "comment": "Correcta: b. Dentro de los siete duelos de la migración descritos por Joseba Achotegui (familia y amigos, lengua, cultura, tierra, estatus social, contacto con el grupo nacional/étnico y riesgos físicos), los datos explícitos de la viñeta destacan la pérdida de su nivel socioeconómico y profesional: siendo ingeniero químico y contadora en empresas importantes, debieron vender sus bienes y desempeñarse como repartidor y en un salón de belleza, lo que refleja directamente el duelo por el estatus social (a, c y d no están descritos como eje central en la viñeta).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 39,
    "id": 230,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Violencia basada en género y doméstica",
    "question": "Ante una situación de violencia de bajo riesgo detectada en policlínica, ¿cuál es el procedimiento que deben realizar los profesionales de la salud?",
    "options": [
      "a. Realizar la denuncia policial o judicial, según el caso",
      "b. Comenzar el abordaje a corto plazo en cualquier caso",
      "c. Derivar el caso a Equipo de Referencia para su evaluación",
      "d. Persuadir a la víctima de realizar la denuncia correspondiente"
    ],
    "answer": [
      "b. Comenzar el abordaje a corto plazo en cualquier caso"
    ],
    "comment": "Correcta: b. De acuerdo con el protocolo nacional del MSP para el abordaje de situaciones de violencia doméstica en el primer nivel de atención, cuando la valoración inicial determina un riesgo bajo en una persona adulta, el profesional/equipo de policlínica comienza el abordaje y seguimiento a corto plazo dentro del propio primer nivel (brindando escucha, apoyo de primera línea y plan de seguridad), reservando la derivación al Equipo de Referencia en Violencia Basada en Género para casos de riesgo moderado, alto o mayor complejidad, y respetando la autonomía de la mujer adulta respecto a la denuncia (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 40,
    "id": 231,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Violencia basada en género y doméstica",
    "question": "De acuerdo a la “Segunda Encuesta Nacional de Prevalencia sobre Violencia Basada en Género y Generaciones” (2019), ¿cuál es el tipo de violencia más frecuente declarado por las mujeres?",
    "options": [
      "a. Sexual",
      "b. Laboral",
      "c. Obstétrica",
      "d. Familiar"
    ],
    "answer": [
      "a. Sexual"
    ],
    "comment": "Correcta: a. Según los resultados de la Segunda Encuesta Nacional de Prevalencia sobre Violencia Basada en Género y Generaciones (Uruguay, 2019) analizados en la cursada, dentro de las categorías comparadas en la pregunta, la violencia sexual (incluyendo acoso y agresiones sexuales en espacios públicos y privados a lo largo de la vida) presenta mayor frecuencia declarada que las violencias específicas en los ámbitos laboral, obstétrico o familiar (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2022"
  },
  {
    "numb": 1,
    "id": 232,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Agudeza visual, Snellen y ambliopía",
    "question": "VIÑETA I: 26 años, sexo masculino. Sin controles en salud. Concurre a consulta por cefalea frontal frecuente. La médica que lo ve utiliza la cartilla de Snellen para evaluar su agudeza visual. En ojo derecho ve correctamente 3 de las 12 líneas, y en ojo izquierdo logra nombrar los números de todas las líneas. No presenta otras alteraciones al examen físico ocular ni dolor ocular. AEA: No figuran registros en la Historia clínica de medición de agudeza visual al paciente, y él no recuerda que se lo hayan hecho. Siempre vió peor del ojo derecho, nunca le indicaron lentes.\n\nEn cuanto a la conducta a tomarse en esta consulta:",
    "options": [
      "a. Solicita consulta con oftalmología en los próximos meses",
      "b. Solicita consulta priorizada con oftalmología",
      "c. Solicita consulta en emergencia para descartar glaucoma agudo.",
      "d. Solicita consulta en emergencia por sospecha de queratitis"
    ],
    "answer": [
      "b. Solicita consulta priorizada con oftalmología"
    ],
    "comment": "Correcta: b. El paciente presenta una marcada disminución unilateral de la agudeza visual en ojo derecho (3/12 líneas vs 12/12 en ojo izquierdo) asociada a cefalea frontal, sin dolor ocular, ojo rojo ni signos de alarma de urgencia oftalmológica (glaucoma agudo o queratitis). Por ello no requiere derivación a emergencia, pero sí una interconsulta priorizada con oftalmología en lugar de diferirla varios meses (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 2,
    "id": 233,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Agudeza visual, Snellen y ambliopía",
    "question": "VIÑETA I: 26 años, sexo masculino. Sin controles en salud. Concurre a consulta por cefalea frontal frecuente. La médica que lo ve utiliza la cartilla de Snellen para evaluar su agudeza visual. En ojo derecho ve correctamente 3 de las 12 líneas, y en ojo izquierdo logra nombrar los números de todas las líneas. No presenta otras alteraciones al examen físico ocular ni dolor ocular. AEA: No figuran registros en la Historia clínica de medición de agudeza visual al paciente, y él no recuerda que se lo hayan hecho. Siempre vió peor del ojo derecho, nunca le indicaron lentes.\n\nLuego de la exploración de la agudeza visual, la médica concluye que el paciente tiene riesgo de ambliopía. Con respecto a la Ambliopía, señale la opción correcta:",
    "options": [
      "a. Es la falta de desarrollo de la agudeza visual en un ojo que no presenta otras patologías.",
      "b. El tratamiento es con la oclusión del ojo afectado mediante parche.",
      "c. Se diagnostica con la realización del fondo de ojo.",
      "d. Es una patología difícil de prevenir."
    ],
    "answer": [
      "a. Es la falta de desarrollo de la agudeza visual en un ojo que no presenta otras patologías."
    ],
    "comment": "Correcta: a. La ambliopía («ojo perezoso») se define como la reducción unilateral (o rara vez bilateral) de la mejor agudeza visual corregida debido a un desarrollo visual cortical anormal durante la infancia, en ausencia de patología orgánica ocular estructural que la explique. Su tratamiento clásico consiste en ocluir el ojo sano (no el afectado) para estimular al ambliope, se diagnostica mediante agudeza visual y refracción (no por fondo de ojo) y es altamente prevenible mediante tamizaje visual infantil temprano (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 3,
    "id": 234,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Agudeza visual, Snellen y ambliopía",
    "question": "¿Qué distancia debe haber entre la persona y la cartilla de Snellen para una adecuada aplicación?",
    "options": [
      "a. 2 metros",
      "b. 3,5 metros",
      "c. 4 metros",
      "d. 5 a 6 metros"
    ],
    "answer": [
      "d. 5 a 6 metros"
    ],
    "comment": "Correcta: d. La cartilla estándar de Snellen está calibrada para aplicarse a una distancia de 6 metros (20 pies), aceptándose entre 5 y 6 metros para que los rayos luminosos lleguen prácticamente paralelos y el ojo no requiera acomodación. Distancias menores sin cartillas adaptadas invalidan las fracciones de referencia (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 4,
    "id": 235,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Agudeza visual, Snellen y ambliopía",
    "question": "¿Cuál de estos criterios justifica la solicitud de interconsulta con oftalmología luego de valorar la agudeza visual con la cartilla de Snellen?",
    "options": [
      "a. Si no logra nombrar 2 de los 6 números de una línea",
      "b. Si no logra nombrar 4 de los 6 números de la última línea",
      "c. Una diferencia de 1 línea entre ambos ojos",
      "d. Una diferencia de 2 líneas entre la visión de ambos ojos"
    ],
    "answer": [
      "d. Una diferencia de 2 líneas entre la visión de ambos ojos"
    ],
    "comment": "Correcta: d. Una asimetría o diferencia de 2 o más líneas en la agudeza visual entre ambos ojos en la cartilla de Snellen constituye un criterio clínico de derivación a oftalmología por sospecha de anisometropía o ambliopía. Una diferencia de 1 línea puede ser fisiológica o por variación mínima, y una línea se considera leída si falla menos de la mitad de los optotipos (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 5,
    "id": 236,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Tamizaje de cáncer de cuello uterino y mama",
    "question": "VIÑETA II: Ana, 28 años, sana. Concurre con su médica de referencia a solicitar resultado de Colpocitología oncológica. Papanicolaou que informa: Muestra satisfactoria y negativa para malignidad. Trichomonas Vaginalis en extendido. En pareja estable con Luis desde hace 2 años, relaciones sexuales sin método de barrera.\n\nEn relación a la indicación del Papanicolaou, en nuestro país:",
    "options": [
      "a. Se recomienda el inicio del tamizaje a los 21 años.",
      "b. Se recomienda el inicio del tamizaje a los 18 años.",
      "c. Se recomienda el inicio del tamizaje a los 15 años.",
      "d. Se recomienda el inicio del tamizaje una vez iniciada las relaciones sexuales, independientemente de la edad."
    ],
    "answer": [
      "a. Se recomienda el inicio del tamizaje a los 21 años."
    ],
    "comment": "Correcta: a. Según las guías nacionales del MSP vigentes al momento del examen (2023), el tamizaje de cáncer de cuello uterino mediante colpocitología oncológica (Papanicolaou) se recomendaba iniciar a los 21 años (independientemente de la edad de inicio de las relaciones sexuales), evitando el sobrediagnóstico y sobretratamiento de lesiones transitorias de VPH en adolescentes y menores de 21 años (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 6,
    "id": 237,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA II: Ana, 28 años, sana. Concurre con su médica de referencia a solicitar resultado de Colpocitología oncológica. Papanicolaou que informa: Muestra satisfactoria y negativa para malignidad. Trichomonas Vaginalis en extendido. En pareja estable con Luis desde hace 2 años, relaciones sexuales sin método de barrera.\n\nEn relación a la Trichomonas Vaginalis:",
    "options": [
      "a. Entre el 70% y 85% de las personas infectadas son asintomáticas.",
      "b. En la mujer la sintomatología más frecuente es el dolor pélvico crónico.",
      "c. Se caracteriza por la presencia de flujo blanco, con aspecto de leche cortada y prurito vulvar.",
      "d. Es una infección de tracto genital bajo producida por una bacteria anaerobia."
    ],
    "answer": [
      "a. Entre el 70% y 85% de las personas infectadas son asintomáticas."
    ],
    "comment": "Correcta: a. La tricomoniasis (causada por el protozoo flagelado Trichomonas vaginalis) cursa de forma asintomática en un 70% a 85% de las personas infectadas, especialmente en varones, lo que facilita su transmisión sostenida. Cuando es sintomática en la mujer produce flujo amarillo-verdoso espumoso y maloliente con irritación vulvovaginal (no flujo blanco grumoso en «leche cortada», típico de Candida, ni dolor pélvico crónico), y no es una bacteria anaerobia (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 7,
    "id": 238,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA II: Ana, 28 años, sana. Concurre con su médica de referencia a solicitar resultado de Colpocitología oncológica. Papanicolaou que informa: Muestra satisfactoria y negativa para malignidad. Trichomonas Vaginalis en extendido. En pareja estable con Luis desde hace 2 años, relaciones sexuales sin método de barrera.\n\n¿Qué tratamiento le indicaría a Ana?",
    "options": [
      "a. Azitromicina 1 gr v/o, dosis única.",
      "b. Metronidazol 2 grs v/o, dosis única.",
      "c. Metronidazol 500 mg + Ketoconazol 400 mg óvulos 1 por día por 7 días.",
      "d. Ketoconazol 400 mg óvulos 1 por día por 7 días."
    ],
    "answer": [
      "b. Metronidazol 2 grs v/o, dosis única."
    ],
    "comment": "Correcta: b. El tratamiento de elección para la infección por Trichomonas vaginalis es el metronidazol por vía oral (esquema clásico de 2 g en dosis única o 500 mg cada 12 h por 7 días), ya que los nitroimidazoles tópicos en óvulos presentan baja tasa de curación al no erradicar el reservorio uretral/glandular. La azitromicina cubre Chlamydia y el ketoconazol es un antifúngico sin actividad frente a Trichomonas (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 8,
    "id": 239,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Sífilis, tricomoniasis e ITS",
    "question": "VIÑETA II: Ana, 28 años, sana. Concurre con su médica de referencia a solicitar resultado de Colpocitología oncológica. Papanicolaou que informa: Muestra satisfactoria y negativa para malignidad. Trichomonas Vaginalis en extendido. En pareja estable con Luis desde hace 2 años, relaciones sexuales sin método de barrera.\n\n¿Qué otras intervenciones Ud. realizaría en esta consulta?:",
    "options": [
      "a. Realiza la notificación obligatoria al Ministerio de Salud.",
      "b. Solicita serología para ITS a ambos miembros de la pareja e indica tratamiento a Luis",
      "c. Explica la importancia de la correcta higiene vulvo – vaginal previo a la realización del Papanicolaou.",
      "d. Explica la importancia de solicitar Colposcopia para descartar otras lesiones."
    ],
    "answer": [
      "b. Solicita serología para ITS a ambos miembros de la pareja e indica tratamiento a Luis"
    ],
    "comment": "Correcta: b. Al tratarse de una infección de transmisión sexual (ITS), es fundamental tratar de forma simultánea a la pareja sexual (Luis, con metronidazol 2 g v/o dosis única) aunque esté asintomático para evitar la reinfección, y ofrecer tamizaje serológico de otras ITS (VIH, sífilis, hepatitis B) a ambos miembros de la pareja junto con consejería sobre uso de preservativo. No requiere notificación obligatoria ni colposcopía ante un PAP negativo para malignidad (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 9,
    "id": 240,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Tromboflebitis superficial",
    "question": "VIÑETA III: Mujer de 55 años, docente de enseñanza secundaria. Sedentaria, sin otro AP a destacar. MC: Dolor en MID. Desde hace menos de una semana y en forma progresiva nota dolor en cara interna de la pierna sobre trayecto venoso y agrega rubor y calor en igual topografía. Niega fiebre ni exudado. Relata historia de edema y pesantez al final del día de ambas piernas que mejoran en la mañana. Al examen sin fiebre, se objetiva zona eritematosa y caliente sobre trayecto venoso, no tumoración ni lesiones ulceradas. No se visualizan otros trayectos venosos dilatados ni cambios tróficos en ambos mmii. Edema perimaleolar en ambos tobillos.\n\n¿Qué diagnóstico haría del episodio que motiva la consulta?",
    "options": [
      "a. Insuficiencia venosa de ambos miembros inferiores.",
      "b. Arteriopatía obstructiva crónica.",
      "c. Tromboflebitis.",
      "d. Trombosis Venosa Profunda (TVP)."
    ],
    "answer": [
      "c. Tromboflebitis."
    ],
    "comment": "Correcta: c. El dolor localizado, eritema (rubor) y calor siguiendo un trayecto venoso superficial en la cara interna de la pierna de menos de una semana de evolución, sin fiebre ni signos de afectación profunda unilateral (el edema perimaleolar es bilateral y vespertino por insuficiencia venosa crónica subyacente), caracteriza a una tromboflebitis superficial. No corresponde a arteriopatía obstructiva ni a TVP como diagnóstico primario del cordón inflamatorio superficial (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 10,
    "id": 241,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Tromboflebitis superficial",
    "question": "VIÑETA III: Mujer de 55 años, docente de enseñanza secundaria. Sedentaria, sin otro AP a destacar. MC: Dolor en MID. Desde hace menos de una semana y en forma progresiva nota dolor en cara interna de la pierna sobre trayecto venoso y agrega rubor y calor en igual topografía. Niega fiebre ni exudado. Relata historia de edema y pesantez al final del día de ambas piernas que mejoran en la mañana. Al examen sin fiebre, se objetiva zona eritematosa y caliente sobre trayecto venoso, no tumoración ni lesiones ulceradas. No se visualizan otros trayectos venosos dilatados ni cambios tróficos en ambos mmii. Edema perimaleolar en ambos tobillos.\n\n¿Son necesarios estudios paraclínicos para confirmar el diagnóstico?",
    "options": [
      "a. Sí, ecodoppler venoso de miembros inferiores.",
      "b. No, el diagnóstico es clínico.",
      "c. Sí, Hemograma con leucocitosis",
      "d. Sí, Ecodoppler arterial de miembros inferiores."
    ],
    "answer": [
      "b. No, el diagnóstico es clínico."
    ],
    "comment": "Correcta: b. El diagnóstico de la tromboflebitis superficial localizada y no complicada en pierna es eminentemente clínico, basado en el hallazgo del cordón venoso indurado, eritematoso, caliente y doloroso. El eco-Doppler venoso se reserva si existe sospecha de extensión hacia el cayado safeno-femoral/poplíteo o dudas diagnósticas de TVP concomitante (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 11,
    "id": 242,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Tromboflebitis superficial",
    "question": "VIÑETA III: Mujer de 55 años, docente de enseñanza secundaria. Sedentaria, sin otro AP a destacar. MC: Dolor en MID. Desde hace menos de una semana y en forma progresiva nota dolor en cara interna de la pierna sobre trayecto venoso y agrega rubor y calor en igual topografía. Niega fiebre ni exudado. Relata historia de edema y pesantez al final del día de ambas piernas que mejoran en la mañana. Al examen sin fiebre, se objetiva zona eritematosa y caliente sobre trayecto venoso, no tumoración ni lesiones ulceradas. No se visualizan otros trayectos venosos dilatados ni cambios tróficos en ambos mmii. Edema perimaleolar en ambos tobillos.\n\n¿Qué tratamiento tiene indicado?",
    "options": [
      "a. Elevar el miembro inferior, AINEs y calor local.",
      "b. Calor local, AAS 100 mg v/o día y caminar 30 minutos por día.",
      "c. Cefradina 500 mg v/o cada 8 horas por 7 días.",
      "d. Compresión elástica por 48 horas."
    ],
    "answer": [
      "a. Elevar el miembro inferior, AINEs y calor local."
    ],
    "comment": "Correcta: a. El tratamiento inicial de la tromboflebitis superficial localizada es sintomático y antiinflamatorio: elevación del miembro inferior, analgésicos/AINEs (orales o tópicos) y aplicación de calor húmedo local. Al tratarse de un fenómeno inflamatorio-trombótico estéril y no una celulitis infecciosa, no están indicados los antibióticos como la cefradina, ni el AAS en dosis antiagregantes es el tratamiento de elección (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 12,
    "id": 243,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Patología de rodilla y gonartrosis",
    "question": "VIÑETA IV: Mujer de 63 años, jubilada, con AP de HTA en tratamiento farmacológico con Losartán 50 mg/día con buen control de sus cifras habituales. Concurre por gonalgia derecha de más de un año de evolución, de aparición insidiosa y evolución lentamente progresiva. El dolor es en toda la rodilla, en ocasiones siente “puntadas” en la cara interna y anterior, sin irradiaciones. En cuanto a la intensidad, habitualmente es de 4/10, lo que no le impide continuar con sus tareas habituales, pero en algunos episodios ha sido de 9/10. En esos momentos hace reposo y utiliza ibuprofeno 400 o 600 mg que le calma parcialmente. En el día de hoy el dolor es de 8/10, refiere que en el día de ayer fue un poco más intenso, por lo que utilizó un comprimido de ibuprofeno de 600 mg. Al examen: PA 130/80 IMC 31. A la inspección se observa una asimetría entre ambas rodillas a expensas de una tumefacción de la rodilla derecha. A la palpación se constata calor local, sin rubor ni lesiones de piel, y dolor a la palpación de interlínea articular interna. Signo del cepillo positivo y choque rotuliano negativo. En la movilidad se observa una disminución en la flexión de pierna derecha, con dolor y crujidos en la flexo-extensión pasiva.\n\n¿Cuál es su diagnóstico presuntivo?",
    "options": [
      "a. Lesión meniscal, dada la disminución en la flexión de pierna y el tipo de dolor.",
      "b. Artrosis severa bilateral de rodilla, dada la edad y el IMC de la paciente.",
      "c. Osteoartritis o gonartrosis derecha, por las características clínicas y epidemiológicas.",
      "d. Artritis de rodilla, dados los hallazgos en el examen físico y los AP."
    ],
    "answer": [
      "c. Osteoartritis o gonartrosis derecha, por las características clínicas y epidemiológicas."
    ],
    "comment": "Correcta: c. Mujer de 63 años con obesidad (IMC 31), gonalgia derecha crónica (>1 año) de inicio insidioso y curso progresivo, dolor mecánico de interlínea interna, signo del cepillo positivo y crepitación («crujidos») a la flexo-extensión sin derrame significativo ni signos infecciosos: presentación típica de osteoartritis o gonartrosis derecha. (Nota: en la grilla docente original figura circulada la opción a junto a una marca en c, pero la presentación clínica crónica, el signo del cepillo y el estudio radiográfico de la pregunta 13 confirman inequívocamente gonartrosis derecha).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 13,
    "id": 244,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Patología de rodilla y gonartrosis",
    "question": "VIÑETA IV: Mujer de 63 años, jubilada, con AP de HTA en tratamiento farmacológico con Losartán 50 mg/día con buen control de sus cifras habituales. Concurre por gonalgia derecha de más de un año de evolución, de aparición insidiosa y evolución lentamente progresiva. El dolor es en toda la rodilla, en ocasiones siente “puntadas” en la cara interna y anterior, sin irradiaciones. En cuanto a la intensidad, habitualmente es de 4/10, lo que no le impide continuar con sus tareas habituales, pero en algunos episodios ha sido de 9/10. En esos momentos hace reposo y utiliza ibuprofeno 400 o 600 mg que le calma parcialmente. En el día de hoy el dolor es de 8/10, refiere que en el día de ayer fue un poco más intenso, por lo que utilizó un comprimido de ibuprofeno de 600 mg. Al examen: PA 130/80 IMC 31. A la inspección se observa una asimetría entre ambas rodillas a expensas de una tumefacción de la rodilla derecha. A la palpación se constata calor local, sin rubor ni lesiones de piel, y dolor a la palpación de interlínea articular interna. Signo del cepillo positivo y choque rotuliano negativo. En la movilidad se observa una disminución en la flexión de pierna derecha, con dolor y crujidos en la flexo-extensión pasiva.\n\n¿Qué estudio paraclínico solicitaría para confirmar su diagnóstico?",
    "options": [
      "a. TC de rodilla derecha para descartar lesiones y valorar la densidad ósea.",
      "b. RNM de rodilla derecha para valorar mejor las partes blandas que no se ven en otros estudios imagenológicos.",
      "c. Ecografía de rodilla derecha, dado que es un estudio sencillo, no invasivo y costo/efectivo.",
      "d. RX de ambas rodillas frente y perfil, ya que nos sirve para comparar y completar el diagnóstico."
    ],
    "answer": [
      "d. RX de ambas rodillas frente y perfil, ya que nos sirve para comparar y completar el diagnóstico."
    ],
    "comment": "Correcta: d. El estudio imagenológico inicial de elección para confirmar la gonartrosis es la radiografía simple de ambas rodillas (frente en carga y perfil), que permite valorar los signos clásicos (pinzamiento del espacio articular, osteofitos, esclerosis subcondral y geodas) y comparar con la rodilla contralateral. La TC, RNM o ecografía no están indicadas como primer estudio en la artrosis típica no complicada (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 14,
    "id": 245,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Patología de rodilla y gonartrosis",
    "question": "VIÑETA IV: Mujer de 63 años, jubilada, con AP de HTA en tratamiento farmacológico con Losartán 50 mg/día con buen control de sus cifras habituales. Concurre por gonalgia derecha de más de un año de evolución, de aparición insidiosa y evolución lentamente progresiva. El dolor es en toda la rodilla, en ocasiones siente “puntadas” en la cara interna y anterior, sin irradiaciones. En cuanto a la intensidad, habitualmente es de 4/10, lo que no le impide continuar con sus tareas habituales, pero en algunos episodios ha sido de 9/10. En esos momentos hace reposo y utiliza ibuprofeno 400 o 600 mg que le calma parcialmente. En el día de hoy el dolor es de 8/10, refiere que en el día de ayer fue un poco más intenso, por lo que utilizó un comprimido de ibuprofeno de 600 mg. Al examen: PA 130/80 IMC 31. A la inspección se observa una asimetría entre ambas rodillas a expensas de una tumefacción de la rodilla derecha. A la palpación se constata calor local, sin rubor ni lesiones de piel, y dolor a la palpación de interlínea articular interna. Signo del cepillo positivo y choque rotuliano negativo. En la movilidad se observa una disminución en la flexión de pierna derecha, con dolor y crujidos en la flexo-extensión pasiva.\n\n¿Qué tratamiento le indicaría a la paciente en la consulta de hoy?",
    "options": [
      "a. Ibuprofeno 600 mg v/o cada 8 hs por 1 semana dado que ya lo ha utilizado con buena tolerancia y respuesta, aunque no con la posología adecuada.",
      "b. Reposo en domicilio, pierna en alto, calor local y paracetamol 500 mg v/o si dolor.",
      "c. Ketoprofeno 100 mg v/o cada 8 hs por 15 días y repetir en cada nuevo episodio doloroso.",
      "d. Iniciar fármacos antiartrósicos, como colágeno u otro, que han probado retrasar el proceso degenerativo del cartílago."
    ],
    "answer": [
      "a. Ibuprofeno 600 mg v/o cada 8 hs por 1 semana dado que ya lo ha utilizado con buena tolerancia y respuesta, aunque no con la posología adecuada."
    ],
    "comment": "Correcta: a. Ante un empuje doloroso agudo (8/10) con calor local en una paciente sin contraindicaciones que ya ha tolerado bien el ibuprofeno pero lo tomó de forma aislada e insuficiente, se indica pauta reglada corta (ibuprofeno 600 mg v/o c/8h por 7 días) junto con medidas no farmacológicas (descenso de peso, ejercicio adaptado). Los ciclos prolongados de ketoprofeno aumentan el riesgo renal/gástrico (y más con losartán), el reposo estricto empeora la rigidez, y los suplementos de colágeno no han demostrado modificar la progresión estructural (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 15,
    "id": 246,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Patología de rodilla y gonartrosis",
    "question": "VIÑETA IV: Mujer de 63 años, jubilada, con AP de HTA en tratamiento farmacológico con Losartán 50 mg/día con buen control de sus cifras habituales. Concurre por gonalgia derecha de más de un año de evolución, de aparición insidiosa y evolución lentamente progresiva. El dolor es en toda la rodilla, en ocasiones siente “puntadas” en la cara interna y anterior, sin irradiaciones. En cuanto a la intensidad, habitualmente es de 4/10, lo que no le impide continuar con sus tareas habituales, pero en algunos episodios ha sido de 9/10. En esos momentos hace reposo y utiliza ibuprofeno 400 o 600 mg que le calma parcialmente. En el día de hoy el dolor es de 8/10, refiere que en el día de ayer fue un poco más intenso, por lo que utilizó un comprimido de ibuprofeno de 600 mg. Al examen: PA 130/80 IMC 31. A la inspección se observa una asimetría entre ambas rodillas a expensas de una tumefacción de la rodilla derecha. A la palpación se constata calor local, sin rubor ni lesiones de piel, y dolor a la palpación de interlínea articular interna. Signo del cepillo positivo y choque rotuliano negativo. En la movilidad se observa una disminución en la flexión de pierna derecha, con dolor y crujidos en la flexo-extensión pasiva.\n\n¿Con cuál especialista focal le indicaría Interconsulta?",
    "options": [
      "a. Con reumatología para lograr el tratamiento adecuado, dado que se trata de una enfermedad reumática",
      "b. Por ahora no realizaría interconsulta, al menos hasta valorar estudio de imagen solicitado y evolución clínica",
      "c. Con fisiatría para valorar la posibilidad de disminuir el dolor y el riesgo de caídas con el uso de bastón (marcha asistida)",
      "d. Con traumatología, dado que la patología que presenta la paciente es de sanción quirúrgica"
    ],
    "answer": [
      "b. Por ahora no realizaría interconsulta, al menos hasta valorar estudio de imagen solicitado y evolución clínica"
    ],
    "comment": "Correcta: b. La gonartrosis leve a moderada se diagnostica y maneja inicialmente en el primer nivel de atención por el médico de familia. No corresponde derivar de entrada a reumatología ni asumir indicación quirúrgica traumatológica sin valorar previamente las radiografías y la respuesta al tratamiento médico y medidas higiénico-dietéticas (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 16,
    "id": 247,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Neurológico",
    "TEMA": "Cefalea y migraña",
    "question": "VIÑETA V: Mujer, 36 años, vive en Flor de Maroñas, secretaria en empresa de construcción, ciclo básico, vive con 2 hijos y esposo. Refiere ser sana. MC: Cefalea. EA: Comienza hace 24 horas con cefalea tipo pulsátil, hemicráneo izquierdo, intensidad 8/10, sin irradiaciones, empeora al caminar del trabajo a su casa. Por su cuenta tomó ergotamina/ibuprofeno qué la alivió pero no tiene más, se acompaña de náuseas, un episodio de vómito de lo ingerido, hoy en la mañana. Fotofobia y acusofobia. No fiebre, no signología focal neurológica. Niega pródromos. AEA: Episodios similares desde los 20 años, aproximadamente 3 veces al mes, en un principio eran en hemicráneo derecho, siempre toma ergotamina con ibuprofeno ya que es lo único que le calma. AGO: Menarca 12 años, ciclos regulares 5/28, MAC ACO combinados. 2G 2PV sin complicaciones, partos a término, RN sanos.\n\n¿Qué diagnóstico realiza?",
    "options": [
      "a. Cefalea tensional",
      "b. Cefalea tipo migraña",
      "c. Cefalea mixta",
      "d. Cefalea secundaria a uso de ergotamínicos"
    ],
    "answer": [
      "b. Cefalea tipo migraña"
    ],
    "comment": "Correcta: b. Cumple todos los criterios diagnósticos de migraña sin aura: episodios recurrentes desde la juventud (4–72 h de duración), localización unilateral alternante (hemicránea), carácter pulsátil, intensidad moderada a severa (8/10), agravamiento con la actividad física habitual (caminar) y síntomas asociados como náuseas, vómitos, fotofobia y fonofobia/acusofobia (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 17,
    "id": 248,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Neurológico",
    "TEMA": "Cefalea y migraña",
    "question": "VIÑETA V: Mujer, 36 años, vive en Flor de Maroñas, secretaria en empresa de construcción, ciclo básico, vive con 2 hijos y esposo. Refiere ser sana. MC: Cefalea. EA: Comienza hace 24 horas con cefalea tipo pulsátil, hemicráneo izquierdo, intensidad 8/10, sin irradiaciones, empeora al caminar del trabajo a su casa. Por su cuenta tomó ergotamina/ibuprofeno qué la alivió pero no tiene más, se acompaña de náuseas, un episodio de vómito de lo ingerido, hoy en la mañana. Fotofobia y acusofobia. No fiebre, no signología focal neurológica. Niega pródromos. AEA: Episodios similares desde los 20 años, aproximadamente 3 veces al mes, en un principio eran en hemicráneo derecho, siempre toma ergotamina con ibuprofeno ya que es lo único que le calma. AGO: Menarca 12 años, ciclos regulares 5/28, MAC ACO combinados. 2G 2PV sin complicaciones, partos a término, RN sanos.\n\n¿Qué grupo farmacológico elegiría para indicar tratamiento para este episodio?",
    "options": [
      "a. AINES y ergotamínicos",
      "b. AINES y relajantes musculares",
      "c. Triptanos",
      "d. Antiepilépticos"
    ],
    "answer": [
      "a. AINES y ergotamínicos",
      "c. Triptanos"
    ],
    "comment": "Correctas: a y c. En las crisis de migraña moderada a intensa (8/10) con vómitos, los triptanos son el tratamiento específico abortivo de primera elección (en particular por vía subcutánea, nasal o asociados a antieméticos). Asimismo, las combinaciones de AINEs y ergotamínicos también se utilizan en la práctica clínica como tratamiento abortivo agudo (con buena respuesta previa en esta paciente), motivo por el cual la pauta oficial aceptó ambas opciones (b y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 18,
    "id": 249,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Neurológico",
    "TEMA": "Cefalea y migraña",
    "question": "VIÑETA V: Mujer, 36 años, vive en Flor de Maroñas, secretaria en empresa de construcción, ciclo básico, vive con 2 hijos y esposo. Refiere ser sana. MC: Cefalea. EA: Comienza hace 24 horas con cefalea tipo pulsátil, hemicráneo izquierdo, intensidad 8/10, sin irradiaciones, empeora al caminar del trabajo a su casa. Por su cuenta tomó ergotamina/ibuprofeno qué la alivió pero no tiene más, se acompaña de náuseas, un episodio de vómito de lo ingerido, hoy en la mañana. Fotofobia y acusofobia. No fiebre, no signología focal neurológica. Niega pródromos. AEA: Episodios similares desde los 20 años, aproximadamente 3 veces al mes, en un principio eran en hemicráneo derecho, siempre toma ergotamina con ibuprofeno ya que es lo único que le calma. AGO: Menarca 12 años, ciclos regulares 5/28, MAC ACO combinados. 2G 2PV sin complicaciones, partos a término, RN sanos.\n\n¿Cuál considera que es la justificación para indicar tratamiento preventivo?",
    "options": [
      "a. La severidad del dolor",
      "b. Que se acompañe de fotofobia y acusofobia",
      "c. La cantidad de episodios que presenta al mes",
      "d. Que genera incapacidad laboral"
    ],
    "answer": [
      "c. La cantidad de episodios que presenta al mes"
    ],
    "comment": "Correcta: c. La principal indicación clásica para iniciar tratamiento profiláctico (preventivo) en la migraña es la frecuencia elevada de las crisis (3 o más episodios por mes, o ≥4 días de migraña/mes, lo cual además conlleva riesgo de abuso de ergotamínicos/analgésicos). La presencia de fotofobia/sonofobia o la intensidad aislada forman parte del cuadro típico de cada crisis y no definen por sí solas la profilaxis (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 19,
    "id": 250,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Neurológico",
    "TEMA": "Cefalea y migraña",
    "question": "VIÑETA V: Mujer, 36 años, vive en Flor de Maroñas, secretaria en empresa de construcción, ciclo básico, vive con 2 hijos y esposo. Refiere ser sana. MC: Cefalea. EA: Comienza hace 24 horas con cefalea tipo pulsátil, hemicráneo izquierdo, intensidad 8/10, sin irradiaciones, empeora al caminar del trabajo a su casa. Por su cuenta tomó ergotamina/ibuprofeno qué la alivió pero no tiene más, se acompaña de náuseas, un episodio de vómito de lo ingerido, hoy en la mañana. Fotofobia y acusofobia. No fiebre, no signología focal neurológica. Niega pródromos. AEA: Episodios similares desde los 20 años, aproximadamente 3 veces al mes, en un principio eran en hemicráneo derecho, siempre toma ergotamina con ibuprofeno ya que es lo único que le calma. AGO: Menarca 12 años, ciclos regulares 5/28, MAC ACO combinados. 2G 2PV sin complicaciones, partos a término, RN sanos.\n\n¿Qué tratamiento preventivo indicaría?",
    "options": [
      "a. Propranolol 20 mg v/o dia",
      "b. Sertralina 50 mg v/o dia",
      "c. Clonazepam 2 mg v/o en la noche",
      "d. Ketoprofeno 100 mg v/o cada 12 hrs"
    ],
    "answer": [
      "a. Propranolol 20 mg v/o dia"
    ],
    "comment": "Correcta: a. Los betabloqueantes sin actividad simpaticomimética intrínseca como el propranolol son fármacos de primera línea para la profilaxis de la migraña en pacientes jóvenes sin contraindicaciones (como asma o bloqueo AV). Ni los ISRS (sertralina), ni las benzodiacepinas (clonazepam), ni los AINEs diarios (que inducen cefalea por abuso de medicación) están indicados como profilaxis (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 20,
    "id": 251,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA VI: Carmen, sexo femenino, cis género. 67 años. Primaria incompleta. Divorciada, 4 hijos (50, 38, 36 y 28 años). Vive con pareja actual (68 años) e hijo menor. Pensionista, recibe desde los 40 años pensión por invalidez, ocasionalmente cuida personas dependientes, a modo de “changa”. Vecina de Tala. Necesidades básicas satisfechas. Antecedentes personales: Patología degenerativa de columna, dolor crónico, toma AINEs de forma diaria. Infección por VIH, recibe TARV, carga viral indetectable y CD4 > 600/mm³. Serologías hepatitis A, B y C negativas. HTA mal controlada, toma enalapril sólo cuando tiene dolor de cabeza, cifras habituales 140/90, máximas 170/110. Salud Mental: TAG. Consumos: Niega. Inmunizaciones: Dt enero 2015, VN23 mayo 2019, 3 dosis HB en 2019 y 3 dosis en 2020, anti HA 2 dosis 2019, antigripal 2023, 4 dosis anti covid 2021-2022. AF: Madre y 5 hermanos hipertensos, el mayor además diabético en hemodiálisis hace 3 años. EF: IMC 26, PA 150/90. Paraclínica: 5-9-2022 Cr 1,19 FG 51; 5-12-2022 Cr 1,14 FG 53,7; 4-5-2023 Cr 1,26 FG 47,6; 26-6-2023 Cr 1,25 FG 48.\n\nAcerca de los Factores de Riesgo para el desarrollo de Enfermedad Renal Crónica (en adelante ERC) que se evidencian en la historia de Carmen, señale lo correcto:",
    "options": [
      "a. La HTA, la Infección por VIH y la exposición a fármacos nefrotóxicos son factores de riesgo de susceptibilidad para ERC.",
      "b. El sobrepeso que presenta Carmen debe ser abordado y corregido, ya que es un factor de riesgo modificable.",
      "c. El bajo nivel educativo constituye un factor de riesgo para el desarrollo de ERC",
      "d. El hecho de tener un hermano en hemodiálisis crónica y ser una adulta mayor, constituyen factores de riesgo de Inicio para desarrollar ERC."
    ],
    "answer": [
      "c. El bajo nivel educativo constituye un factor de riesgo para el desarrollo de ERC"
    ],
    "comment": "Correcta: c. De acuerdo con la clasificación conceptual de KDOQI de los factores de riesgo para ERC: los factores de susceptibilidad (edad avanzada, antecedentes familiares de ERC, bajo nivel socioeconómico/educativo) aumentan la vulnerabilidad al daño; mientras que los factores de inicio (HTA, diabetes, VIH, fármacos nefrotóxicos como AINEs diarios) inician directamente la lesión renal. Por eso las opciones a y d invierten las categorías, y en la pauta docente la opción c es la correcta.",
    "image": "https://raw.githubusercontent.com/Ezeote/medquizz/refs/heads/main/PRACTICAR/MFYC/1P2023/p20-2023.png",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 21,
    "id": 252,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA VI: Carmen, sexo femenino, cis género. 67 años. Paraclínica: 5-9-2022 Cr 1,19 FG 51 ml/min/1,73m²; 5-12-2022 Cr 1,14 FG 53,7; 4-5-2023 Cr 1,26 FG 47,6; 26-6-2023 Cr 1,25 FG 48.\n\nSe reconocen diferentes estadios que miden la severidad de la ERC, en el caso de Carmen, podemos clasificar su daño renal de acuerdo a la tasa de FG, como:",
    "options": [
      "a. Estadio 0",
      "b. Estadio 2",
      "c. Estadio 3",
      "d. Estadio 4"
    ],
    "answer": [
      "c. Estadio 3"
    ],
    "comment": "Correcta: c. Los valores persistentes de filtrado glomerular entre 47,6 y 53,7 ml/min/1,73 m² durante más de 3 meses ubican a la paciente en el Estadio 3 de la ERC (FG entre 30 y 59 ml/min/1,73 m²; específicamente estadio G3a entre 45 y 59). El estadio 2 corresponde a FG 60–89 y el estadio 4 a FG 15–29 (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 22,
    "id": 253,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA VI: Carmen, 67 años, ERC estadio 3, VIH+ con CD4 > 600. Vacunación: Dt última dosis enero 2015, VN23 (anti Neumococo 23 valente) mayo 2019, 3 dosis HB en 2019 y 3 dosis en 2020, Vacuna anti HA 2 dosis 2019, Antigripal 2023, 4 dosis anti covid 2021-2022.\n\nSobre la vacunación en personas con ERC, y en particular para el caso de Carmen.",
    "options": [
      "a. Tiene todas las vacunas recomendadas, para su edad, sexo y enfermedades crónicas.",
      "b. Para completar las vacunas recomendadas para su edad, sexo y enfermedades crónicas debe recibir VCN13 (anti neumococo 13 valente).",
      "c. Para completar las vacunas recomendadas para su edad, sexo y enfermedades crónicas debe recibir Vacuna antivaricela, anti Sarampión y antimeningococo.",
      "d. Para completar las vacunas recomendadas para su edad, sexo y enfermedades crónicas debe recibir VCN13 y anti varicela."
    ],
    "answer": [
      "a. Tiene todas las vacunas recomendadas, para su edad, sexo y enfermedades crónicas.",
      "b. Para completar las vacunas recomendadas para su edad, sexo y enfermedades crónicas debe recibir VCN13 (anti neumococo 13 valente)."
    ],
    "comment": "Correctas: a y b. En personas con VIH y ERC se indica el esquema secuencial antineumocócico con vacuna conjugada 13-valente (VCN13) y polisacárida 23-valente (VN23); dado que solo figura registrada VN23 en 2019, correspondería completar con VCN13 (opción b), aunque en función de la pauta histórica del MSP que priorizaba VN23 en mayores de 65 años y sus restantes vacunas al día (dT cada 10 años, VHB, VHA, antigripal y COVID-19), la clave docente dio por válidas tanto la opción a como la b (c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 23,
    "id": 254,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "VIÑETA VII: Susana. Mujer cis. 70 años. Secundaria incompleta. Jubilada por discapacidad. Convive con esposo (Walter, 71 años). Villa Española. Motivo de consulta: Angustia casi permanente. Nerviosismo. Ocasionalmente insomnio de conciliación desde hace menos de 2 semanas. (Familiograma: todos sus hijos —José de 45 años en situación de calle y UPD, Mariana de 40 años e hijo de 38 años— viven fuera del hogar).\n\nComo muestra el familiograma, esta familia está en la etapa del Nido Vacío. ¿Qué tarea o cambio familiar suele ser necesario procesar en esta etapa del CVF para que la familia continúe en su desarrollo evolutivo?",
    "options": [
      "a. Integrar un nuevo miembro al sistema.",
      "b. Alterar la flexibilidad de los límites para lograr un equilibrio entre el control y la independencia.",
      "c. Comprometerse con un sistema nuevo",
      "d. Aceptar el cambio generacional de roles, pasar de ser sustento a ser sostenidos."
    ],
    "answer": [
      "d. Aceptar el cambio generacional de roles, pasar de ser sustento a ser sostenidos."
    ],
    "comment": "Correcta: d. En las etapas tardías del ciclo vital familiar (nido vacío y vejez, pareja de 70 y 71 años), la tarea evolutiva central implica renegociar la relación de pareja tras la partida de los hijos y aceptar el cambio generacional de roles (inversión progresiva del rol de cuidado y apoyo frente al envejecimiento). Comprometerse con un nuevo sistema corresponde a la formación de la pareja, integrar un nuevo miembro a la llegada de los hijos, y flexibilizar límites entre control e independencia a la familia con adolescentes (a, b y c incorrectas).",
    "image": "https://raw.githubusercontent.com/Ezeote/medquizz/refs/heads/main/PRACTICAR/MFYC/1P2023/p23-2023.png",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 24,
    "id": 255,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "¿Qué nombre reciben los eventos esperados por medio de los cuales se realiza el pasaje de una fase a la otra del CVF?",
    "options": [
      "a. Sucesos vitales estresantes",
      "b. Crisis paranormativas",
      "c. Crisis normativas",
      "d. Crisis de la edad"
    ],
    "answer": [
      "c. Crisis normativas"
    ],
    "comment": "Correcta: c. Las crisis normativas (o evolutivas) son los procesos de cambio y reestructuración previsibles y esperados que atraviesa toda familia al transitar de una etapa a otra del ciclo vital familiar (matrimonio, nacimiento de hijos, adolescencia, partida de los hijos, jubilación, vejez). Las crisis paranormativas corresponden a eventos inesperados o accidentales (duelos prematuros, divorcios, desempleo súbito) (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 25,
    "id": 256,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA VII: Susana. Mujer cis. 70 años. Secundaria incompleta. Jubilada por discapacidad. Convive con esposo. Villa Española. Motivo de consulta: Angustia casi permanente. Nerviosismo. Ocasionalmente insomnio de conciliación desde hace menos de 2 semanas.\n\n¿Qué estudio de cribado le solicitaría a Susana para el diagnóstico precoz de enfermedades prevalentes, de acuerdo a la etapa vital individual en que se encuentra?",
    "options": [
      "a. Estudio de sangre oculta en materia fecal cada 2 años hasta los 74 años.",
      "b. Colonoscopía cada 3 años hasta los 74 años.",
      "c. Colpocitología oncológica en forma anual hasta los 74 años",
      "d. Mamografía anual hasta los 74 años."
    ],
    "answer": [
      "a. Estudio de sangre oculta en materia fecal cada 2 años hasta los 74 años."
    ],
    "comment": "Correcta: a. Según las guías del MSP de Uruguay, el tamizaje poblacional de cáncer colorrectal en personas de riesgo promedio entre 50 y 74 años se realiza mediante test de sangre oculta en materia fecal (Fecatest/FIT) cada 2 años. La colonoscopía no se indica cada 3 años como cribado inicial de bajo riesgo, y tanto el PAP como la mamografía tienen otros intervalos y límites etarios (69 años) en la normativa nacional (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 26,
    "id": 257,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA VII: Susana. Mujer cis. 70 años. Secundaria incompleta. Jubilada por discapacidad. Convive con esposo. Villa Española. Motivo de consulta: Angustia casi permanente. Nerviosismo. Ocasionalmente insomnio de conciliación desde hace menos de 2 semanas.\n\n¿Qué herramienta utilizaría para la pesquisa de depresión en Susana?",
    "options": [
      "a. Test de Pfeiffer",
      "b. Escala de Yesavage",
      "c. Escala de Bartel",
      "d. Test de Lawton y Brody"
    ],
    "answer": [
      "b. Escala de Yesavage"
    ],
    "comment": "Correcta: b. La Escala de Depresión Geriátrica de Yesavage (GDS) es el instrumento validado de cribado para pesquisar depresión en personas mayores de 65 años. El test de Pfeiffer evalúa deterioro cognitivo, el índice de Barthel evalúa actividades básicas de la vida diaria (ABVD) y la escala de Lawton y Brody evalúa actividades instrumentales (AIVD) (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 27,
    "id": 258,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "En el control integral del adulto mayor es importante tener presente a los síndromes geriátricos. ¿Qué entiende por síndromes geriátricos?",
    "options": [
      "a. Manifestaciones poco frecuentes pero que de estar presentes, son causa importante de morbi - mortalidad en este grupo etario.",
      "b. Conjunto de signos y síntomas difíciles de prevenir en esta población.",
      "c. Conjunto de cuadros clínicos que obedecen a distintas patologías y favorecen la independencia del adulto mayor.",
      "d. Formas de presentación de diferentes patologías, altamente prevalentes y muchas veces prevenibles."
    ],
    "answer": [
      "d. Formas de presentación de diferentes patologías, altamente prevalentes y muchas veces prevenibles."
    ],
    "comment": "Correcta: d. Los síndromes geriátricos (como caídas, inmovilidad, incontinencia, deterioro cognitivo, fragilidad o polifarmacia) son conjuntos de síntomas y signos multifactoriales que constituyen formas de presentación atípica de múltiples enfermedades en la vejez; son altamente prevalentes, impactan negativamente en la autonomía/independencia y en gran medida son prevenibles o modificables (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 28,
    "id": 259,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "Las mujeres que sufren violencia de pareja suelen acudir a los servicios de salud por problemas relacionados con ésta, tanto emocionales como físicos, incluidas las lesiones. Sin embargo, es habitual que las mujeres no hablen sobre la violencia, ya sea por vergüenza, por miedo a ser juzgadas o por temor a su pareja.\n\n¿Qué debe hacer si asiste a una mujer que Ud. sospecha que está sufriendo una situación de Violencia?",
    "options": [
      "a. Debe aprovechar a plantear el tema de la violencia de pareja cuando acude a la consulta acompañada de otra mujer, para que ésta la pueda apoyar.",
      "b. Si decide preguntar a la mujer si sufre algún tipo de violencia, utilice claramente los términos “violencia” o “maltrato”, dado que ayuda a tomar conciencia del problema.",
      "c. Usar algunas frases para introducir el tema de la violencia antes de pasar a hacer preguntas directas, puede ser un buen recurso comunicacional.",
      "d. El apoyo de primera línea comprende tres tareas sencillas que responde al mismo tiempo tanto a las necesidades emocionales como a las necesidades prácticas."
    ],
    "answer": [
      "c. Usar algunas frases para introducir el tema de la violencia antes de pasar a hacer preguntas directas, puede ser un buen recurso comunicacional."
    ],
    "comment": "Correcta: c. De acuerdo con las recomendaciones clínicas de la OMS y el MSP para indagar violencia basada en género ante sospecha clínica, se debe garantizar privacidad absoluta (nunca indagar con acompañantes presentes), evitar etiquetas directas que puedan generar rechazo inicial («violencia» o «maltrato») y utilizar frases introductorias empáticas y normalizadoras antes de formular preguntas directas. Además, el apoyo de primera línea (ANIMA) comprende cinco —no tres— tareas básicas (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 29,
    "id": 260,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "El apoyo de primera línea quizá sea la atención más importante que todo integrante del equipo de salud en cualquier momento del proceso asistencial puede proveer a la mujer y es posible que sea la única que ella necesite en algunas circunstancias. ¿Cuál de los siguientes es un objetivo del apoyo de primera línea?",
    "options": [
      "a. Instar a que realice la denuncia policial.",
      "b. Determinar qué necesita y qué le preocupa.",
      "c. Analizar lo que sucedió o los motivos",
      "d. Ayudar a que tome decisiones prácticas."
    ],
    "answer": [
      "b. Determinar qué necesita y qué le preocupa."
    ],
    "comment": "Correcta: b. Según el manual clínico de la OMS («Atención de salud para las mujeres que han sufrido violencia de pareja o violencia sexual»), la segunda letra del modelo ANIMA («Indagar cuáles son sus necesidades y preocupaciones») busca específicamente determinar qué necesita y qué le preocupa a la mujer en ese momento. No se la debe presionar para denunciar ni interrogar/analizar las causas del hecho, y las decisiones las toma la propia mujer con apoyo (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 30,
    "id": 261,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Violencia basada en género y doméstica",
    "question": "Algunos integrantes del equipo de salud temen que hablar a la mujer sobre el suicidio la impulse a suicidarse. En relación a este punto, ¿Cómo realizaría la valoración de riesgo?",
    "options": [
      "a. Aunque hablar del suicidio suele aumentar la ansiedad relacionada con los pensamientos suicidas y aumenta el riesgo de autolesión, se debe investigar el riesgo en cada consulta con la paciente que vive una situación de violencia.",
      "b. Si en el último año ha tenido pensamientos suicidas o de autolesión o ha hecho planes para suicidarse o autolesionarse, existe riesgo inmediato de que la mujer se autolesione o se suicide y no se la debe dejar sola.",
      "c. Si en el último mes ha tenido pensamientos o planes para autolesionarse y en este momento está muy nerviosa, con estrés grave o poco comunicativa, existe riesgo inmediato de que la mujer se autolesione o se suicide y no se la debe dejar sola.",
      "d. En casos de alto riesgo se aplica un protocolo de atención y seguimiento, que está en estudio para que sea una ordenanza ministerial."
    ],
    "answer": [
      "c. Si en el último mes ha tenido pensamientos o planes para autolesionarse y en este momento está muy nerviosa, con estrés grave o poco comunicativa, existe riesgo inmediato de que la mujer se autolesione o se suicide y no se la debe dejar sola."
    ],
    "comment": "Correcta: c. Las guías de la OMS (mhGAP / atención en violencia) desmienten el mito de que preguntar por el suicidio lo induzca y establecen que existe riesgo inminente cuando la persona ha tenido pensamientos o planes de autolesión/suicidio en el último mes y presenta en la consulta agitación, nerviosismo intenso, estrés grave o retraimiento extremo, requiriendo acompañamiento continuo sin dejarla sola (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 31,
    "id": 262,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Adolescencia y subjetividad",
    "question": "La ambivalencia que muestran las sociedades latinoamericanas al mirar a los jóvenes en la actualidad permite dilucidar que la adolescencia se funda en:",
    "options": [
      "a. El conflicto",
      "b. El júbilo",
      "c. La confrontación",
      "d. Lo precario"
    ],
    "answer": [
      "d. Lo precario"
    ],
    "comment": "Correcta: d. De acuerdo con la bibliografía de Salud Mental en Comunidad sobre juventudes en América Latina, la mirada ambivalente de la sociedad contemporánea hacia los jóvenes —entre la idealización y la estigmatización o exclusión— revela que la experiencia adolescente actual se funda y transita en condiciones marcadas por lo precario (precariedad laboral, educativa, institucional y de sostén simbólico) (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 32,
    "id": 263,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "¿Qué características de las familias encontramos en las prácticas clínicas actuales, propias de un mundo en transformación?",
    "options": [
      "a. El flujo, diversidad, puntos de anclaje y permanencias",
      "b. Los nombres propios como definitorios de la trasmisión y las normas",
      "c. La búsqueda de lo novedoso y los privilegios de la época",
      "d. El proceso intrapsíquico en sus diferentes manifestaciones"
    ],
    "answer": [
      "a. El flujo, diversidad, puntos de anclaje y permanencias"
    ],
    "comment": "Correcta: a. Siguiendo los planteos teóricos de María Cristina Rojas sobre las configuraciones familiares contemporáneas en un mundo en transformación, las familias actuales no se definen por un modelo único y fijo, sino por el flujo, la diversidad de arreglos vinculares y la coexistencia de cambios con puntos de anclaje y permanencias que sostienen la subjetividad (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 33,
    "id": 264,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "¿A qué necesidad alude el concepto de tolerancia?",
    "options": [
      "a. Aumentar las dosis de consumo para obtener el mismo efecto",
      "b. Utilizar una droga más dura para obtener el igual efecto",
      "c. Mezclar diferentes drogas para obtener el mismo efecto",
      "d. Incrementar el tiempo entre dosis para obtener igual efecto"
    ],
    "answer": [
      "a. Aumentar las dosis de consumo para obtener el mismo efecto"
    ],
    "comment": "Correcta: a. En farmacología y clínica de los trastornos por consumo de sustancias (DSM-5), la tolerancia se define como la necesidad de incrementar progresivamente la cantidad o dosis de una sustancia para lograr la intoxicación o el efecto deseado, o bien la disminución notable del efecto tras el consumo continuado de la misma dosis (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 34,
    "id": 265,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Depresión (adolescencia y adulto mayor)",
    "question": "Consulta en policlínica de ginecología persona de 12 años de edad para solicitar valoración ante malestar físico, característico del estar cursando embarazo. Luego de mantener entrevista y descartado el embarazo, se identifican factores de riesgo para depresión adolescente, ¿Cuáles serían?",
    "options": [
      "a. El debilitamiento de la función de la familia en esta etapa en el mundo posmoderno",
      "b. El desorden y desalineo del cuerpo que esta persona presenta durante los diferentes encuentros",
      "c. La aparición de diferentes conflictos de diversa índole, donde se ve afectada su socialización",
      "d. Las transformaciones físicas propias de la pubertad la llevan a sentirse solo/a"
    ],
    "answer": [
      "a. El debilitamiento de la función de la familia en esta etapa en el mundo posmoderno"
    ],
    "comment": "Correcta: a. Según la bibliografía de Salud Mental del curso, el debilitamiento de las funciones de sostén, contención y referencia simbólica de la familia en la sociedad posmoderna constituye un factor de vulnerabilidad y riesgo clave para el desarrollo de cuadros depresivos y malestar psíquico durante la adolescencia temprana (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 35,
    "id": 266,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "Según la VII Encuesta Nacional sobre Consumo de Drogas en Estudiantes de Enseñanza Media, ¿cómo se ve afectado el consumo de cannabis del estudiante cuando éste vive en un hogar donde se consume dicha sustancia habitualmente?",
    "options": [
      "a. Disminuye significativamente el consumo",
      "b. La incidencia en el consumo es neutral",
      "c. Aumenta significativamente el consumo",
      "d. Los datos obtenidos no son concluyentes"
    ],
    "answer": [
      "c. Aumenta significativamente el consumo"
    ],
    "comment": "Correcta: c. De acuerdo con los resultados de la Encuesta Nacional sobre Consumo de Drogas en Estudiantes de Enseñanza Media (Observatorio Uruguayo de Drogas / JND), el consumo habitual de cannabis en el entorno familiar/hogar actúa como un factor de riesgo que se asocia con un aumento significativo en la prevalencia de consumo por parte del estudiante adolescente (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 36,
    "id": 267,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Adherencia terapéutica",
    "question": "Respecto a la definición de adherencia al tratamiento...",
    "options": [
      "a. Refiere al grado en que la conducta del paciente se corresponde con las indicaciones realizadas por el médico.",
      "b. Refiere al grado en que la conducta del paciente se corresponde con las recomendaciones acordadas con el médico.",
      "c. Refiere al grado en que el resultado terapéutico se corresponde con el resultado deseado.",
      "d. Implica una participación pasiva del paciente para producir un resultado terapéutico deseado."
    ],
    "answer": [
      "b. Refiere al grado en que la conducta del paciente se corresponde con las recomendaciones acordadas con el médico."
    ],
    "comment": "Correcta: b. Conforme a la definición de la OMS (2003), la adherencia terapéutica es el grado en que el comportamiento de una persona se corresponde con las recomendaciones acordadas conjuntamente con el profesional de la salud. Este enfoque supone participación activa y alianza terapéutica, superando el concepto tradicional y pasivo de «cumplimiento» unilateral de órdenes médicas (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 37,
    "id": 268,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "¿Cuáles son los objetivos de la entrevista motivacional?",
    "options": [
      "a. Brindar información para lograr el consentimiento informado",
      "b. Ayudar a realizar cambios en los estilos de vida",
      "c. Motivar a los pacientes que tienen síntomas depresivos",
      "d. Mejorar el relacionamiento de pacientes difíciles con el equipo"
    ],
    "answer": [
      "b. Ayudar a realizar cambios en los estilos de vida"
    ],
    "comment": "Correcta: b. La entrevista motivacional es un estilo de conversación colaborativo y centrado en la persona cuyo objetivo principal es fortalecer la motivación propia y el compromiso del paciente para llevar a cabo cambios saludables en sus hábitos y estilos de vida, explorando y resolviendo su ambivalencia (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 38,
    "id": 269,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Psicoprofilaxis y ansiedad posquirúrgica",
    "question": "El paciente quirúrgico puede presentar altos niveles de ansiedad en el periodo preoperatorio. Identifica la intervención que puede complicar la psicoprofilaxis quirúrgica dirigida a esa etapa.",
    "options": [
      "a. Detallar con tecnicismos la intervención",
      "b. Evitar el uso del humor negro en la explicación",
      "c. Incluir instancias de relajación en el paciente",
      "d. Promover el uso de técnicas de medicina narrativa"
    ],
    "answer": [
      "a. Detallar con tecnicismos la intervención"
    ],
    "comment": "Correcta: a. En la psicoprofilaxis quirúrgica, brindar explicaciones plagadas de tecnicismos médicos dificulta la comprensión del paciente, incrementa la incertidumbre y eleva la ansiedad preoperatoria. Por el contrario, evitar el humor negro, incorporar técnicas de relajación y emplear herramientas narrativas/comunicacionales claras favorecen una adecuada preparación psicológica (b, c y d son intervenciones beneficiosas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 39,
    "id": 270,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Dolor (semiología, dimensiones y dolor crónico)",
    "question": "Identifica los prejuicios (conceptos incorrectos) en el área psicológica vinculados a la valoración del dolor crónico.",
    "options": [
      "a. El dolor es subjetivo e intransferible aspecto clave a la hora de evaluar",
      "b. El dolor es una experiencia que genera sufrimiento psíquico al paciente",
      "c. En la valoración es necesario identificar los aspectos psicógenos y orgánicos",
      "d. El dolor produce registro en la memoria que impacta a la hora de evaluar el dolor"
    ],
    "answer": [
      "c. En la valoración es necesario identificar los aspectos psicógenos y orgánicos"
    ],
    "comment": "Correcta: c. Desde el enfoque biopsicosocial contemporáneo, dividir el dolor crónico de manera dicotómica en «psicógeno» versus «orgánico» constituye un prejuicio clínico erróneo que suele invalidar el sufrimiento del paciente. Todo dolor es simultáneamente una experiencia sensorial y emocional subjetiva e intransferible, genera sufrimiento psíquico y deja huella mnésica que modula su percepción (a, b y d son afirmaciones válidas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 40,
    "id": 271,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "La entrevista motivacional es un recurso valioso para trabajar con los pacientes con enfermedades crónicas. ¿Qué debe hacer el médico durante la misma? Señale la correcta.",
    "options": [
      "a. tratar de convencer al paciente utilizando argumentos racionales",
      "b. mostrar al paciente su autoridad y conocimiento sobre el tema",
      "c. indagar los motivos del paciente para cambiar y las resistencias al cambio",
      "d. tener en mente que la responsabilidad final del resultado es del médico"
    ],
    "answer": [
      "c. indagar los motivos del paciente para cambiar y las resistencias al cambio"
    ],
    "comment": "Correcta: c. Durante la entrevista motivacional, el profesional debe adoptar una postura colaborativa que evoque e indague las razones propias del paciente para cambiar, así como sus resistencias y ambivalencias. Tratar de persuadir mediante confrontación o argumentos unilaterales, apelar a la autoridad médica o asumir la responsabilidad exclusiva del cambio genera mayor resistencia y contraviene el espíritu motivacional (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2023"
  },
  {
    "numb": 1,
    "id": 272,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1: Paciente de sexo femenino, 40 años. Trabaja en un laboratorio. No fumadora. Asmática desde los 25 años con crisis esporádicas que trata con salbutamol a demanda y prednisona 40 mg por 3 días. Nunca internaciones por el asma. Concurre a control sin síntomas de exacerbación en el momento.\n\n¿Qué tratamiento indicaría?",
    "options": [
      "a. Fluticasona 125 mcg inhalado a demanda",
      "b. Salbutamol 100 mcg inhalado a demanda",
      "c. Fluticasona 250 mcg inhalado cada 12 hs",
      "d. Bromuro de ipratropio 40 mcg inhalado cada 12 hs"
    ],
    "answer": [
      "c. Fluticasona 250 mcg inhalado cada 12 hs"
    ],
    "comment": "Correcta: c. Dado que la paciente presenta crisis asmáticas que han requerido corticoides sistémicos (prednisona), no debe manejarse únicamente con salbutamol a demanda (SABA en monoterapia aumenta el riesgo de exacerbaciones graves). Se requiere tratamiento controlador de mantenimiento con corticoides inhalados pautados cada 12 horas (fluticasona 250 mcg cada 12 h). La fluticasona no se usa a demanda (se emplea budesonida-formoterol en estrategia MART) y el ipratropio no es controlador de primera línea en asma (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 2,
    "id": 273,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1: Paciente de sexo femenino, 40 años. Trabaja en un laboratorio. No fumadora. Asmática desde los 25 años con crisis esporádicas que trata con salbutamol a demanda y prednisona 40 mg por 3 días. Nunca internaciones por el asma. Concurre a control sin síntomas de exacerbación en el momento.\n\nCon respecto al tratamiento con corticoides inhalados:",
    "options": [
      "a. Generan dependencia con su uso crónico",
      "b. Reducen el riesgo de crisis de asma",
      "c. Están contraindicados en el asma bien controlada",
      "d. Aumentan los síntomas de reflujo gastroesofágico"
    ],
    "answer": [
      "b. Reducen el riesgo de crisis de asma"
    ],
    "comment": "Correcta: b. Los corticoides inhalados son la piedra angular del tratamiento controlador del asma porque disminuyen la inflamación de la vía aérea, mejoran la función pulmonar y reducen significativamente el riesgo de exacerbaciones o crisis graves y la mortalidad. No generan dependencia, no están contraindicados en el asma controlada (son precisamente lo que mantiene el control) ni agravan el reflujo gastroesofágico (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 3,
    "id": 274,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1: Paciente de sexo femenino, 40 años. Trabaja en un laboratorio. No fumadora. Asmática desde los 25 años con crisis esporádicas que trata con salbutamol a demanda y prednisona 40 mg por 3 días. Nunca internaciones por el asma. Concurre a control sin síntomas de exacerbación en el momento.\n\nCon respecto a los broncodilatadores de acción corta, señale la opción correcta:",
    "options": [
      "a. Su uso está contraindicado junto a los anticolinérgicos de acción corta",
      "b. El temblor y la taquicardia son efectos adversos frecuentes",
      "c. El uso de más de 600 dosis por año se asocia a menor riesgo de exacerbaciones",
      "d. Existe la presentación vía oral de salbutamol"
    ],
    "answer": [
      "b. El temblor y la taquicardia son efectos adversos frecuentes"
    ],
    "comment": "Correcta: b. Los agonistas beta-2 de acción corta (SABA, como salbutamol) producen con frecuencia temblor fino distal y taquicardia por estimulación de receptores beta-adrenérgicos extrapulmonares. Pueden combinarse con anticolinérgicos de acción corta (como ipratropio en crisis), y el consumo de más de 3 inhaladores/año (≥600 dosis) se asocia a mayor —no menor— riesgo de exacerbaciones graves y mortalidad (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 4,
    "id": 275,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1: Paciente de sexo femenino, 40 años. Trabaja en un laboratorio. No fumadora. Asmática desde los 25 años con crisis esporádicas que trata con salbutamol a demanda y prednisona 40 mg por 3 días. Nunca internaciones por el asma. Concurre a control sin síntomas de exacerbación en el momento.\n\nSobre los síntomas de asma, señale la opción correcta:",
    "options": [
      "a. En general, los asmáticos manifiestan un síntoma a la vez",
      "b. Suelen aparecer o empeorar con las infecciones virales",
      "c. Raramente son desencadenados por ejercicio, risa, alérgenos y aire frío",
      "d. Suelen mejorar en la noche o al despertar"
    ],
    "answer": [
      "b. Suelen aparecer o empeorar con las infecciones virales"
    ],
    "comment": "Correcta: b. Las infecciones respiratorias virales son uno de los principales desencadenantes de síntomas y exacerbaciones en pacientes asmáticos. Habitualmente coexisten más de un síntoma (disnea, sibilancias, tos, opresión torácica), empeoran durante la noche o al despertar y se desencadenan frecuentemente con ejercicio, risa, alérgenos o aire frío (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 5,
    "id": 276,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Asma",
    "question": "VIÑETA 1: Paciente de sexo femenino, 40 años. Trabaja en un laboratorio. No fumadora. Asmática desde los 25 años con crisis esporádicas que trata con salbutamol a demanda y prednisona 40 mg por 3 días. Nunca internaciones por el asma. Concurre a control sin síntomas de exacerbación en el momento.\n\nEn relación al asma como enfermedad, señale lo correcto:",
    "options": [
      "a. Si el ejercicio es un desencadenante de exacerbación, debe evitarse",
      "b. Evitar los alérgenos desencadenantes suele ser una medida sencilla y económica de aplicar",
      "c. A quienes iniciaron síntomas en la edad adulta, se impone evaluar si se trata de un asma ocupacional",
      "d. Tratar el reflujo gastroesofágico asintomático es beneficioso para el control del asma"
    ],
    "answer": [
      "c. A quienes iniciaron síntomas en la edad adulta, se impone evaluar si se trata de un asma ocupacional"
    ],
    "comment": "Correcta: c. En todo paciente cuyo asma comienza en la edad adulta (como esta paciente a los 25 años y que trabaja en un laboratorio expuesta a agentes químicos/biológicos) es fundamental investigar la relación laboral para descartar asma ocupacional. El ejercicio no debe evitarse sino controlarse con medicación previa, evitar alérgenos suele ser difícil/costoso, y tratar el RGE asintomático no mejora el control del asma (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 6,
    "id": 277,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 2: 63 años, sexo femenino, trabaja en una fábrica. MC: Trae paraclínica solicitada por hallazgo de Creatininemia 1,2 y proteinuria aislada ++ en carné de salud hace 4 meses. De la paraclínica se destaca: Azoemia 55mg/dl, Creatininemia 1,11 mg/dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI; 52,8 ml/min/1,73m2. Resultado de Proteinuria de 24hs: 450mg. AP: Obesidad, DM2 diagnosticada hace 5 años, en tratamiento con Metformina 850 2 veces por día, última Hb glicosilada 8%. HTA sin tratamiento farmacológico, cifras habituales 140/90mmHg.\n\n¿Cómo realiza diagnóstico de enfermedad renal crónica en esta paciente?",
    "options": [
      "a. Solicitaría microalbuminuria para completar el diagnóstico",
      "b. Solicitaría creatininemia en 6 meses para completar el diagnóstico",
      "c. Solicitaría creatininemia en 3 meses para completar el diagnóstico",
      "d. Ya tiene diagnóstico con los resultados de hoy."
    ],
    "answer": [
      "d. Ya tiene diagnóstico con los resultados de hoy."
    ],
    "comment": "Correcta: d. El diagnóstico de enfermedad renal crónica (ERC) requiere alteración estructural o funcional renal (FG <60 ml/min/1,73 m² y/o marcador de daño como proteinuria) persistente por más de 3 meses. La paciente ya presentaba proteinuria ++ y creatininemia alterada hace 4 meses, y hoy persiste con FG de 52,8 ml/min/1,73 m² y proteinuria de 450 mg/24 h, por lo que el diagnóstico ya queda confirmado en esta consulta (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 7,
    "id": 278,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 2: 63 años, sexo femenino, trabaja en una fábrica. MC: Trae paraclínica solicitada por hallazgo de Creatininemia 1,2 y proteinuria aislada ++ en carné de salud hace 4 meses. De la paraclínica se destaca: Azoemia 55mg/dl, Creatininemia 1,11 mg/dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI; 52,8 ml/min/1,73m2. Resultado de Proteinuria de 24hs: 450mg. AP: Obesidad, DM2 diagnosticada hace 5 años, en tratamiento con Metformina 850 2 veces por día, última Hb glicosilada 8%. HTA sin tratamiento farmacológico, cifras habituales 140/90mmHg.\n\n¿Cuál sospecha que es la etiología del daño renal en esta paciente?",
    "options": [
      "a. Enfermedad glomerular primaria (Glomerulonefritis)",
      "b. Enfermedad glomerular secundaria (Nefropatía diabética)",
      "c. Enfermedad vascular (Nefropatía diabética)",
      "d. Enfermedad vascular (Nefropatía membranosa)"
    ],
    "answer": [
      "b. Enfermedad glomerular secundaria (Nefropatía diabética)"
    ],
    "comment": "Correcta: b. En una paciente con diabetes mellitus tipo 2 de 5 años de evolución con mal control metabólico (HbA1c 8%), hipertensión arterial y proteinuria significativa (450 mg/24 h), la causa más probable del daño renal es una enfermedad glomerular secundaria correspondiente a nefropatía diabética. La nefropatía diabética es una glomerulopatía secundaria y no una enfermedad vascular primaria, ni corresponde a glomerulonefritis primaria o nefropatía membranosa (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 8,
    "id": 279,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Enfermedad renal crónica",
    "question": "VIÑETA 2: 63 años, sexo femenino, trabaja en una fábrica. MC: Trae paraclínica solicitada por hallazgo de Creatininemia 1,2 y proteinuria aislada ++ en carné de salud hace 4 meses. De la paraclínica se destaca: Azoemia 55mg/dl, Creatininemia 1,11 mg/dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI; 52,8 ml/min/1,73m2. Resultado de Proteinuria de 24hs: 450mg. AP: Obesidad, DM2 diagnosticada hace 5 años, en tratamiento con Metformina 850 2 veces por día, última Hb glicosilada 8%. HTA sin tratamiento farmacológico, cifras habituales 140/90mmHg.\n\n¿Qué medida de nefroprevención indicará en esta consulta?",
    "options": [
      "a. Suspender metformina",
      "b. Agregar un diurético",
      "c. Agregar un calcio antagonista",
      "d. Agregar un inhibidor de la enzima convertidora de angiotensina"
    ],
    "answer": [
      "d. Agregar un inhibidor de la enzima convertidora de angiotensina"
    ],
    "comment": "Correcta: d. En pacientes con DM2, hipertensión arterial y ERC proteinúrica (proteinuria >300 mg/día), el bloqueo del sistema renina-angiotensina-aldosterona mediante un IECA (o ARA-II) es la medida nefroprotectora de elección, ya que reduce la presión intraglomerular, disminuye la proteinuria y frena la progresión de la ERC. Con FG de 52,8 ml/min/1,73 m² la metformina no debe suspenderse, y ni diuréticos ni calcioantagonistas ofrecen el mismo efecto antiproteinúrico (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 9,
    "id": 280,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Diabetes Mellitus",
    "question": "VIÑETA 2: 63 años, sexo femenino, trabaja en una fábrica. MC: Trae paraclínica solicitada por hallazgo de Creatininemia 1,2 y proteinuria aislada ++ en carné de salud hace 4 meses. De la paraclínica se destaca: Azoemia 55mg/dl, Creatininemia 1,11 mg/dl, Filtrado glomerular (FG) estimado por fórmula CDK-EPI; 52,8 ml/min/1,73m2. Resultado de Proteinuria de 24hs: 450mg. AP: Obesidad, DM2 diagnosticada hace 5 años, en tratamiento con Metformina 850 2 veces por día, última Hb glicosilada 8%. HTA sin tratamiento farmacológico, cifras habituales 140/90mmHg.\n\nCuál será el objetivo terapéutico de Hemoglobina glicosilada en esta paciente?",
    "options": [
      "a. Hemoglobina glicosilada menor a 8%",
      "b. Hemoglobina glicosilada menor a 7,5%",
      "c. Hemoglobina glicosilada menor a 7%",
      "d. Hemoglobina glicosilada menor a 6,5%"
    ],
    "answer": [
      "c. Hemoglobina glicosilada menor a 7%"
    ],
    "comment": "Correcta: c. En una paciente de 63 años sin fragilidad ni riesgo elevado de hipoglucemias (en tratamiento con metformina), las guías clínicas establecen como objetivo estándar una HbA1c <7% para prevenir y enlentecer la progresión de las complicaciones microvasculares como la nefropatía diabética. Metas más estrictas (<6,5%) aumentan el riesgo sin beneficio claro, y metas más laxas (<7,5% u <8%) se reservan para adultos mayores frágiles o con expectativa de vida limitada (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 10,
    "id": 281,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Lumbalgia aguda",
    "question": "VIÑETA 3: Hombre, 50 años, trabaja en empresa de mudanzas desde hace 15 años. MC: dolor lumbar. EA: Consulta en su policlínica con médico de referencia por dolor lumbar de 48 hrs de evolución, lateralizado a der, que aparece posterior a realizar un movimiento brusco de rotación de tronco mientras cargaba heladera para evitar que cayese. Refiere tener dolor de intensidad 4-5/10 que le impide realizar sus tareas laborales por lo que está en reposo en su casa desde el evento. Esto lo alivia. Además, relata dolor que le corre por detrás del muslo hasta el tercio medio. Niega parestesias. AP: HTA en tratamiento con dieta hiposódica y losartán 50 mg/d con buena respuesta. Niega problemas de salud relacionados con el aparato locomotor. Examen: Normolíneo. Buen estado general. QA y musc: impresiona una ligera escoliosis lumbar dextro-cóncava. Duele la palpación de la musculatura paravertebral a der. Neurológico: Lasegue homolateral negativo. Reflejos rotuliano y aquiliano presentes simétricos.\n\nEste paciente es portador de una lumbalgia aguda inespecífica. En relación a esta entidad es correcto afirmar que:",
    "options": [
      "a. Es un cuadro frecuente, que requiere instaurar tratamiento para su resolución",
      "b. Es un cuadro de presentación patognomónica en personas mayores de 50 años",
      "c. Es un Cuadro frecuente, que puede resolverse sin mediar tratamiento específico",
      "d. Es un cuadro que requiere identificar la o las estructuras involucradas para su tratamiento"
    ],
    "answer": [
      "c. Es un Cuadro frecuente, que puede resolverse sin mediar tratamiento específico"
    ],
    "comment": "Correcta: c. La lumbalgia aguda inespecífica es uno de los motivos de consulta más frecuentes en el primer nivel de atención y tiene una evolución habitualmente benigna y autolimitada, resolviéndose en la mayoría de los casos en pocas semanas sin necesidad de un tratamiento etiológico específico ni de identificar la estructura anatómica exacta responsable del dolor (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 11,
    "id": 282,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Lumbalgia aguda",
    "question": "VIÑETA 3: Hombre, 50 años, trabaja en empresa de mudanzas desde hace 15 años. MC: dolor lumbar. EA: Consulta en su policlínica con médico de referencia por dolor lumbar de 48 hrs de evolución, lateralizado a der, que aparece posterior a realizar un movimiento brusco de rotación de tronco mientras cargaba heladera para evitar que cayese. Refiere tener dolor de intensidad 4-5/10 que le impide realizar sus tareas laborales por lo que está en reposo en su casa desde el evento. Esto lo alivia. Además, relata dolor que le corre por detrás del muslo hasta el tercio medio. Niega parestesias. AP: HTA en tratamiento con dieta hiposódica y losartán 50 mg/d con buena respuesta. Niega problemas de salud relacionados con el aparato locomotor. Examen: Normolíneo. Buen estado general. QA y musc: impresiona una ligera escoliosis lumbar dextro-cóncava. Duele la palpación de la musculatura paravertebral a der. Neurológico: Lasegue homolateral negativo. Reflejos rotuliano y aquiliano presentes simétricos.\n\nCuál es la etiología más probable que da origen al cuadro de este paciente?",
    "options": [
      "a. Por las características de su trabajo y la presentación clínica, tiene una alta chance de ser portador de una extrusión discal.",
      "b. Por las características de su trabajo y la presentación clínica, tiene una alta chance de ser portador de un canal estrecho lumbar.",
      "c. Por las características de su trabajo y la presentación clínica, las alteraciones músculo tendinosas y las alteraciones degenerativas son las más frecuentemente involucradas.",
      "d. Por los hallazgos del examen físico y la ausencia de antecedentes personales, la escoliosis - degenerativa del adulto es la causa más probable."
    ],
    "answer": [
      "c. Por las características de su trabajo y la presentación clínica, las alteraciones músculo tendinosas y las alteraciones degenerativas son las más frecuentemente involucradas."
    ],
    "comment": "Correcta: c. En la lumbalgia aguda mecánica desencadenada por un esfuerzo físico o rotación brusca, las causas más frecuentes son las sobrecargas musculotendinosas (esguince/contractura paravertebral) sobre un terreno de cambios degenerativos leves propios de la edad y el trabajo físico. No presenta clínica radicular ni de claudicación neurogénica para sospechar extrusión discal o canal estrecho, y la ligera escoliosis es antálgica (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 12,
    "id": 283,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Lumbalgia aguda",
    "question": "VIÑETA 3: Hombre, 50 años, trabaja en empresa de mudanzas desde hace 15 años. MC: dolor lumbar. EA: Consulta en su policlínica con médico de referencia por dolor lumbar de 48 hrs de evolución, lateralizado a der, que aparece posterior a realizar un movimiento brusco de rotación de tronco mientras cargaba heladera para evitar que cayese. Refiere tener dolor de intensidad 4-5/10 que le impide realizar sus tareas laborales por lo que está en reposo en su casa desde el evento. Esto lo alivia. Además, relata dolor que le corre por detrás del muslo hasta el tercio medio. Niega parestesias. AP: HTA en tratamiento con dieta hiposódica y losartán 50 mg/d con buena respuesta. Niega problemas de salud relacionados con el aparato locomotor. Examen: Normolíneo. Buen estado general. QA y musc: impresiona una ligera escoliosis lumbar dextro-cóncava. Duele la palpación de la musculatura paravertebral a der. Neurológico: Lasegue homolateral negativo. Reflejos rotuliano y aquiliano presentes simétricos.\n\nEn cuanto a la participación neurológica (raíz nerviosa lumbar) en este paciente:",
    "options": [
      "a. Que la maniobra de Lasegue sea negativa es incongruente, porque el paciente presenta una ciática.",
      "b. Que la maniobra de Lasegue sea negativa es congruente, porque el paciente no presenta una ciática.",
      "c. El dolor que llega hasta la mitad del muslo habla de la participación de la raíz L5.",
      "d. La ciática es un elemento clínico de baja sensibilidad y alta especificidad para el diagnóstico de participación de raíz nerviosa, presente en este paciente."
    ],
    "answer": [
      "b. Que la maniobra de Lasegue sea negativa es congruente, porque el paciente no presenta una ciática."
    ],
    "comment": "Correcta: b. El dolor que se limita a la cara posterior del muslo hasta el tercio medio sin sobrepasar la rodilla ni acompañarse de parestesias o déficit motor/reflejo corresponde a un dolor referido somático, no a una ciatalgia verdadera (radiculopatía L5 o S1). Por ello, la negatividad de la maniobra de Lasègue resulta totalmente congruente con la ausencia de compromiso radicular (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 13,
    "id": 284,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Lumbalgia aguda",
    "question": "VIÑETA 3: Hombre, 50 años, trabaja en empresa de mudanzas desde hace 15 años. MC: dolor lumbar. EA: Consulta en su policlínica con médico de referencia por dolor lumbar de 48 hrs de evolución, lateralizado a der, que aparece posterior a realizar un movimiento brusco de rotación de tronco mientras cargaba heladera para evitar que cayese. Refiere tener dolor de intensidad 4-5/10 que le impide realizar sus tareas laborales por lo que está en reposo en su casa desde el evento. Esto lo alivia. Además, relata dolor que le corre por detrás del muslo hasta el tercio medio. Niega parestesias. AP: HTA en tratamiento con dieta hiposódica y losartán 50 mg/d con buena respuesta. Niega problemas de salud relacionados con el aparato locomotor. Examen: Normolíneo. Buen estado general. QA y musc: impresiona una ligera escoliosis lumbar dextro-cóncava. Duele la palpación de la musculatura paravertebral a der. Neurológico: Lasegue homolateral negativo. Reflejos rotuliano y aquiliano presentes simétricos.\n\nEn relación a las recomendaciones que le daría a este paciente con respecto al tratamiento, es correcto afirmar que:",
    "options": [
      "a. El objetivo de esta etapa es proveer confort inicial mientras se intenta que se mantenga lo más activo posible en tanto que se espera su recuperación espontánea.",
      "b. La utilización de análgésicos comunes y AINES han demostrado una alta eficacia en acortar los tiempos de baja laboral.",
      "c. El reposo en cama, comparado con cualquier otra alternativa de tratamiento, es efectivo para disminuir el dolor y acelerar la recuperación y el retomo a las actividades ordinarias.",
      "d. El beneficio de realizar un programa de ejercicios y de reacondicionamiento físico después de las seis semanas del comienzo del cuadro tiene una evidencia sólida."
    ],
    "answer": [
      "a. El objetivo de esta etapa es proveer confort inicial mientras se intenta que se mantenga lo más activo posible en tanto que se espera su recuperación espontánea."
    ],
    "comment": "Correcta: a. En la lumbalgia aguda inespecífica, las guías clínicas recomiendan brindar analgesia sintomática para confort inicial y aconsejar al paciente que mantenga la mayor actividad física posible dentro de la tolerancia al dolor, evitando el reposo en cama, ya que este retrasa la recuperación y el retorno laboral. Los analgésicos no acortan el curso natural de la enfermedad (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 14,
    "id": 285,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Neumonía aguda comunitaria e IRA baja",
    "question": "VIÑETA 4: Llega a la consulta espontánea en policlínica un señor de 68 años por tos. Refiere inicio desde hace 3 días acompañada de escasa rinorrea mucosa y astenia. Desde el comienzo era productiva, mucosa. Ayer fiebre que se controla con termómetro de 38,5° axilar. En la mañana de hoy agrega disnea con la tos. Apetito conservado, descansa bien. Vive en el barrio solo desde hace 30 años, buena relación con vecinos con quienes juega a las bochas todos los fines de semana. Nunca consultó en este servicio ni en ningún otro, niega antecedentes patológicos, no toma medicación, nunca fumó. Jubilado de chofer de ómnibus. Al examen: TAX 38.5°, lúcido, buen estado general, normocoloreado. PA 130/70 PP: 16 rpm, MAV presente bilateralmente en base derecha, cara posterior estertores crepitantes y subcrepitantes. Sin otros elementos a destacar en el examen físico.\n\nEn relación al diagnóstico clínico actual, cuál considera es el correcto?",
    "options": [
      "a. Traqueobronquitis purulenta",
      "b. Gripe",
      "c. Neumonía aguda comunitaria",
      "d. Tuberculosis pulmonar"
    ],
    "answer": [
      "c. Neumonía aguda comunitaria"
    ],
    "comment": "Correcta: c. El cuadro de tos productiva de 3 días de evolución acompañado de fiebre (38,5 °C), disnea y el hallazgo semiológico focal de estertores crepitantes y subcrepitantes en base pulmonar derecha configura el diagnóstico clínico de neumonía aguda comunitaria (NAC). Ni la gripe ni la traqueobronquitis explican el foco crepitante parenquimatoso, y la evolución aguda no orienta a tuberculosis pulmonar como primera hipótesis (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 15,
    "id": 286,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Neumonía aguda comunitaria e IRA baja",
    "question": "VIÑETA 4: Llega a la consulta espontánea en policlínica un señor de 68 años por tos. Refiere inicio desde hace 3 días acompañada de escasa rinorrea mucosa y astenia. Desde el comienzo era productiva, mucosa. Ayer fiebre que se controla con termómetro de 38,5° axilar. En la mañana de hoy agrega disnea con la tos. Apetito conservado, descansa bien. Vive en el barrio solo desde hace 30 años, buena relación con vecinos con quienes juega a las bochas todos los fines de semana. Nunca consultó en este servicio ni en ningún otro, niega antecedentes patológicos, no toma medicación, nunca fumó. Jubilado de chofer de ómnibus. Al examen: TAX 38.5°, lúcido, buen estado general, normocoloreado. PA 130/70 PP: 16 rpm, MAV presente bilateralmente en base derecha, cara posterior estertores crepitantes y subcrepitantes. Sin otros elementos a destacar en el examen físico.\n\nEl tratamiento de elección para esta entidad sería:",
    "options": [
      "a. Amoxicilina 500mg cada 8hrs v/o por 5 días",
      "b. Amoxicilina/clavulánico 875 mg/125 mg v/o cada 12 hs por 5 días",
      "c. Amoxicilina/clavulánico 875 mg/125 mg + claritromicina 500 mg v/o cada 12 horas por 5 días",
      "d. Azitromicina 500 mg/d v/o por 7 días"
    ],
    "answer": [
      "b. Amoxicilina/clavulánico 875 mg/125 mg v/o cada 12 hs por 5 días"
    ],
    "comment": "Correcta: b. Se trata de una NAC de manejo ambulatorio (CRB-65 = 1 únicamente por edad >65 años; lúcido, FR 16 rpm, PA 130/70 mmHg). En pacientes ≥65 años tratados en forma ambulatoria, las guías nacionales recomiendan amoxicilina/ácido clavulánico 875/125 mg vía oral cada 12 horas por 5 días para cubrir neumococo y productores de betalactamasas. La amoxicilina sola a dosis de 500 mg c/8h es insuficiente, la asociación con macrólido se reserva para formas con criterio de internación o comorbilidades graves, y la azitromicina en monoterapia no es de elección por resistencia neumocócica (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 16,
    "id": 287,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA 4: Llega a la consulta espontánea en policlínica un señor de 68 años por tos. Refiere inicio desde hace 3 días acompañada de escasa rinorrea mucosa y astenia. Desde el comienzo era productiva, mucosa. Ayer fiebre que se controla con termómetro de 38,5° axilar. En la mañana de hoy agrega disnea con la tos. Apetito conservado, descansa bien. Vive en el barrio solo desde hace 30 años, buena relación con vecinos con quienes juega a las bochas todos los fines de semana. Nunca consultó en este servicio ni en ningún otro, niega antecedentes patológicos, no toma medicación, nunca fumó. Jubilado de chofer de ómnibus. Al examen: TAX 38.5°, lúcido, buen estado general, normocoloreado. PA 130/70 PP: 16 rpm, MAV presente bilateralmente en base derecha, cara posterior estertores crepitantes y subcrepitantes. Sin otros elementos a destacar en el examen físico.\n\nTranscurrido el cuadro respiratorio, que tuvo buena evolución, concurre a control.\n\n¿Qué acción de prevención de enfermedades realizaría en este paciente?",
    "options": [
      "a. Solicita Antígeno prostático como cribado de Cáncer de próstata.",
      "b. Índica control de cifras de Presión Arterial 1 ó 2 veces por semana hasta el próximo control.",
      "c. Solicita Rx Tx como control evolutivo de su cuadro respiratorio.",
      "d. Solicita glicemia en ayuno como cribado de Diabetes Mellitus."
    ],
    "answer": [
      "d. Solicita glicemia en ayuno como cribado de Diabetes Mellitus."
    ],
    "comment": "Correcta: d. En un hombre de 68 años sin controles previos de salud, el tamizaje de diabetes mellitus tipo 2 con glucemia en ayunas está indicado (cribado universal en adultos mayores de 35-45 años, especialmente si nunca consultó). No se recomienda solicitar PSA de rutina sin toma de decisiones compartidas previas ni radiografía de tórax de control tras una NAC no complicada con buena evolución en un no fumador, y su PA fue normal (130/70 mmHg) (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 17,
    "id": 288,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA 4: Llega a la consulta espontánea en policlínica un señor de 68 años por tos. Refiere inicio desde hace 3 días acompañada de escasa rinorrea mucosa y astenia. Desde el comienzo era productiva, mucosa. Ayer fiebre que se controla con termómetro de 38,5° axilar. En la mañana de hoy agrega disnea con la tos. Apetito conservado, descansa bien. Vive en el barrio solo desde hace 30 años, buena relación con vecinos con quienes juega a las bochas todos los fines de semana. Nunca consultó en este servicio ni en ningún otro, niega antecedentes patológicos, no toma medicación, nunca fumó. Jubilado de chofer de ómnibus. Al examen: TAX 38.5°, lúcido, buen estado general, normocoloreado. PA 130/70 PP: 16 rpm, MAV presente bilateralmente en base derecha, cara posterior estertores crepitantes y subcrepitantes. Sin otros elementos a destacar en el examen físico.\n\nTranscurrido el cuadro respiratorio, que tuvo buena evolución, concurre a control.\n\n¿Qué herramienta utiliza para la valoración afectiva (ánimo) en este paciente?",
    "options": [
      "a. Escala de Yessavage",
      "b. Test de Pfeiffer",
      "c. Test Minimental",
      "d. Escala de Lawton y Brody"
    ],
    "answer": [
      "a. Escala de Yessavage"
    ],
    "comment": "Correcta: a. La Escala de Depresión Geriátrica de Yesavage es el instrumento de tamizaje validado para valorar la esfera afectiva (estado de ánimo / depresión) en la persona mayor. Los test de Pfeiffer y Minimental (MMSE) evalúan la esfera cognitiva, mientras que la escala de Lawton y Brody evalúa las actividades instrumentales de la vida diaria en la esfera funcional (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 18,
    "id": 289,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA 4: Llega a la consulta espontánea en policlínica un señor de 68 años por tos. Refiere inicio desde hace 3 días acompañada de escasa rinorrea mucosa y astenia. Desde el comienzo era productiva, mucosa. Ayer fiebre que se controla con termómetro de 38,5° axilar. En la mañana de hoy agrega disnea con la tos. Apetito conservado, descansa bien. Vive en el barrio solo desde hace 30 años, buena relación con vecinos con quienes juega a las bochas todos los fines de semana. Nunca consultó en este servicio ni en ningún otro, niega antecedentes patológicos, no toma medicación, nunca fumó. Jubilado de chofer de ómnibus. Al examen: TAX 38.5°, lúcido, buen estado general, normocoloreado. PA 130/70 PP: 16 rpm, MAV presente bilateralmente en base derecha, cara posterior estertores crepitantes y subcrepitantes. Sin otros elementos a destacar en el examen físico.\n\nTranscurrido el cuadro respiratorio, que tuvo buena evolución, concurre a control.\n\nEn relación al control integral del adulto mayor:",
    "options": [
      "a. Es la atención centrada en las necesidades multidimensionales del cuidador y el entorno.",
      "b. Parasucorrecta realización requiere de un equipo multidisciplinario.",
      "c. Es obligatorio a nivel Nacional a partir de los 60 años (Decreto 159/006).",
      "d. Promueve el envejecimiento participativo."
    ],
    "answer": [
      "d. Promueve el envejecimiento participativo."
    ],
    "comment": "Correcta: d. El control integral de salud de la persona mayor busca fomentar la autonomía, la funcionalidad, la calidad de vida y el envejecimiento activo y participativo en la comunidad. Se centra en las necesidades multidimensionales del propio adulto mayor (no solo del cuidador), puede ser realizado por el médico de primer nivel de atención sin exigir obligatoriamente un equipo multidisciplinario completo para su ejecución inicial, y no tiene carácter punitivo/obligatorio bajo ese decreto (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 19,
    "id": 290,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Distiroidismos (hipo e hipertiroidismo)",
    "question": "VIÑETA 5: V.G sexo femenino, 50 años, viuda, vive sola. 3 hijos. MC: Control con paraclínica. EA: Concurre a control con Paraclínica que le indicó médica de familia por síntomas que presenta desde hace aproximadamente 3 meses de evolución luego que le robaran la casa, caracterizado por presentar irritabilidad, palpitaciones, astenia e intolerancia al calor. Refiere dificultad para realizar las tareas habituales adelgazamiento y en este último tiempo. También manifiesta preocupación porque hace 3 meses no tiene su menstruación. Refiere episodios de deposiciones líquidas, a veces semilíquidas, sin sangre ni pus, casi todos los días hace 1 mes y medio, sin fiebre, a veces acompañado de dolor abdominal tipo cólico que calma con deposiciones. AP: vitíligo y tabaquista en fase de precontemplación. Se le realizó paraclínica de control en donde tenía un TSH < 0.5 uU/ml. Al examen físico se destaca: Peso: 50kg Altura: 1,61m. IMC: 19,28 PA: 130/70mmHg. Piel y mucosas: Normocoloreada. Piel Cálida y húmeda. Ojos: retracción palpebral. Cuello: se palpa tiroides, o visible en la inspección. CV: 95 lpm, ruidos normofonéticos, Resto s/p.\n\nCon respecto al diagnóstico clínico presuntivo del motivo de consulta en esta paciente:",
    "options": [
      "a. Posiblemente se debe a síntomas vinculados al climaterio.",
      "b. Se trata de crisis de pánico recurrentes",
      "c. Se debe plantear el diagnóstico de hipotiroidismo.",
      "d. Debe plantearse el diagnóstico de hipertiroidismo como causa de los síntomas"
    ],
    "answer": [
      "d. Debe plantearse el diagnóstico de hipertiroidismo como causa de los síntomas"
    ],
    "comment": "Correcta: d. La paciente presenta un cuadro clínico clásico de tirotoxicosis (irritabilidad, palpitaciones, intolerancia al calor, pérdida de peso, diarrea crónica, amenorrea, piel cálida y húmeda, bocio y retracción palpebral), sumado al antecedente de enfermedad autoinmune (vitíligo) y una TSH suprimida (<0,5 uU/ml), lo que confirma la sospecha de hipertiroidismo (probable enfermedad de Graves desencadenada tras un evento estresante). No corresponde a climaterio aislado, crisis de pánico ni hipotiroidismo (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 20,
    "id": 291,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Distiroidismos (hipo e hipertiroidismo)",
    "question": "VIÑETA 5: V.G sexo femenino, 50 años, viuda, vive sola. 3 hijos. MC: Control con paraclínica. EA: Concurre a control con Paraclínica que le indicó médica de familia por síntomas que presenta desde hace aproximadamente 3 meses de evolución luego que le robaran la casa, caracterizado por presentar irritabilidad, palpitaciones, astenia e intolerancia al calor. Refiere dificultad para realizar las tareas habituales adelgazamiento y en este último tiempo. También manifiesta preocupación porque hace 3 meses no tiene su menstruación. Refiere episodios de deposiciones líquidas, a veces semilíquidas, sin sangre ni pus, casi todos los días hace 1 mes y medio, sin fiebre, a veces acompañado de dolor abdominal tipo cólico que calma con deposiciones. AP: vitíligo y tabaquista en fase de precontemplación. Se le realizó paraclínica de control en donde tenía un TSH < 0.5 uU/ml. Al examen físico se destaca: Peso: 50kg Altura: 1,61m. IMC: 19,28 PA: 130/70mmHg. Piel y mucosas: Normocoloreada. Piel Cálida y húmeda. Ojos: retracción palpebral. Cuello: se palpa tiroides, o visible en la inspección. CV: 95 lpm, ruidos normofonéticos, Resto s/p.\n\nCon respecto a los síntomas y signos clínicos en esta paciente:",
    "options": [
      "a. La labilidad emocional no se utiliza para la agrupación sindromática ni en el diagnóstico clínico.",
      "b. La mayoría de los signos y síntomas conforman un síndrome ansioso, desencadenado por el robo.",
      "c. La retracción palpebral, Frecuencia cardiaca > 90 Ipm, temblor fino, piel húmeda y cálida nos orienta al hipertiroidismo",
      "d. Los síntomas digestivos y la retracción palpebral son característicos de la enfermedad celíaca, probable en esta paciente"
    ],
    "answer": [
      "c. La retracción palpebral, Frecuencia cardiaca > 90 Ipm, temblor fino, piel húmeda y cálida nos orienta al hipertiroidismo"
    ],
    "comment": "Correcta: c. Signos físicos como la retracción palpebral (por hiperactividad simpática sobre el elevador del párpado o enfermedad de Graves), taquicardia/FC >90 lpm, temblor distal fino y piel caliente y húmeda son altamente orientadores de hipertiroidismo. Los síntomas neuropsiquiátricos sí integran el síndrome hipertiroideo (no deben atribuirse únicamente a ansiedad por el robo), y la retracción palpebral no es característica de la enfermedad celíaca (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 21,
    "id": 292,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Distiroidismos (hipo e hipertiroidismo)",
    "question": "VIÑETA 5: V.G sexo femenino, 50 años, viuda, vive sola. 3 hijos. MC: Control con paraclínica. EA: Concurre a control con Paraclínica que le indicó médica de familia por síntomas que presenta desde hace aproximadamente 3 meses de evolución luego que le robaran la casa, caracterizado por presentar irritabilidad, palpitaciones, astenia e intolerancia al calor. Refiere dificultad para realizar las tareas habituales adelgazamiento y en este último tiempo. También manifiesta preocupación porque hace 3 meses no tiene su menstruación. Refiere episodios de deposiciones líquidas, a veces semilíquidas, sin sangre ni pus, casi todos los días hace 1 mes y medio, sin fiebre, a veces acompañado de dolor abdominal tipo cólico que calma con deposiciones. AP: vitíligo y tabaquista en fase de precontemplación. Se le realizó paraclínica de control en donde tenía un TSH < 0.5 uU/ml. Al examen físico se destaca: Peso: 50kg Altura: 1,61m. IMC: 19,28 PA: 130/70mmHg. Piel y mucosas: Normocoloreada. Piel Cálida y húmeda. Ojos: retracción palpebral. Cuello: se palpa tiroides, o visible en la inspección. CV: 95 lpm, ruidos normofonéticos, Resto s/p.\n\nEn cuanto a la evaluación con paraclínica, para la confirmación diagnóstica se solicitará:",
    "options": [
      "a. Perfil endocrinológico completo y valoración de la función renal",
      "b. TSH y T4",
      "c. No es necesario la solicitud de paraclínica en este caso, ya que el diagnóstico es clínico",
      "d. La tomografía de cuello dada la precisión anatómica en el diagnóstico"
    ],
    "answer": [
      "b. TSH y T4"
    ],
    "comment": "Correcta: b. Para confirmar el diagnóstico de hipertiroidismo y diferenciarlo de un hipertiroidismo subclínico se debe solicitar TSH y T4 libre (o T4), esperando encontrar TSH suprimida y T4 elevada. El diagnóstico siempre requiere confirmación bioquímica, sin necesidad de perfil endocrinológico completo ni tomografía de cuello para confirmar la disfunción hormonal (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 22,
    "id": 293,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Distiroidismos (hipo e hipertiroidismo)",
    "question": "VIÑETA 5: V.G sexo femenino, 50 años, viuda, vive sola. 3 hijos. MC: Control con paraclínica. EA: Concurre a control con Paraclínica que le indicó médica de familia por síntomas que presenta desde hace aproximadamente 3 meses de evolución luego que le robaran la casa, caracterizado por presentar irritabilidad, palpitaciones, astenia e intolerancia al calor. Refiere dificultad para realizar las tareas habituales adelgazamiento y en este último tiempo. También manifiesta preocupación porque hace 3 meses no tiene su menstruación. Refiere episodios de deposiciones líquidas, a veces semilíquidas, sin sangre ni pus, casi todos los días hace 1 mes y medio, sin fiebre, a veces acompañado de dolor abdominal tipo cólico que calma con deposiciones. AP: vitíligo y tabaquista en fase de precontemplación. Se le realizó paraclínica de control en donde tenía un TSH < 0.5 uU/ml. Al examen físico se destaca: Peso: 50kg Altura: 1,61m. IMC: 19,28 PA: 130/70mmHg. Piel y mucosas: Normocoloreada. Piel Cálida y húmeda. Ojos: retracción palpebral. Cuello: se palpa tiroides, o visible en la inspección. CV: 95 lpm, ruidos normofonéticos, Resto s/p.\n\nCon respecto al tratamiento en esta paciente:",
    "options": [
      "a. La indicación de 5mg/día de metimazol repartido en 2 a 3 veces al día es una de las opciones terapéuticas de inicio",
      "b. Los betabloqueantes son de primera elección",
      "c. Comenzar empíricamente con levotiroxina 25mg estaría indicado",
      "d. El tratamiento farmacológico es altamente efectivo aunque presenta una alta tasa de recaída."
    ],
    "answer": [
      "d. El tratamiento farmacológico es altamente efectivo aunque presenta una alta tasa de recaída."
    ],
    "comment": "Correcta: d. Los fármacos antitiroideos de síntesis (como el metimazol) son altamente efectivos para lograr el control sintomático y bioquímico del hipertiroidismo, pero tras completar el ciclo terapéutico (12-18 meses) presentan una elevada tasa de recaída (alrededor del 40-50% en la enfermedad de Graves). La dosis de inicio de metimazol suele ser de 10 a 30 mg/día en 1 o 2 tomas (no 5 mg/día repartido en 3), los betabloqueantes solo controlan síntomas adrenérgicos y la levotiroxina está contraindicada (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 23,
    "id": 294,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Trastornos de ansiedad y pánico",
    "question": "VIÑETA 6: Juan, 35 años, Empleado administrativo. Casado, vive con su esposa y sus suegros, en la casa de éstos últimos. Motivo de Consulta: nerviosismo. Juan refiere que desde hace al menos seis meses ha estado experimentando una sensación constante de preocupación y nerviosismo, sin una causa aparente. Estos síntomas se han intensificado en las últimas semanas y le están dificultando llevar a cabo sus actividades diarias en el trabajo ya que no logra concentrarse. Refiere preocupación excesiva e incontrolable sobre múltiples aspectos de su vida (trabajo, salud, familia). Nota fatiga constante, a pesar de dormir suficientes horas y tensión muscular, especialmente en los hombros y el cuello. AEA: niega episodios similares previos. AP: No tabaquismo. Niega consumo de alcohol u otras drogas. No recibe medicamentos. Examen Físico: PA 120/80 mmHg. Buen estado general. Bien hidratado y perfundido. Cuello: eje bien centrado. No se ve ni se palpa glándula tiroides. Contractura de musculatura cervical y de hombros. CV: RR 80 lpm. Sin soplos. PP MAV presente bilateral. Resto del examen físico sin alteraciones.\n\nSegún el DSM-5, ¿cuánto tiempo deben estar presentes los síntomas de ansiedad y preocupación excesiva para considerar un diagnóstico de Trastorno de Ansiedad Generalizada?",
    "options": [
      "a. Al menos 1 mes",
      "b. Al menos 3 meses",
      "c. Al menos 6 meses",
      "d. Al menos 12 meses"
    ],
    "answer": [
      "c. Al menos 6 meses"
    ],
    "comment": "Correcta: c. Según el criterio A del DSM-5, para diagnosticar un Trastorno de Ansiedad Generalizada (TAG) la ansiedad y preocupación excesiva sobre diversos sucesos o actividades deben estar presentes la mayoría de los días durante al menos 6 meses, acompañadas de dificultad para controlar la preocupación y al menos 3 síntomas asociados en adultos (fatiga, dificultad de concentración, tensión muscular, irritabilidad, inquietud o alteraciones del sueño) (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 24,
    "id": 295,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Trastornos de ansiedad y pánico",
    "question": "VIÑETA 6: Juan, 35 años, Empleado administrativo. Casado, vive con su esposa y sus suegros, en la casa de éstos últimos. Motivo de Consulta: nerviosismo. Juan refiere que desde hace al menos seis meses ha estado experimentando una sensación constante de preocupación y nerviosismo, sin una causa aparente. Estos síntomas se han intensificado en las últimas semanas y le están dificultando llevar a cabo sus actividades diarias en el trabajo ya que no logra concentrarse. Refiere preocupación excesiva e incontrolable sobre múltiples aspectos de su vida (trabajo, salud, familia). Nota fatiga constante, a pesar de dormir suficientes horas y tensión muscular, especialmente en los hombros y el cuello. AEA: niega episodios similares previos. AP: No tabaquismo. Niega consumo de alcohol u otras drogas. No recibe medicamentos. Examen Físico: PA 120/80 mmHg. Buen estado general. Bien hidratado y perfundido. Cuello: eje bien centrado. No se ve ni se palpa glándula tiroides. Contractura de musculatura cervical y de hombros. CV: RR 80 lpm. Sin soplos. PP MAV presente bilateral. Resto del examen físico sin alteraciones.\n\nEn cuanto al tratamiento de este usuario. ¿Qué conducta tomaría?",
    "options": [
      "a. Iniciará con recomendaciones no farmacológicas como actividad física regular y técnicas de relajación, postergando el inicio del tratamiento farmacológico.",
      "b. Indicaría medidas no farmacológicas y benzodiacepinas, como el alprazolam a dosis de 0,5mg frente a situaciones que desencadenan los síntomas de ansiedad",
      "c. Iniciaría un ISRS a dosis bajas para evitar efectos secundarios y consideraría una benzodiacepina de acción corta para aliviar síntomas y mejorar el descanso nocturno durante no más de 4 semanas.",
      "d. Por la intensidad de los síntomas actuales inicia ISRS a dosis máximas."
    ],
    "answer": [
      "c. Iniciaría un ISRS a dosis bajas para evitar efectos secundarios y consideraría una benzodiacepina de acción corta para aliviar síntomas y mejorar el descanso nocturno durante no más de 4 semanas."
    ],
    "comment": "Correcta: c. En un paciente con TAG de más de 6 meses de evolución que ya presenta repercusión laboral y funcional significativa, la farmacoterapia de primera línea son los inhibidores selectivos de la recaptación de serotonina (ISRS), iniciados a dosis bajas para minimizar la activación ansiosa inicial y los efectos adversos. Como el ISRS demora 2 a 4 semanas en actuar, puede asociarse temporalmente una benzodiacepina por un máximo de 2-4 semanas para evitar dependencia. No debe iniciarse a dosis máximas ni usarse benzodiacepinas como único tratamiento crónico (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 25,
    "id": 296,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Trastornos de ansiedad y pánico",
    "question": "VIÑETA 6: Juan, 35 años, Empleado administrativo. Casado, vive con su esposa y sus suegros, en la casa de éstos últimos. Motivo de Consulta: nerviosismo. Juan refiere que desde hace al menos seis meses ha estado experimentando una sensación constante de preocupación y nerviosismo, sin una causa aparente. Estos síntomas se han intensificado en las últimas semanas y le están dificultando llevar a cabo sus actividades diarias en el trabajo ya que no logra concentrarse. Refiere preocupación excesiva e incontrolable sobre múltiples aspectos de su vida (trabajo, salud, familia). Nota fatiga constante, a pesar de dormir suficientes horas y tensión muscular, especialmente en los hombros y el cuello. AEA: niega episodios similares previos. AP: No tabaquismo. Niega consumo de alcohol u otras drogas. No recibe medicamentos. Examen Físico: PA 120/80 mmHg. Buen estado general. Bien hidratado y perfundido. Cuello: eje bien centrado. No se ve ni se palpa glándula tiroides. Contractura de musculatura cervical y de hombros. CV: RR 80 lpm. Sin soplos. PP MAV presente bilateral. Resto del examen físico sin alteraciones.\n\n¿Cuándo volverá a citar a este paciente?",
    "options": [
      "a. En 2 semanas",
      "b. En 6 semanas",
      "c. En 8 semanas",
      "d. Luego de 2 semanas si no responde al tratamiento"
    ],
    "answer": [
      "a. En 2 semanas"
    ],
    "comment": "Correcta: a. Tras iniciar tratamiento con un ISRS (y eventualmente una benzodiacepina transitoria), se debe programar un control presencial cercano a las 2 semanas para evaluar la adherencia, tolerancia, aparición de efectos adversos iniciales, evolución clínica y eventualmente titular la dosis o ajustar el esquema, sin esperar 6 a 8 semanas ni condicionar la cita solo a la falta de respuesta (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 27,
    "id": 297,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Trastornos de ansiedad y pánico",
    "question": "VIÑETA 6: Juan, 35 años, Empleado administrativo. Casado, vive con su esposa y sus suegros, en la casa de éstos últimos. Motivo de Consulta: nerviosismo. Juan refiere que desde hace al menos seis meses ha estado experimentando una sensación constante de preocupación y nerviosismo, sin una causa aparente. Estos síntomas se han intensificado en las últimas semanas y le están dificultando llevar a cabo sus actividades diarias en el trabajo ya que no logra concentrarse. Refiere preocupación excesiva e incontrolable sobre múltiples aspectos de su vida (trabajo, salud, familia). Nota fatiga constante, a pesar de dormir suficientes horas y tensión muscular, especialmente en los hombros y el cuello. AEA: niega episodios similares previos. AP: No tabaquismo. Niega consumo de alcohol u otras drogas. No recibe medicamentos. Examen Físico: PA 120/80 mmHg. Buen estado general. Bien hidratado y perfundido. Cuello: eje bien centrado. No se ve ni se palpa glándula tiroides. Contractura de musculatura cervical y de hombros. CV: RR 80 lpm. Sin soplos. PP MAV presente bilateral. Resto del examen físico sin alteraciones.\n\nCon respecto al tratamiento no farmacológico en este paciente qué recomendaciones serían beneficiosas",
    "options": [
      "a. Recomendar meditación y mindfulness ya que han demostrado ser beneficiosas",
      "b. Trabajar horas extras e intentar ponerse al día con el trabajo para disminuir la ansiedad",
      "c. Ignorar las preocupaciones y evitarlas con actividades que lo distraigan",
      "d. Actividad física extenuante al finalizar el día para mejorar el descanso en la noche."
    ],
    "answer": [
      "a. Recomendar meditación y mindfulness ya que han demostrado ser beneficiosas"
    ],
    "comment": "Correcta: a. Las técnicas de relajación, meditación y mindfulness cuentan con sólida evidencia como intervenciones no farmacológicas coadyuvantes para reducir la activación fisiológica y la rumiación en el trastorno de ansiedad generalizada. Trabajar horas extras aumenta el estrés, la evitación cognitiva perpetúa la ansiedad y el ejercicio extenuante nocturno empeora la higiene del sueño (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 28,
    "id": 298,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "VIÑETA 6: Juan, 35 años, Empleado administrativo. Casado, vive con su esposa y sus suegros, en la casa de éstos últimos. Motivo de Consulta: nerviosismo.\n\nCon respecto a este mismo paciente, según la clasificación de Salvador y Pradere, ¿qué tipo de hogar describe mejor la situación de Juan de 35 años, quien está casado y que vive con su esposa y sus suegros?",
    "options": [
      "a. Hogar Biparental",
      "b. Hogar Extendido biparental",
      "c. Hogar monoparental",
      "d. Hogar Compuesto biparental"
    ],
    "answer": [
      "b. Hogar Extendido biparental"
    ],
    "comment": "Correcta: b. De acuerdo con la clasificación de tipos de hogar (Salvador y Pradere / tipología sociodemográfica), un núcleo conyugal biparental (Juan y su esposa) que convive con otros familiares consanguíneos o afines (sus suegros) conforma un hogar extendido biparental. El hogar compuesto incluye personas sin vínculo de parentesco, y el biparental simple no incluye otros parientes (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 29,
    "id": 299,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "VIÑETA 6: Juan, 35 años, Empleado administrativo. Casado, vive con su esposa y sus suegros, en la casa de éstos últimos. Motivo de Consulta: nerviosismo.\n\nDurante la consulta, el paciente expresa que su relación con su esposa se ha deteriorado debido al estrés por cuidar a sus suegros. ¿Cuál sería la mejor estrategia de intervención?",
    "options": [
      "a. Referir al paciente a terapia matrimonial",
      "b. Recomendar una terapia individual para el paciente",
      "c. Puede tratarse de una crisis normativa e intenta profundizar en la situación",
      "d. Sugiere la posibilidad de que la pareja se vaya a vivir a otro lugar"
    ],
    "answer": [
      "c. Puede tratarse de una crisis normativa e intenta profundizar en la situación"
    ],
    "comment": "Correcta: c. El cuidado de los padres/suegros mayores y los reajustes en la convivencia intergeneracional representan transiciones previsibles del ciclo vital familiar (crisis normativas o evolutivas). El abordaje inicial del médico de familia consiste en explorar y profundizar en la situación familiar, los recursos de apoyo y la distribución de roles antes de derivar automáticamente o dar consejos directivos como mudarse (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 30,
    "id": 300,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "Sobre la influencia de las familias en él proceso de salud-enfermedad, cuál de las siguientes afirmaciones es correcta?",
    "options": [
      "a. Las familias no tienen ningún impacto en la salud de sus miembros",
      "b. Las dinámicas familiares pueden influir tanto positiva como negativamente en la salud de sus integrantes",
      "c. Sólo las relaciones conflictivas afectan la salud de los individuos",
      "d. Los hábitos familiares no tienen relación con la salud individual"
    ],
    "answer": [
      "b. Las dinámicas familiares pueden influir tanto positiva como negativamente en la salud de sus integrantes"
    ],
    "comment": "Correcta: b. Desde el enfoque sistémico de la Medicina Familiar, la familia ejerce una influencia bidireccional en el proceso salud-enfermedad: puede operar como red de contención, cuidado y hábitos saludables (factor protector), o bien como fuente de estrés crónico, sobrecarga o pautas disfuncionales que favorecen la enfermedad (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 33,
    "id": 301,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Depresión (adolescencia y adulto mayor)",
    "question": "La depresión es la enfermedad psiquiátrica más frecuente en personas mayores de 60 años. ¿Cuál de los siguientes Constituye con: un factor protector en la prevención primaria de la depresión en el adulto mayor?",
    "options": [
      "a. Sentimientos de autoestima elevada.",
      "b. Asistirá a controles regulares en salud.",
      "c. Tener una adecuada red de apoyo.",
      "d. Pertenecer a una familia nuclear."
    ],
    "answer": [
      "c. Tener una adecuada red de apoyo."
    ],
    "comment": "Correcta: c. El sostén social y contar con una adecuada red de apoyo (vínculos familiares, comunitarios y de pares) constituye uno de los principales factores protectores frente a la depresión y el aislamiento en las personas mayores. La autoestima elevada por sí sola, los controles médicos aislados o la estructura nuclear per se no garantizan dicha protección social (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 34,
    "id": 302,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "Según la Encuesta Nacional sobre Consumo de Drogas en Población General Uruguaya, se estima que para todas las drogas él consumo, tanto en magnitud como en intensidad, es mayor en varones que en las mujeres, excepto para:",
    "options": [
      "a. Psicofármacos",
      "b. Marihuana",
      "c. Alcohol",
      "d. Tabaco"
    ],
    "answer": [
      "a. Psicofármacos"
    ],
    "comment": "Correcta: a. Según los datos de la Encuesta Nacional sobre Consumo de Drogas en Población General de Uruguay (Junta Nacional de Drogas), la prevalencia e intensidad de consumo de sustancias como alcohol, tabaco y marihuana es superior en varones, con la única excepción de los psicofármacos (tranquilizantes y antidepresivos), cuyo consumo es mayor en mujeres (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 39,
    "id": 303,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "VIÑETA 7: Juan tiene 58 años, fumador desde la adolescencia. “Empecé como una forma de sentirme grande, pero me di cuenta que al poco tiempo el cigarro me organizó la vida. Vivía en función del cigarro. Lo pude dejar a los 45 años, hasta hace dos meses que después que me despidieron del trabajo. No pude con la situación, no me lo esperaba. Tendría que dejar de fumar, ayuda con la ansiedad. ¡Esa es la verdad!”. Concurre a la consulta con el cirujano para evaluar posible cirugía de hernia \"que me viene complicando”. Ante la indicación de cesación de tabaquismo por la eventual cirugía, Juan refiere: “pah... lo dejaría obligado, lo he pensado… pero se que justo en este momento no voy a poder”.\n\nSobre la viñeta - Identifica (según Prochaska y Di Clemente) la etapa de motivación para el cambio en la que Juan se encuentra en el momento de la consulta preoperatoria con el cirujano.",
    "options": [
      "a. Mantenimiento.",
      "b. Contemplación.",
      "c. Pre-contemplacion.",
      "d. Determinación."
    ],
    "answer": [
      "b. Contemplación."
    ],
    "comment": "Correcta: b. Según el modelo transteórico de Prochaska y DiClemente, Juan se encuentra en etapa de Contemplación: reconoce que fumar es un problema y ha pensado en dejarlo («tendría que dejar de fumar... lo he pensado»), pero experimenta marcada ambivalencia (percibe que le ayuda con la ansiedad y siente que en este momento no podrá) sin comprometerse aún con una fecha o plan concreto de acción. No es precontemplación (no niega el problema) ni determinación/preparación o mantenimiento (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 40,
    "id": 304,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "VIÑETA 7: Juan tiene 58 años, fumador desde la adolescencia. “Empecé como una forma de sentirme grande, pero me di cuenta que al poco tiempo el cigarro me organizó la vida. Vivía en función del cigarro. Lo pude dejar a los 45 años, hasta hace dos meses que después que me despidieron del trabajo. No pude con la situación, no me lo esperaba. Tendría que dejar de fumar, ayuda con la ansiedad. ¡Esa es la verdad!”. Concurre a la consulta con el cirujano para evaluar posible cirugía de hernia \"que me viene complicando”. Ante la indicación de cesación de tabaquismo por la eventual cirugía, Juan refiere: “pah... lo dejaría obligado, lo he pensado… pero se que justo en este momento no voy a poder”.\n\nSobre la viñeta - ¿Qué intervenciones recomendarías según la etapa de motivación para el cambio identificada?",
    "options": [
      "a. Trabajar sobre la prevención de recaídas.",
      "b. Identificar los riesgos de mantener la conducta.",
      "c. Mostrar la ambivalencia de la conducta.",
      "d. Hacer foco en la cirugía y dejar de lado la cesación."
    ],
    "answer": [
      "c. Mostrar la ambivalencia de la conducta."
    ],
    "comment": "Correcta: c. En la etapa de Contemplación, la intervención motivacional central consiste en explorar y devolver al paciente la ambivalencia de su conducta (balance decisional entre los motivos para dejar de fumar, como la cirugía y su salud, y los motivos por los que mantiene el consumo, como el manejo de la ansiedad), fortaleciendo su autoeficacia (recordando que ya logró dejar a los 45 años). La prevención de recaídas corresponde a la etapa de mantenimiento y la identificación pura de riesgos a la precontemplación (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2024"
  },
  {
    "numb": 1,
    "id": 305,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Discapacidad y accesibilidad",
    "question": "VIÑETA 1: Agustina, 28 años. Concurre con su madre. Escolaridad: primaria en escuela de sordos, cursó hasta 1ero de liceo. Trabaja en una papelería. Vive con sus padres y 3 hermanos. MC: Solicita retirar implante subdérmico que tiene hace 3 años por deseos concepcionales. AP: Sordera diagnosticada al año de vida. Se comunica con lengua de señas uruguaya (LSU) y sabe leer frases simples en español. Su familia no maneja con fluidez LSU. Agustina participa en la comunidad sorda. Hace 2 años está en pareja con Marcos que también es sordo. El médico no maneja LSU. Durante la consulta, la madre se comunica con Agustina con gestos y señas y habla con el médico en español, explicando que la familia no está de acuerdo con que se saque el implante, que no creen que ella deba tener hijos, pero que Agustina y Marcos no lo entienden.\n\nSeñale cómo es la mejor forma de referirse a personas como Agustina según la Convención de los Derechos de las Personas con Discapacidad:",
    "options": [
      "a. Minusválido auditivo",
      "b. Discapacitado auditivo",
      "c. Persona con discapacidad auditiva",
      "d. Persona con capacidades diferentes."
    ],
    "answer": [
      "c. Persona con discapacidad auditiva"
    ],
    "comment": "Correcta: c. Según el modelo social de la discapacidad consagrado en la Convención sobre los Derechos de las Personas con Discapacidad (ONU), se debe utilizar un lenguaje centrado en la persona («persona con discapacidad auditiva»), anteponiendo la condición de sujeto de derechos a la deficiencia. Términos como «minusválido», «discapacitado» o eufemismos como «capacidades diferentes» son inadecuados o estigmatizantes (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 2,
    "id": 306,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Discapacidad y accesibilidad",
    "question": "VIÑETA 1: Agustina, 28 años. Concurre con su madre. Escolaridad: primaria en escuela de sordos, cursó hasta 1ero de liceo. Trabaja en una papelería. Vive con sus padres y 3 hermanos. MC: Solicita retirar implante subdérmico que tiene hace 3 años por deseos concepcionales. AP: Sordera diagnosticada al año de vida. Se comunica con lengua de señas uruguaya (LSU) y sabe leer frases simples en español. Su familia no maneja con fluidez LSU. Agustina participa en la comunidad sorda. Hace 2 años está en pareja con Marcos que también es sordo. El médico no maneja LSU. Durante la consulta, la madre se comunica con Agustina con gestos y señas y habla con el médico en español, explicando que la familia no está de acuerdo con que se saque el implante, que no creen que ella deba tener hijos, pero que Agustina y Marcos no lo entienden.\n\nEn cuanto a las barreras en el acceso a la atención de la salud:",
    "options": [
      "a. Las barreras físicas son las que limitan el acceso en este caso",
      "b. La presencia de la madre derriba la barrera de comunicación",
      "c. La barrera de comunicación podría ser derribada si hubiera disponibilidad de intérprete en el centro de salud",
      "d. La barrera de comunicación se mantiene dado que el médico desconoce la lengua de señas uruguaya."
    ],
    "answer": [
      "c. La barrera de comunicación podría ser derribada si hubiera disponibilidad de intérprete en el centro de salud",
      "d. La barrera de comunicación se mantiene dado que el médico desconoce la lengua de señas uruguaya."
    ],
    "comment": "Correctas: c y d. En esta situación existe una barrera comunicacional (no física), ya que el profesional no maneja la lengua de señas uruguaya (LSU) y la madre no reemplaza a un intérprete calificado —además de tener un conflicto de intereses con el deseo de su hija y no manejar fluidamente la LSU—. Por lo tanto, la barrera de comunicación persiste y podría superarse garantizando la disponibilidad de un intérprete de LSU en el centro de salud (a y b incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 3,
    "id": 307,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Discapacidad y accesibilidad",
    "question": "VIÑETA 1: Agustina, 28 años. Concurre con su madre. Escolaridad: primaria en escuela de sordos, cursó hasta 1ero de liceo. Trabaja en una papelería. Vive con sus padres y 3 hermanos. MC: Solicita retirar implante subdérmico que tiene hace 3 años por deseos concepcionales. AP: Sordera diagnosticada al año de vida. Se comunica con lengua de señas uruguaya (LSU) y sabe leer frases simples en español. Su familia no maneja con fluidez LSU. Agustina participa en la comunidad sorda. Hace 2 años está en pareja con Marcos que también es sordo. El médico no maneja LSU. Durante la consulta, la madre se comunica con Agustina con gestos y señas y habla con el médico en español, explicando que la familia no está de acuerdo con que se saque el implante, que no creen que ella deba tener hijos, pero que Agustina y Marcos no lo entienden.\n\nQué considera que debe hacer el médico para un abordaje adecuado de esta situación:",
    "options": [
      "a. Decirle a la madre que Agustina debe seguir usando anticoncepción",
      "b. Explicarle a la madre que Agustina debe ser valorada por psicólogo antes de sacarse el implante",
      "c. Decirle que la familia debe contratar un intérprete de LSU para poder tener una consulta con Agustina",
      "d. Explicar a la madre que muchas personas sordas pueden criar a sus hijos y ser independientes."
    ],
    "answer": [
      "d. Explicar a la madre que muchas personas sordas pueden criar a sus hijos y ser independientes."
    ],
    "comment": "Correcta: d. El médico debe desarticular los prejuicios y la sobreprotección familiar, explicando que las personas sordas tienen plena capacidad para maternar/paternar y llevar una vida independiente. Imponer anticoncepción o exigir evaluación psicológica vulnera su autonomía (a y b incorrectas), y es el sistema de salud —no la familia— quien debe garantizar la accesibilidad con intérprete (c incorrecta).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 4,
    "id": 308,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Discapacidad y accesibilidad",
    "question": "VIÑETA 1: Agustina, 28 años. Concurre con su madre. Escolaridad: primaria en escuela de sordos, cursó hasta 1ero de liceo. Trabaja en una papelería. Vive con sus padres y 3 hermanos. MC: Solicita retirar implante subdérmico que tiene hace 3 años por deseos concepcionales. AP: Sordera diagnosticada al año de vida. Se comunica con lengua de señas uruguaya (LSU) y sabe leer frases simples en español. Su familia no maneja con fluidez LSU. Agustina participa en la comunidad sorda. Hace 2 años está en pareja con Marcos que también es sordo. El médico no maneja LSU. Durante la consulta, la madre se comunica con Agustina con gestos y señas y habla con el médico en español, explicando que la familia no está de acuerdo con que se saque el implante, que no creen que ella deba tener hijos, pero que Agustina y Marcos no lo entienden.\n\nSegún los derechos y principios que plantean las recomendaciones del Ministerio de Salud de Uruguay para el abordaje de la salud sexual y reproductiva, Agustina y Marcos pueden tomar sus propias decisiones en cuanto a la maternidad/paternidad:",
    "options": [
      "a. Por el principio de autonomía",
      "b. Por el principio de beneficencia",
      "c. Si cuentan con la aprobación por escrito de sus padres",
      "d. Después de haber recibido una recomendación favorable de un comité de ética médica."
    ],
    "answer": [
      "a. Por el principio de autonomía"
    ],
    "comment": "Correcta: a. Las guías del MSP de Uruguay y la Convención sobre los Derechos de las Personas con Discapacidad reconocen la plena capacidad jurídica y reproductiva de las personas con discapacidad sensorial bajo el principio bioético de autonomía. No requieren autorización parental ni aval de un comité de ética para decidir sobre su fertilidad (c y d incorrectas), y no se fundamenta en paternalismo o beneficencia externa (b incorrecta).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 5,
    "id": 309,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Diabetes Mellitus",
    "question": "VIÑETA 2: Ramón, 57 años. Procedente de Rincón del Cerro. Vive con su esposa. Necesidades básicas satisfechas. Presenta obesidad grado 1, hipertensión arterial de larga data en tratamiento con enalapril 5 mg cada 12 horas y amlodipina 10 mg día, ex tabaquista. Con diagnóstico de diabetes mellitus tipo 2 hace 15 años en tratamiento con metformina 850 mg cada 8 horas, hace 3 meses HbA1c 8,2%. Presenta hace 6 meses filtrados glomerulares de 41 mL/min/1.73 m², en más de dos determinaciones, con microalbuminuria negativa.\n\nEl objetivo de hemoglobina glicada más recomendado y seguro para nuestro paciente debe ser:",
    "options": [
      "a. Inferior a 5.4%",
      "b. Entre 5.5% a 6%",
      "c. Entre 6% a 7%",
      "d. Entre 7.1% a 8%"
    ],
    "answer": [
      "c. Entre 6% a 7%"
    ],
    "comment": "Correcta: c. En un adulto de 57 años sin fragilidad ni comorbilidades limitantes de la expectativa de vida, las guías (ADA) recomiendan una meta estándar de HbA1c <7% (entre 6% y 7%) para reducir la progresión de complicaciones microvasculares (como su enfermedad renal crónica estadio 3b) sin exponerse al riesgo excesivo de hipoglucemias de metas demasiado estrictas (<6%) ni ser excesivamente permisivo (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 6,
    "id": 310,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Diabetes Mellitus",
    "question": "VIÑETA 2: Ramón, 57 años. Procedente de Rincón del Cerro. Vive con su esposa. Necesidades básicas satisfechas. Presenta obesidad grado 1, hipertensión arterial de larga data en tratamiento con enalapril 5 mg cada 12 horas y amlodipina 10 mg día, ex tabaquista. Con diagnóstico de diabetes mellitus tipo 2 hace 15 años en tratamiento con metformina 850 mg cada 8 horas, hace 3 meses HbA1c 8,2%. Presenta hace 6 meses filtrados glomerulares de 41 mL/min/1.73 m², en más de dos determinaciones, con microalbuminuria negativa.\n\n¿Qué conducta tomaría sobre su tratamiento antidiabético con metformina?",
    "options": [
      "a. Mantener el mismo tratamiento",
      "b. Suspender el tratamiento",
      "c. Aumentar la dosis",
      "d. Reducir la dosis al 50%."
    ],
    "answer": [
      "d. Reducir la dosis al 50%."
    ],
    "comment": "Correcta: d. Con un filtrado glomerular estimado (FGe) entre 30 y 44 mL/min/1.73 m² (en este caso 41 mL/min/1.73 m²), la metformina no está contraindicada (se suspende recién con FGe <30), pero debe reducirse la dosis al 50% (máximo 1000 mg/día) y monitorizar periódicamente la función renal. Mantener o aumentar 2550 mg/día incrementa el riesgo de acumulación, y suspenderla es innecesario (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 7,
    "id": 311,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Diabetes Mellitus",
    "question": "VIÑETA 2: Ramón, 57 años. Procedente de Rincón del Cerro. Vive con su esposa. Necesidades básicas satisfechas. Presenta obesidad grado 1, hipertensión arterial de larga data en tratamiento con enalapril 5 mg cada 12 horas y amlodipina 10 mg día, ex tabaquista. Con diagnóstico de diabetes mellitus tipo 2 hace 15 años en tratamiento con metformina 850 mg cada 8 horas, hace 3 meses HbA1c 8,2%. Presenta hace 6 meses filtrados glomerulares de 41 mL/min/1.73 m², en más de dos determinaciones, con microalbuminuria negativa.\n\n¿Cuál de los siguientes es un efecto adverso de la metformina que puede presentarse en este paciente?",
    "options": [
      "a. Estado hiperosmolar euglucémico",
      "b. Acidosis láctica",
      "c. Edemas de miembros inferiores",
      "d. Infecciones genitourinarias."
    ],
    "answer": [
      "b. Acidosis láctica"
    ],
    "comment": "Correcta: b. La acidosis láctica asociada a metformina es un efecto adverso poco frecuente pero grave, cuyo riesgo aumenta en pacientes con deterioro de la función renal debido a la menor depuración del fármaco. Los edemas son típicos de tiazolidinedionas o amlodipina, y las infecciones genitourinarias y la cetoacidosis euglucémica son características de los iSGLT2 (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 8,
    "id": 312,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Diabetes Mellitus",
    "question": "VIÑETA 2: Ramón, 57 años. Procedente de Rincón del Cerro. Vive con su esposa. Necesidades básicas satisfechas. Presenta obesidad grado 1, hipertensión arterial de larga data en tratamiento con enalapril 5 mg cada 12 horas y amlodipina 10 mg día, ex tabaquista. Con diagnóstico de diabetes mellitus tipo 2 hace 15 años en tratamiento con metformina 850 mg cada 8 horas, hace 3 meses HbA1c 8,2%. Presenta hace 6 meses filtrados glomerulares de 41 mL/min/1.73 m², en más de dos determinaciones, con microalbuminuria negativa.\n\nSegún las nuevas recomendaciones de la Asociación Americana de Diabetes, ¿qué grupo farmacológico antidiabético oral beneficiaría a este paciente?",
    "options": [
      "a. Inhibidores del cotransportador sodio-glucosa tipo 2",
      "b. Sulfonilureas",
      "c. Tiazolidinedionas",
      "d. Inhibidores de la dipeptidil peptidasa-4."
    ],
    "answer": [
      "a. Inhibidores del cotransportador sodio-glucosa tipo 2"
    ],
    "comment": "Correcta: a. La ADA recomienda los inhibidores del cotransportador sodio-glucosa tipo 2 (iSGLT2) como terapia preferente en pacientes con DM2 y enfermedad renal crónica (FGe ≥20 mL/min/1.73 m²), ya que demuestran un beneficio comprobado en la reducción de la progresión renal y eventos cardiovasculares, además de contribuir al descenso de peso y de la HbA1c (b, c y d no aportan nefroprotección directa).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 9,
    "id": 313,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Diabetes Mellitus",
    "question": "VIÑETA 2: Ramón, 57 años. Procedente de Rincón del Cerro. Vive con su esposa. Necesidades básicas satisfechas. Presenta obesidad grado 1, hipertensión arterial de larga data en tratamiento con enalapril 5 mg cada 12 horas y amlodipina 10 mg día, ex tabaquista. Con diagnóstico de diabetes mellitus tipo 2 hace 15 años en tratamiento con metformina 850 mg cada 8 horas, hace 3 meses HbA1c 8,2%. Presenta hace 6 meses filtrados glomerulares de 41 mL/min/1.73 m², en más de dos determinaciones, con microalbuminuria negativa.\n\n¿Cuál de los siguientes fármacos tiene mayormente excreción por heces, resultando útil para el paciente?",
    "options": [
      "a. Gliclazida",
      "b. Sitagliptina",
      "c. Metformina",
      "d. Linagliptina."
    ],
    "answer": [
      "d. Linagliptina."
    ],
    "comment": "Correcta: d. La linagliptina es un inhibidor de la DPP-4 cuya eliminación es predominantemente biliar y fecal (aproximadamente 80-85%), por lo que no requiere ajuste de dosis en ningún estadio de enfermedad renal crónica. En cambio, la metformina y la sitagliptina tienen excreción renal relevante, y la gliclazida también elimina metabolitos por vía renal con riesgo de hipoglucemia (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 10,
    "id": 314,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "VIÑETA 3: Paciente hombre de 25 años sano, estudiante de Facultad de Ingeniería que reside en Montevideo consulta en forma espontánea en Policlínica de su barrio de la RAP Metropolitana. Refiere desde ayer al levantarse odinofagia que aumenta de intensidad y en el momento actual le impide alimentarse, tolerando solo líquidos fríos. Fiebre de 38,5º y cefalea. Niega rinorrea, tos o disnea. Al examen: Buen estado general, 38,7º axilar, algo sudoroso. BF: Roja, congestiva, amígdalas con exudado blanquecino, bilaterales. LG: Adenomegalias dolorosas móviles en cuello, bilaterales. PP: Eupneico, MAV presente bilateralmente sin estertores.\n\nEn relación al diagnóstico presuntivo:",
    "options": [
      "a. Los elementos clínicos son insuficientes para realizarlo",
      "b. Es una faringitis aguda bacteriana",
      "c. Es una faringitis aguda viral",
      "d. Se trata de Gripe."
    ],
    "answer": [
      "b. Es una faringitis aguda bacteriana"
    ],
    "comment": "Correcta: b. El paciente presenta los 4 criterios clínicos de Centor: fiebre (>38 °C), exudado amigdalino blanquecino, adenopatías cervicales anteriores dolorosas y ausencia de tos/rinorrea (síntomas catarrales). Esta clínica orienta fuertemente a una faringoamigdalitis aguda bacteriana y permite establecer el diagnóstico presuntivo clínico (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 11,
    "id": 315,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "VIÑETA 3: Paciente hombre de 25 años sano, estudiante de Facultad de Ingeniería que reside en Montevideo consulta en forma espontánea en Policlínica de su barrio de la RAP Metropolitana. Refiere desde ayer al levantarse odinofagia que aumenta de intensidad y en el momento actual le impide alimentarse, tolerando solo líquidos fríos. Fiebre de 38,5º y cefalea. Niega rinorrea, tos o disnea. Al examen: Buen estado general, 38,7º axilar, algo sudoroso. BF: Roja, congestiva, amígdalas con exudado blanquecino, bilaterales. LG: Adenomegalias dolorosas móviles en cuello, bilaterales. PP: Eupneico, MAV presente bilateralmente sin estertores.\n\nEn relación a la etiología del cuadro, ¿qué opción es correcta?",
    "options": [
      "a. En la mayoría de los casos esta afección es de causa polimicrobiana",
      "b. Comparte igual etiología que el Resfriado Común",
      "c. Estreptococo Betahemolítico del grupo A es uno de los gérmenes causantes",
      "d. Virus de la Influenza."
    ],
    "answer": [
      "c. Estreptococo Betahemolítico del grupo A es uno de los gérmenes causantes"
    ],
    "comment": "Correcta: c. El agente bacteriano más frecuente e importante en la faringitis aguda bacteriana es el Streptococcus pyogenes (Estreptococo betahemolítico del grupo A). Aunque la mayoría de las faringitis en adultos son virales, ante un cuadro bacteriano típico con 4 criterios de Centor sin síntomas catarrales, el EBHGA es el principal germen implicado (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 12,
    "id": 316,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "VIÑETA 3: Paciente hombre de 25 años sano, estudiante de Facultad de Ingeniería que reside en Montevideo consulta en forma espontánea en Policlínica de su barrio de la RAP Metropolitana. Refiere desde ayer al levantarse odinofagia que aumenta de intensidad y en el momento actual le impide alimentarse, tolerando solo líquidos fríos. Fiebre de 38,5º y cefalea. Niega rinorrea, tos o disnea. Al examen: Buen estado general, 38,7º axilar, algo sudoroso. BF: Roja, congestiva, amígdalas con exudado blanquecino, bilaterales. LG: Adenomegalias dolorosas móviles en cuello, bilaterales. PP: Eupneico, MAV presente bilateralmente sin estertores.\n\nEn relación a la evolución podemos decir que:",
    "options": [
      "a. En la mayoría de los casos evoluciona con complicaciones supuradas",
      "b. Las complicaciones más frecuentes son la glomerulonefritis postestreptocócica y la fiebre reumática",
      "c. El 50% de los casos evoluciona a una otitis media",
      "d. La mayoría de las veces el cuadro es autolimitado, con buena evolución."
    ],
    "answer": [
      "d. La mayoría de las veces el cuadro es autolimitado, con buena evolución."
    ],
    "comment": "Correcta: d. La faringitis aguda suele ser un cuadro autolimitado de curso benigno y buena evolución clínica en pocos días. Las complicaciones supuradas (absceso periamigdalino, otitis) y no supuradas (fiebre reumática, glomerulonefritis postestreptocócica) son infrecuentes en la práctica habitual (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 13,
    "id": 317,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "VIÑETA 3: Paciente hombre de 25 años sano, estudiante de Facultad de Ingeniería que reside en Montevideo consulta en forma espontánea en Policlínica de su barrio de la RAP Metropolitana. Refiere desde ayer al levantarse odinofagia que aumenta de intensidad y en el momento actual le impide alimentarse, tolerando solo líquidos fríos. Fiebre de 38,5º y cefalea. Niega rinorrea, tos o disnea. Al examen: Buen estado general, 38,7º axilar, algo sudoroso. BF: Roja, congestiva, amígdalas con exudado blanquecino, bilaterales. LG: Adenomegalias dolorosas móviles en cuello, bilaterales. PP: Eupneico, MAV presente bilateralmente sin estertores.\n\nEn relación al tratamiento, es correcto afirmar que:",
    "options": [
      "a. Los criterios clínicos de CENTOR ayudan a orientar la terapéutica",
      "b. Los Criterios clínicos de ROMA IV ayudan a orientar la terapéutica",
      "c. Debe de realizarse un test rápido de antígenos antes de iniciar tratamiento",
      "d. Tiene indicación de reposo, antitérmicos y vitamina C por 5 días."
    ],
    "answer": [
      "a. Los criterios clínicos de CENTOR ayudan a orientar la terapéutica"
    ],
    "comment": "Correcta: a. Los criterios clínicos de Centor (fiebre, exudado amigdalino, adenopatías cervicales anteriores dolorosas y ausencia de tos) permiten estimar la probabilidad de etiología estreptocócica y orientar la conducta diagnóstica y terapéutica (como iniciar antibióticos ante alta probabilidad clínica sin requerir obligatoriamente test rápido previo en todos los escenarios). Roma IV evalúa trastornos digestivos funcionales y la vitamina C no tiene indicación terapéutica (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 14,
    "id": 318,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Tamizaje de cáncer de cuello uterino y mama",
    "question": "VIÑETA 4: Patricia, 25 años, concurre a consulta para realizarse control en salud. Niega APM o APQ a destacar. Realiza 3 comidas, no desayuna, consume carne, pollo, frutas y verduras variadas, no lácteos. Picotea productos de panadería con el mate. Realiza ejercicio funcional 3 veces por semana 1hr cada día. AG: Menarca 12 años. FUM: 10/07/2025. Ciclos regulares 5/30. IRS 16 años. Pareja estable hace 5 años. Nunca PAP. AI: Vacuna antigripal 05/25. Recibe 2 dosis de vacuna contra HPV a los 14 años. AF: Madre con diagnóstico de cáncer de mama a los 48 años. Al ex. Físico: Buen estado general, IMC 24. PA 120/60mmHg. Normocoloreada, bien hidratada y perfundida. CV: RR 68lpm, RBG, SSLL. PP y ABD sin alteraciones.\n\nSiguiendo la guía del MSP de 2024, para la prevención del cáncer de cuello uterino, según la edad y estado vacunal de la paciente ¿qué test de cribado solicitaría?",
    "options": [
      "a. Test de HPV",
      "b. Colposcopía",
      "c. Papanicolau",
      "d. No corresponde solicitar."
    ],
    "answer": [
      "a. Test de HPV"
    ],
    "comment": "Correcta: a. De acuerdo con la actualización de la guía del MSP de Uruguay de 2024 para el tamizaje del cáncer de cuello uterino, el test de HPV pasa a ser la prueba primaria de cribado recomendada a partir de los 25 años en mujeres (en reemplazo del Papanicolau como tamizaje inicial primario), independientemente de haber recibido la vacuna contra el HPV. La colposcopía no es un método de tamizaje poblacional (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 15,
    "id": 319,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Promoción de la salud y niveles de prevención",
    "question": "Con respecto a los test de cribado o screening, señale a qué medida de prevención corresponde:",
    "options": [
      "a. Prevención primaria",
      "b. Prevención secundaria",
      "c. Prevención terciaria",
      "d. Prevención cuaternaria."
    ],
    "answer": [
      "b. Prevención secundaria"
    ],
    "comment": "Correcta: b. Los estudios de cribado o screening tienen como objetivo la detección precoz de enfermedades en fase preclínica o asintomática para intervenir tempranamente y mejorar el pronóstico, lo cual define a la prevención secundaria. La primaria evita la aparición de la enfermedad (ej. vacunas), la terciaria reduce secuelas/rehabilita y la cuaternaria evita el sobrediagnóstico y sobretratamiento (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 16,
    "id": 320,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Tamizaje de cáncer de cuello uterino y mama",
    "question": "VIÑETA 4: Patricia, 25 años, concurre a consulta para realizarse control en salud. Niega APM o APQ a destacar. Realiza 3 comidas, no desayuna, consume carne, pollo, frutas y verduras variadas, no lácteos. Picotea productos de panadería con el mate. Realiza ejercicio funcional 3 veces por semana 1hr cada día. AG: Menarca 12 años. FUM: 10/07/2025. Ciclos regulares 5/30. IRS 16 años. Pareja estable hace 5 años. Nunca PAP. AI: Vacuna antigripal 05/25. Recibe 2 dosis de vacuna contra HPV a los 14 años. AF: Madre con diagnóstico de cáncer de mama a los 48 años. Al ex. Físico: Buen estado general, IMC 24. PA 120/60mmHg. Normocoloreada, bien hidratada y perfundida. CV: RR 68lpm, RBG, SSLL. PP y ABD sin alteraciones.\n\nSegún la guía del MSP año 2024, a qué edad y cuál test de screening solicitaría en este caso para detección precoz del cáncer de mama:",
    "options": [
      "a. Ecografía mamaria a los 48 años",
      "b. Mamografía a los 38 años",
      "c. Ecografía mamaria a los 38 años",
      "d. Mamografía a los 40 años."
    ],
    "answer": [
      "d. Mamografía a los 40 años."
    ],
    "comment": "Correcta: d. La mamografía es el método estándar de tamizaje para cáncer de mama. Según la guía del MSP de 2024, en mujeres con antecedente familiar de primer grado de cáncer de mama premenopáusico/antes de los 50 años (su madre fue diagnosticada a los 48 años), se recomienda iniciar el cribado con mamografía a partir de los 40 años (en lugar de esperar a los 50 años). La ecografía mamaria no se utiliza como screening poblacional único (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 17,
    "id": 321,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Control en salud (adolescente y adulto)",
    "question": "VIÑETA 4: Patricia, 25 años, concurre a consulta para realizarse control en salud. Niega APM o APQ a destacar. Realiza 3 comidas, no desayuna, consume carne, pollo, frutas y verduras variadas, no lácteos. Picotea productos de panadería con el mate. Realiza ejercicio funcional 3 veces por semana 1hr cada día. AG: Menarca 12 años. FUM: 10/07/2025. Ciclos regulares 5/30. IRS 16 años. Pareja estable hace 5 años. Nunca PAP. AI: Vacuna antigripal 05/25. Recibe 2 dosis de vacuna contra HPV a los 14 años. AF: Madre con diagnóstico de cáncer de mama a los 48 años. Al ex. Físico: Buen estado general, IMC 24. PA 120/60mmHg. Normocoloreada, bien hidratada y perfundida. CV: RR 68lpm, RBG, SSLL. PP y ABD sin alteraciones.\n\nEn el contexto de prevención cardiovascular en una mujer joven sin comorbilidades, ¿cuál de las siguientes intervenciones sería más adecuada?",
    "options": [
      "a. Indicar una dieta baja en hidratos de carbono y alta en proteínas animales para mejorar su perfil metabólico",
      "b. Sugerir el consumo de suplementos vitamínicos diarios para cubrir posibles carencias nutricionales",
      "c. Reforzar la continuidad de su actividad física funcional y recomendar mantener al menos 150 minutos semanales de ejercicio moderado",
      "d. Tanto la actividad física como los hábitos alimentarios son adecuados a su edad y factores de riesgo cardiovascular por lo que no sugeriría otras intervenciones."
    ],
    "answer": [
      "c. Reforzar la continuidad de su actividad física funcional y recomendar mantener al menos 150 minutos semanales de ejercicio moderado"
    ],
    "comment": "Correcta: c. En adultos sanos se recomienda realizar al menos 150 minutos semanales de actividad física aeróbica moderada (meta que Patricia alcanza con sus 3 horas semanales de funcional y que conviene reforzar). Las dietas hiperproteicas animales o los suplementos vitamínicos de rutina no tienen sustento en prevención cardiovascular primaria, y sus hábitos alimentarios sí son mejorables porque no desayuna, no consume lácteos y picotea panificados (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 18,
    "id": 322,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA 5: Raúl 88 años, concurre a repetir medicación. En el último mes ha sufrido 4 caídas, 2 de ellas nocturnas en las cuales concurre UEM y detectan HGT 0,55mg/dl en una oportunidad y 0,48mg/dl en otra. Hipertensión Arterial en tratamiento con Enalapril 20mg día y Amlodipina 5mg día, DM2 en tratamiento con Metformina 850mg vo c/8hs, Glibenclamida 5mg en la cena. Recibe Clonazepam 2mg día para descansar, refiere que si le falta \"no puede dormir\". No fracturas ni inmovilizaciones, no incontinencia. TU y TD sin elementos anormales. Última HbA1c 7,5%. EF: Buen estado general, lúcido, PA 130/70, HGT 1,10. Normocoloreado, bien hidratado y perfundido. CV: RR 88lpm, RBG, soplo sistólico 3/6. No edemas en MMII. PP: MAV +/+ sin estertores.\n\nCon respecto a Raúl, marque la opción correcta:",
    "options": [
      "a. Hay que disminuir la dosis de Metformina ya que está en dosis máxima y frecuentemente produce hipoglicemias",
      "b. El Clonazepam en la noche aumenta el riesgo de caídas nocturnas",
      "c. El uso de Amlodipina es un factor de riesgo para caídas",
      "d. La Glibenclamida es un fármaco seguro para Raúl."
    ],
    "answer": [
      "b. El Clonazepam en la noche aumenta el riesgo de caídas nocturnas"
    ],
    "comment": "Correcta: b. Las benzodiacepinas de vida media larga como el clonazepam están desaconsejadas en adultos mayores (criterios de Beers) porque producen sedación residual, deterioro psicomotor y aumentan significativamente el riesgo de caídas nocturnas. La metformina no causa hipoglucemia; las hipoglucemias nocturnas documentadas se deben a la glibenclamida (sulfonilurea de acción prolongada insegura en ancianos), y la amlodipina no es la causa principal aquí (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 19,
    "id": 323,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Diabetes Mellitus",
    "question": "VIÑETA 5: Raúl 88 años, concurre a repetir medicación. En el último mes ha sufrido 4 caídas, 2 de ellas nocturnas en las cuales concurre UEM y detectan HGT 0,55mg/dl en una oportunidad y 0,48mg/dl en otra. Hipertensión Arterial en tratamiento con Enalapril 20mg día y Amlodipina 5mg día, DM2 en tratamiento con Metformina 850mg vo c/8hs, Glibenclamida 5mg en la cena. Recibe Clonazepam 2mg día para descansar, refiere que si le falta \"no puede dormir\". No fracturas ni inmovilizaciones, no incontinencia. TU y TD sin elementos anormales. Última HbA1c 7,5%. EF: Buen estado general, lúcido, PA 130/70, HGT 1,10. Normocoloreado, bien hidratado y perfundido. CV: RR 88lpm, RBG, soplo sistólico 3/6. No edemas en MMII. PP: MAV +/+ sin estertores.\n\nCon respecto a su Diabetes qué paraclínica solicitaría para valorar el control de la enfermedad y cifras objetivo en este paciente?",
    "options": [
      "a. Glicemia basal en plasma venoso, entre 1,00 -1,26 mg/dl",
      "b. Glicemia capilar entre 1,00 y 1,40mg/dl",
      "c. PTOG a las 2 horas <=200mg/dl",
      "d. HbA1c <8%."
    ],
    "answer": [
      "d. HbA1c <8%."
    ],
    "comment": "Correcta: d. El control evolutivo de la DM2 se valora mediante la hemoglobina glicada (HbA1c). En un adulto mayor de 88 años con riesgo elevado de hipoglucemias graves y caídas, las guías recomiendan flexibilizar la meta glucémica buscando una HbA1c <8% (o 7,5%–8,5% en pacientes frágiles) para priorizar la seguridad y evitar hipoglucemias. La PTOG es un método diagnóstico, no de seguimiento, y las glucemias aisladas no reflejan el control trimestral (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 20,
    "id": 324,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA 5: Raúl 88 años, concurre a repetir medicación. En el último mes ha sufrido 4 caídas, 2 de ellas nocturnas en las cuales concurre UEM y detectan HGT 0,55mg/dl en una oportunidad y 0,48mg/dl en otra. Hipertensión Arterial en tratamiento con Enalapril 20mg día y Amlodipina 5mg día, DM2 en tratamiento con Metformina 850mg vo c/8hs, Glibenclamida 5mg en la cena. Recibe Clonazepam 2mg día para descansar, refiere que si le falta \"no puede dormir\". No fracturas ni inmovilizaciones, no incontinencia. TU y TD sin elementos anormales. Última HbA1c 7,5%. EF: Buen estado general, lúcido, PA 130/70, HGT 1,10. Normocoloreado, bien hidratado y perfundido. CV: RR 88lpm, RBG, soplo sistólico 3/6. No edemas en MMII. PP: MAV +/+ sin estertores.\n\nEn cuanto al control de salud de Raúl en policlínica marque la correcta:",
    "options": [
      "a. El carné de salud del adulto mayor es una herramienta que ayuda en la evaluación integral del adulto mayor",
      "b. La situación funcional del adulto mayor evalúa la situación física del adulto mayor",
      "c. La evaluación de la situación mental del adulto mayor comprende la evaluación de la situación cognitiva y el sueño",
      "d. El test de Pfeiffer evalúa la situación emocional del adulto mayor."
    ],
    "answer": [
      "a. El carné de salud del adulto mayor es una herramienta que ayuda en la evaluación integral del adulto mayor"
    ],
    "comment": "Correcta: a. El Carné de Salud de la Persona Mayor del MSP es un instrumento clínico estructurado para guiar la Valoración Geriátrica Integral (VGI) en el primer nivel de atención. La esfera funcional evalúa la autonomía en actividades básicas e instrumentales de la vida diaria (no solo lo físico), la esfera mental abarca lo cognitivo y lo afectivo/emocional (no el sueño), y el test de Pfeiffer evalúa el deterioro cognitivo, no el estado emocional (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 21,
    "id": 325,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Adulto mayor, valoración geriátrica y síndromes",
    "question": "VIÑETA 5: Raúl 88 años, concurre a repetir medicación. En el último mes ha sufrido 4 caídas, 2 de ellas nocturnas en las cuales concurre UEM y detectan HGT 0,55mg/dl en una oportunidad y 0,48mg/dl en otra. Hipertensión Arterial en tratamiento con Enalapril 20mg día y Amlodipina 5mg día, DM2 en tratamiento con Metformina 850mg vo c/8hs, Glibenclamida 5mg en la cena. Recibe Clonazepam 2mg día para descansar, refiere que si le falta \"no puede dormir\". No fracturas ni inmovilizaciones, no incontinencia. TU y TD sin elementos anormales. Última HbA1c 7,5%. EF: Buen estado general, lúcido, PA 130/70, HGT 1,10. Normocoloreado, bien hidratado y perfundido. CV: RR 88lpm, RBG, soplo sistólico 3/6. No edemas en MMII. PP: MAV +/+ sin estertores.\n\nCon respecto a la valoración geriátrica integral, señale cuál o cuáles de los siguientes Síndrome geriátricos presenta Raúl:",
    "options": [
      "a. Caídas e Incontinencia",
      "b. Caídas y Polifarmacia",
      "c. Caídas e Insomnio",
      "d. Caídas, Insomnio e hipoglicemias nocturnas."
    ],
    "answer": [
      "c. Caídas e Insomnio"
    ],
    "comment": "Correcta: c. Dentro de los síndromes geriátricos presentes en la historia clínica de Raúl destacan las caídas a repetición (4 en el último mes) y el insomnio (dificultad crónica para dormir dependiente de clonazepam). El paciente niega incontinencia (a incorrecta), y aunque recibe 5 fármacos y tuvo hipoglucemias nocturnas, las hipoglucemias no constituyen un síndrome geriátrico per se y el par reconocido en la pauta es caídas e insomnio (b y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 22,
    "id": 326,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Diversidad sexual y terapia hormonal",
    "question": "VIÑETA 6: Concurre a su consulta Alex, un varón trans de 21 años. Vive con sus padre, madre y hermana de 16 años con los que tiene buen vínculo. Tiene amigos y amigas, está estudiando Humanidades y trabaja en un call center. Está en pareja con una chica cis, Luciana. Recibe tratamiento de hormonización masculinizante desde hace 10 meses. Se encuentra conforme con los cambios corporales que ha tenido. Ya realizó el cambio de documento legal. Se encuentra en espera para realizar el tratamiento quirúrgico de masculinización de tórax.\n\nMarque la opción correcta con respecto a lo que es ser un varón trans como Alex:",
    "options": [
      "a. Persona con sexo biológico femenino e identidad de género masculina",
      "b. Persona con sexo biológico femenino e identidad de género femenina",
      "c. Persona con sexo biológico masculino e identidad de género masculino",
      "d. Persona con sexo biológico masculino e identidad de género femenina."
    ],
    "answer": [
      "a. Persona con sexo biológico femenino e identidad de género masculina"
    ],
    "comment": "Correcta: a. Un varón trans es una persona cuyo sexo asignado al nacer (sexo biológico) es femenino, pero cuya identidad de género vivenciada y asumida es masculina. Una persona con concordancia entre sexo biológico y género se denomina cisgénero (b y c incorrectas), y sexo masculino con identidad femenina corresponde a una mujer trans (d incorrecta).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 23,
    "id": 327,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Diversidad sexual y terapia hormonal",
    "question": "VIÑETA 6: Concurre a su consulta Alex, un varón trans de 21 años. Vive con sus padre, madre y hermana de 16 años con los que tiene buen vínculo. Tiene amigos y amigas, está estudiando Humanidades y trabaja en un call center. Está en pareja con una chica cis, Luciana. Recibe tratamiento de hormonización masculinizante desde hace 10 meses. Se encuentra conforme con los cambios corporales que ha tenido. Ya realizó el cambio de documento legal. Se encuentra en espera para realizar el tratamiento quirúrgico de masculinización de tórax.\n\n¿Cuál es la orientación sexual de Alex según lo que consta en la historia clínica?",
    "options": [
      "a. Transexual",
      "b. Homosexual",
      "c. Pansexual",
      "d. Heterosexual"
    ],
    "answer": [
      "d. Heterosexual"
    ],
    "comment": "Correcta: d. La orientación sexual refiere a la atracción afectivo-sexual hacia otras personas, y es independiente de la identidad de género. Al ser Alex un varón (identidad de género masculina) que mantiene una relación de pareja con una mujer (Luciana, chica cis), su orientación sexual es heterosexual. «Transexual» no es una orientación sexual sino una categoría vinculada a la identidad de género (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 24,
    "id": 328,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Diversidad sexual y terapia hormonal",
    "question": "VIÑETA 6: Concurre a su consulta Alex, un varón trans de 21 años. Vive con sus padre, madre y hermana de 16 años con los que tiene buen vínculo. Tiene amigos y amigas, está estudiando Humanidades y trabaja en un call center. Está en pareja con una chica cis, Luciana. Recibe tratamiento de hormonización masculinizante desde hace 10 meses. Se encuentra conforme con los cambios corporales que ha tenido. Ya realizó el cambio de documento legal. Se encuentra en espera para realizar el tratamiento quirúrgico de masculinización de tórax.\n\nSegún las guías nacionales, y la información que le aporta la historia, ¿cuál de los siguientes es el tratamiento hormonal que recibe Alex?",
    "options": [
      "a. Testosterona vía oral",
      "b. Testosterona intramuscular",
      "c. Acetato de ciproterona vía oral",
      "d. Progesterona en parches."
    ],
    "answer": [
      "b. Testosterona intramuscular"
    ],
    "comment": "Correcta: b. De acuerdo con las guías clínicas nacionales para la atención integral a personas trans del MSP, la hormonización masculinizante se realiza habitualmente con testosterona por vía intramuscular (o transdérmica en gel). La testosterona oral no se utiliza por su metabolismo de primer paso y hepatotoxicidad, mientras que el acetato de ciproterona y la progesterona no son esquemas de hormonización masculinizante (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 25,
    "id": 329,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Diversidad sexual y terapia hormonal",
    "question": "¿Cuál de los siguientes es un efecto secundario frecuente de la hormonización masculinizante?",
    "options": [
      "a. Acné vulgar",
      "b. Disfunción eréctil",
      "c. Disforia de género",
      "d. Disminución de la libido."
    ],
    "answer": [
      "a. Acné vulgar"
    ],
    "comment": "Correcta: a. El tratamiento con testosterona produce estimulación de las glándulas sebáceas, siendo el acné vulgar uno de los efectos adversos más frecuentes en los primeros meses de hormonización masculinizante. Por el contrario, la testosterona suele aumentar la libido y mejorar la disforia de género al inducir los caracteres sexuales secundarios deseados (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 26,
    "id": 330,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Cuidados espirituales y duelo",
    "question": "VIÑETA 7: Paciente de 67 años, divorciado, hipertenso desde hace 12 años tratado con enalapril 20 mg cada 12hs, dislipemia leve, IAM hace 3 años que requirió angioplastia de rescate con colocación de stent, sedentario con tratamiento posterior con AAS 325mg por día y atenolol 100mg día, cursando duelo por fallecimiento de hijo de 30 años hace 5 meses en un siniestro de tránsito. Concurre a control en policlínica de patología crónica y a repetir medicación. Trae controles de PA con registro entre 110/50 a 120/60mmhg, dice cumplir con tratamiento higiénico, dietético y medicamentoso. Refiere tener días que recuerda lo que pasó con su hijo y se siente triste, todavía no puede entender por qué le pasó eso. Realiza actividades recreativas esporádicamente con amigos como comer un asado o juntarse para jugar new com. Mantiene relación distante con ex esposa luego de divorcio. A veces relata dificultad para mantener el sueño. Al examen: lúcido, eupneico, normocoloreado. Normopeso. PA: 120/70mmhg. CV: ritmo regular 62cpm. No soplos. PP: MAV conservado bilateralmente. No estertores.\n\nCon respecto a la valoración de los cuidados espirituales en este paciente:",
    "options": [
      "a. Por la complejidad de la situación, es un paciente al que se le deben brindar cuidados espirituales avanzados",
      "b. El sentir pena por la situación, es una forma de cuidado espiritual por parte del equipo de salud",
      "c. La empatía, compasión y actitud de presencia durante la entrevista aplica a una próxima consulta",
      "d. La escucha activa ha demostrado eficacia como estrategia para abordar esta situación por parte del equipo."
    ],
    "answer": [
      "d. La escucha activa ha demostrado eficacia como estrategia para abordar esta situación por parte del equipo."
    ],
    "comment": "Correcta: d. La escucha activa es una estrategia terapéutica fundamental y eficaz en el abordaje de la dimensión espiritual y el duelo por parte de cualquier integrante del equipo de salud. La empatía, la compasión (distinta de sentir lástima o pena) y la presencia terapéutica deben aplicarse desde la consulta actual, y no se trata de un caso que requiera necesariamente cuidados espirituales avanzados especializados como primera medida (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 27,
    "id": 331,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Cuidados espirituales y duelo",
    "question": "VIÑETA 7: Paciente de 67 años, divorciado, hipertenso desde hace 12 años tratado con enalapril 20 mg cada 12hs, dislipemia leve, IAM hace 3 años que requirió angioplastia de rescate con colocación de stent, sedentario con tratamiento posterior con AAS 325mg por día y atenolol 100mg día, cursando duelo por fallecimiento de hijo de 30 años hace 5 meses en un siniestro de tránsito. Concurre a control en policlínica de patología crónica y a repetir medicación. Trae controles de PA con registro entre 110/50 a 120/60mmhg, dice cumplir con tratamiento higiénico, dietético y medicamentoso. Refiere tener días que recuerda lo que pasó con su hijo y se siente triste, todavía no puede entender por qué le pasó eso. Realiza actividades recreativas esporádicamente con amigos como comer un asado o juntarse para jugar new com. Mantiene relación distante con ex esposa luego de divorcio. A veces relata dificultad para mantener el sueño. Al examen: lúcido, eupneico, normocoloreado. Normopeso. PA: 120/70mmhg. CV: ritmo regular 62cpm. No soplos. PP: MAV conservado bilateralmente. No estertores.\n\nEn cuanto a la valoración clínica espiritual en este paciente:",
    "options": [
      "a. El mejor cuestionario para aplicar en este caso es el GUESS",
      "b. La herramienta FICA permite una valoración adecuada en este paciente",
      "c. Usar preguntas abiertas puede generar iatrogenia en este paciente, por lo que se desaconseja su uso",
      "d. Dado que lleva 5 meses desde el fallecimiento de su hijo, debe esperarse al menos 1 mes más para realizarla."
    ],
    "answer": [
      "b. La herramienta FICA permite una valoración adecuada en este paciente"
    ],
    "comment": "Correcta: b. La herramienta FICA (Fe/creencias, Importancia/influencia, Comunidad, Abordaje en la atención) es un instrumento clínico validado y ampliamente recomendado para explorar la historia espiritual mediante preguntas abiertas en la consulta médica. No requiere esperar un plazo fijo tras la pérdida ni genera iatrogenia preguntar con respeto y apertura (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 28,
    "id": 332,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Cuidados espirituales y duelo",
    "question": "VIÑETA 7: Paciente de 67 años, divorciado, hipertenso desde hace 12 años tratado con enalapril 20 mg cada 12hs, dislipemia leve, IAM hace 3 años que requirió angioplastia de rescate con colocación de stent, sedentario con tratamiento posterior con AAS 325mg por día y atenolol 100mg día, cursando duelo por fallecimiento de hijo de 30 años hace 5 meses en un siniestro de tránsito. Concurre a control en policlínica de patología crónica y a repetir medicación. Trae controles de PA con registro entre 110/50 a 120/60mmhg, dice cumplir con tratamiento higiénico, dietético y medicamentoso. Refiere tener días que recuerda lo que pasó con su hijo y se siente triste, todavía no puede entender por qué le pasó eso. Realiza actividades recreativas esporádicamente con amigos como comer un asado o juntarse para jugar new com. Mantiene relación distante con ex esposa luego de divorcio. A veces relata dificultad para mantener el sueño. Al examen: lúcido, eupneico, normocoloreado. Normopeso. PA: 120/70mmhg. CV: ritmo regular 62cpm. No soplos. PP: MAV conservado bilateralmente. No estertores.\n\nCon respecto a la valoración de la dimensión espiritual en este paciente:",
    "options": [
      "a. Dada la situación, un consejo médico adecuado es que practique una religión o técnica meditativa para mejorar su salud",
      "b. Para realizar el abordaje de este paciente, se requiere la existencia de un equipo interdisciplinario",
      "c. Dado que vive solo y no tiene vínculo con familia, el abordaje se acota al sistema de creencias personales",
      "d. Se trata de aquellos aspectos en donde el paciente manifiesta fé o se relacionan con el sentido de vida o creencias."
    ],
    "answer": [
      "d. Se trata de aquellos aspectos en donde el paciente manifiesta fé o se relacionan con el sentido de vida o creencias."
    ],
    "comment": "Correcta: d. La espiritualidad comprende la búsqueda de significado y propósito vital, los valores, la conexión consigo mismo, con los demás o con lo trascendente, incluyendo o no una práctica religiosa. El médico no debe prescribir una religión (a incorrecta), el abordaje espiritual básico corresponde al médico de atención primaria sin exigir necesariamente un equipo interdisciplinario completo (b incorrecta), y su red social incluye amigos y actividades recreativas (c incorrecta).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 29,
    "id": 333,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Cuidados espirituales y duelo",
    "question": "VIÑETA 7: Paciente de 67 años, divorciado, hipertenso desde hace 12 años tratado con enalapril 20 mg cada 12hs, dislipemia leve, IAM hace 3 años que requirió angioplastia de rescate con colocación de stent, sedentario con tratamiento posterior con AAS 325mg por día y atenolol 100mg día, cursando duelo por fallecimiento de hijo de 30 años hace 5 meses en un siniestro de tránsito. Concurre a control en policlínica de patología crónica y a repetir medicación. Trae controles de PA con registro entre 110/50 a 120/60mmhg, dice cumplir con tratamiento higiénico, dietético y medicamentoso. Refiere tener días que recuerda lo que pasó con su hijo y se siente triste, todavía no puede entender por qué le pasó eso. Realiza actividades recreativas esporádicamente con amigos como comer un asado o juntarse para jugar new com. Mantiene relación distante con ex esposa luego de divorcio. A veces relata dificultad para mantener el sueño. Al examen: lúcido, eupneico, normocoloreado. Normopeso. PA: 120/70mmhg. CV: ritmo regular 62cpm. No soplos. PP: MAV conservado bilateralmente. No estertores.\n\nPara el tratamiento no farmacológico en el contexto de cuidados espirituales en este paciente:",
    "options": [
      "a. Los cuidados espirituales son parte del tratamiento a largo plazo",
      "b. Los elementos de la dimensión espiritual del paciente contribuyen poco en el tratamiento del insomnio",
      "c. Elementos de autocuidado forman parte de la consejería a brindar en este caso",
      "d. Si este paciente es ateo, tiene menos herramientas para afrontar el duelo."
    ],
    "answer": [
      "c. Elementos de autocuidado forman parte de la consejería a brindar en este caso"
    ],
    "comment": "Correcta: c. La consejería integral en el contexto de los cuidados espirituales incluye promover el autocuidado (higiene del sueño, actividad física/recreativa, sostén en su red social). No son exclusivos del largo plazo ni excluyentes para personas ateas o agnósticas —quienes también poseen recursos de sentido y afrontamiento—, y abordar la angustia espiritual sí favorece el descanso nocturno (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 30,
    "id": 334,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Cuidados espirituales y duelo",
    "question": "VIÑETA 7: Paciente de 67 años, divorciado, hipertenso desde hace 12 años tratado con enalapril 20 mg cada 12hs, dislipemia leve, IAM hace 3 años que requirió angioplastia de rescate con colocación de stent, sedentario con tratamiento posterior con AAS 325mg por día y atenolol 100mg día, cursando duelo por fallecimiento de hijo de 30 años hace 5 meses en un siniestro de tránsito. Concurre a control en policlínica de patología crónica y a repetir medicación. Trae controles de PA con registro entre 110/50 a 120/60mmhg, dice cumplir con tratamiento higiénico, dietético y medicamentoso. Refiere tener días que recuerda lo que pasó con su hijo y se siente triste, todavía no puede entender por qué le pasó eso. Realiza actividades recreativas esporádicamente con amigos como comer un asado o juntarse para jugar new com. Mantiene relación distante con ex esposa luego de divorcio. A veces relata dificultad para mantener el sueño. Al examen: lúcido, eupneico, normocoloreado. Normopeso. PA: 120/70mmhg. CV: ritmo regular 62cpm. No soplos. PP: MAV conservado bilateralmente. No estertores.\n\nEn relación a los cuidados espirituales en este paciente:",
    "options": [
      "a. La escucha activa y la compasión deben ser realizados por personal médico",
      "b. En este paciente se puede prescindir dado que no se encuentra en cuidados paliativos",
      "c. Dado la edad del paciente debe priorizarse los mecanismos de afrontamiento a la muerte",
      "d. Los cuidados espirituales permiten un mejor afrontamiento al duelo."
    ],
    "answer": [
      "d. Los cuidados espirituales permiten un mejor afrontamiento al duelo."
    ],
    "comment": "Correcta: d. El acompañamiento espiritual ayuda a elaborar el significado de la pérdida y promueve un mejor afrontamiento del duelo. La escucha activa y compasión competen a todo el equipo de salud (no solo al médico), los cuidados espirituales no se limitan a cuidados paliativos y a los 67 años el foco aquí es la pérdida de su hijo, no su propia muerte (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 31,
    "id": 335,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Trastornos de ansiedad y pánico",
    "question": "VIÑETA 8: Marcos, 41 años, se observa desalineado, cabizbajo y su tono de voz es lento. Consulta a medicina en primer nivel de atención por dolor torácico, palpitaciones, molestias abdominales y mareos. Datos de la historia previa arrojan que ha sido valorado por cardiología descartando enfermedades orgánicas. Manifiesta estar desempleado desde hace un año debido al cierre de la empresa en la que trabajaba. Vive actualmente con su pareja y dos hijos en edad escolar. Manifiesta que los síntomas por los que ha consultado comenzaron hace aproximadamente 9 meses, presentándose de manera abrupta y provocando miedo a morirse. Estos surgen de forma recurrente y le dificultan salir de su casa. Refiere preocupación constante de repetir dichos episodios.\n\nDe acuerdo a la viñeta, vemos que José presenta una serie de síntomas que podrían ser indicadores de una problemática de salud mental. Teniendo en cuenta lo establecido en el DSM-V, ¿qué diagnóstico presuntivo establecería contemplando la sintomatología del paciente?",
    "options": [
      "a. Trastorno por estrés post traumático (TEPT)",
      "b. Ataque de pánico",
      "c. Trastorno de pánico",
      "d. Trastorno por ansiedad social."
    ],
    "answer": [
      "c. Trastorno de pánico"
    ],
    "comment": "Correcta: c. Según el DSM-5, el trastorno de pánico se caracteriza por ataques de pánico imprevistos y recurrentes (inicio abrupto con síntomas físicos como dolor torácico, palpitaciones, mareos, molestias abdominales y miedo intenso a morir, habiéndose descartado causa orgánica), seguidos durante al menos un mes (aquí 9 meses) por inquietud o preocupación continua acerca de otros ataques y un cambio desadaptativo en el comportamiento (evitación de salir de su casa). Un ataque de pánico aislado es un especificador/episodio y no el trastorno completo (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 32,
    "id": 336,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Trastornos de ansiedad y pánico",
    "question": "VIÑETA 8: Marcos, 41 años, se observa desalineado, cabizbajo y su tono de voz es lento. Consulta a medicina en primer nivel de atención por dolor torácico, palpitaciones, molestias abdominales y mareos. Datos de la historia previa arrojan que ha sido valorado por cardiología descartando enfermedades orgánicas. Manifiesta estar desempleado desde hace un año debido al cierre de la empresa en la que trabajaba. Vive actualmente con su pareja y dos hijos en edad escolar. Manifiesta que los síntomas por los que ha consultado comenzaron hace aproximadamente 9 meses, presentándose de manera abrupta y provocando miedo a morirse. Estos surgen de forma recurrente y le dificultan salir de su casa. Refiere preocupación constante de repetir dichos episodios.\n\nPodemos señalar que los síntomas de Marcos son de ansiedad. ¿Qué distingue los trastornos de ansiedad específicos, de la ansiedad generalizada?",
    "options": [
      "a. Las manifestaciones somáticas ante una amenaza futura",
      "b. La persistencia y la afectación del funcionamiento diario",
      "c. La respuesta de huida ante una amenaza específica",
      "d. La reacción real ante un peligro inminente."
    ],
    "answer": [
      "b. La persistencia y la afectación del funcionamiento diario"
    ],
    "comment": "Correcta: b. Los trastornos de ansiedad patológicos se diferencian del miedo o la ansiedad adaptativa normal por ser excesivos, persistir más allá de los períodos apropiados (habitualmente 6 meses o más) y generar malestar clínicamente significativo o deterioro en el funcionamiento cotidiano (en este caso, incapacidad para salir de su casa). La reacción ante un peligro inminente real corresponde al miedo adaptativo (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 33,
    "id": 337,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Trastornos de ansiedad y pánico",
    "question": "Según el DSM-V, ¿en base a qué criterios se diferencian entre sí los distintos trastornos de ansiedad?",
    "options": [
      "a. El tipo de objetos o situaciones que inducen el miedo, la ansiedad o las conductas evitativas",
      "b. La duración e intensidad de los síntomas y la prevalencia de cada trastorno",
      "c. La presencia de agorafobia y ataques de pánico durante al menos tres meses",
      "d. La modalidad vincular relacionada con la cultura del sujeto."
    ],
    "answer": [
      "a. El tipo de objetos o situaciones que inducen el miedo, la ansiedad o las conductas evitativas"
    ],
    "comment": "Correcta: a. Según el DSM-5, aunque todos los trastornos de ansiedad comparten características de miedo y ansiedad excesivos, se diferencian entre sí principalmente mediante el examen detallado del tipo de objetos o situaciones que inducen el miedo, la ansiedad o las conductas evitativas, junto con la ideación cognitiva asociada (b, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 34,
    "id": 338,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "VIÑETA 8: Marcos, 41 años, se observa desalineado, cabizbajo y su tono de voz es lento. Consulta a medicina en primer nivel de atención por dolor torácico, palpitaciones, molestias abdominales y mareos. Datos de la historia previa arrojan que ha sido valorado por cardiología descartando enfermedades orgánicas. Manifiesta estar desempleado desde hace un año debido al cierre de la empresa en la que trabajaba. Vive actualmente con su pareja y dos hijos en edad escolar. Manifiesta que los síntomas por los que ha consultado comenzaron hace aproximadamente 9 meses, presentándose de manera abrupta y provocando miedo a morirse. Estos surgen de forma recurrente y le dificultan salir de su casa. Refiere preocupación constante de repetir dichos episodios.\n\nLos cambios suscitados en el hogar de Marcos a raíz de su desempleo son, para él, fuente de angustia y preocupación. Si consideramos lo señalado por Rojas en relación a las transformaciones actuales que se han producido en las configuraciones familiares, ¿con qué fenómeno podríamos vincular la vivencia del paciente?",
    "options": [
      "a. La declinación del modelo familiar variable",
      "b. La caída de la fijeza en los roles de género",
      "c. El incremento de las crisis económicas familiares",
      "d. La conformación de grupos familiares cerrados."
    ],
    "answer": [
      "b. La caída de la fijeza en los roles de género"
    ],
    "comment": "Correcta: b. María Cristina Rojas describe entre las transformaciones contemporáneas de las configuraciones familiares la caída de la fijeza de los roles tradicionales de género (como el mandato del varón proveedor exclusivo). La pérdida del empleo suele desestabilizar subjetivamente a quienes siguen ligados a ese modelo tradicional, generando angustia frente al reacomodamiento de los roles en el hogar (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 35,
    "id": 339,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "VIÑETA 8: Marcos, 41 años, se observa desalineado, cabizbajo y su tono de voz es lento. Consulta a medicina en primer nivel de atención por dolor torácico, palpitaciones, molestias abdominales y mareos. Datos de la historia previa arrojan que ha sido valorado por cardiología descartando enfermedades orgánicas. Manifiesta estar desempleado desde hace un año debido al cierre de la empresa en la que trabajaba. Vive actualmente con su pareja y dos hijos en edad escolar. Manifiesta que los síntomas por los que ha consultado comenzaron hace aproximadamente 9 meses, presentándose de manera abrupta y provocando miedo a morirse. Estos surgen de forma recurrente y le dificultan salir de su casa. Refiere preocupación constante de repetir dichos episodios.\n\nDe acuerdo a los cambios en las familias planteados por Stolkiner, ¿qué podríamos afirmar sobre el grupo de personas que conviven en el hogar de Marcos?",
    "options": [
      "a. Constituye una familia extendida",
      "b. Constituye un núcleo funcional",
      "c. Constituye una unidad doméstica",
      "d. Constituye una familia ensamblada."
    ],
    "answer": [
      "c. Constituye una unidad doméstica"
    ],
    "comment": "Correcta: c. Desde la perspectiva socioantropológica y de salud colectiva planteada por Alicia Stolkiner, las transformaciones familiares llevan a conceptualizar los arreglos convivenciales que comparten un hogar y la reproducción cotidiana de la vida como «unidades domésticas», diferenciándolas del modelo normativo único de familia nuclear tradicional. En la viñeta no hay datos de familia extendida ni ensamblada (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 36,
    "id": 340,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Comunicación terapéutica y en el ámbito quirúrgico",
    "question": "VIÑETA 9: Juan de 54 años acude a la consulta con Rafael, médico de familia de la policlínica de su barrio. Desde hace algunas consultas el Dr. viene conversando con Juan sobre la derivación a cirugía para realizarse una colecistectomía laparoscópica. Juan se muestra ansioso ante esta posibilidad luego de la consulta con el cirujano.\n\nTomando en cuenta la comunicación, plantea cuál de las siguientes respuestas por parte del profesional demuestra una comunicación terapéutica:",
    "options": [
      "a. \"No se preocupe Juan, es un procedimiento de rutina. El Dr. X es un experto, no hay que tener miedo\"",
      "b. \"Es la opción para mejorar su calidad de vida, le diría la única opción. Tiene que hacerlo sin lugar a dudas\"",
      "c. \"Es esperable que estés nervioso, vamos a conversar y repasamos los pasos del procedimiento\"",
      "d. \"Ya lo conversamos, ¿te acordás? Pero te lo repito sin problema, seguro te vas a ir convencido hoy\"."
    ],
    "answer": [
      "c. \"Es esperable que estés nervioso, vamos a conversar y repasamos los pasos del procedimiento\""
    ],
    "comment": "Correcta: c. La comunicación terapéutica valida las emociones del paciente («es esperable que estés nervioso»), evita minimizar sus temores y abre un espacio de diálogo e información clara para reducir la ansiedad y favorecer la autonomía. Las otras respuestas invalidan el miedo («no hay que tener miedo»), imponen decisiones de forma paternalista o muestran impaciencia/persuasión forzada (a, b y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 37,
    "id": 341,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Desgaste por empatía y Síndrome de Burnout",
    "question": "VIÑETA 9: Rafael además de ser médico de familia en la policlínica, por la tarde desde hace algunos años es médico de cuidados paliativos de baja complejidad de la Rap metropolitana. En una oportunidad le plantea a su compañero después que termina la consulta \"estoy muy sensible, me emociono fácilmente\". Antes de que llegara Juan, vi a Julieta, tiene 26 años, entendés... y se va a morir. Esto me toca de cerca. Mi prima tenía esa edad y falleció el año pasado.\n\n¿Qué fenómeno explica su malestar?",
    "options": [
      "a. Burnout, dado que muestra signos de desapego emocional",
      "b. Desgaste por empatía por su sobreimplicación emocional",
      "c. Ansiedad generalizada secundaria ante su exposición clínica",
      "d. Crisis vocacional por el sufrimiento al que se encuentra expuesto."
    ],
    "answer": [
      "b. Desgaste por empatía por su sobreimplicación emocional"
    ],
    "comment": "Correcta: b. El desgaste por empatía (o fatiga por compasión) surge en profesionales expuestos de forma sostenida al sufrimiento grave de sus pacientes, especialmente cuando se produce una identificación personal o sobreimplicación emocional (la paciente tiene la misma edad que su prima fallecida), manifestándose como hipersensibilidad emocional. A diferencia del burnout, no se caracteriza por cinismo ni desapego emocional (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 38,
    "id": 342,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Desgaste por empatía y Síndrome de Burnout",
    "question": "VIÑETA 10: Tomás es un joven médico con seis años de experiencia. Trabaja varias horas en tres mutualistas. Últimamente siente agotamiento emocional, dificultad para concentrarse y una sensación que la explica de esta forma: El otro día me re enojé con una paciente, y la verdad... estoy con la mecha corta ... ya me da lo mismo pelearme o no... me importa nada, ya no banco nada, qué se creen ....\n\nEs probable que estemos ante:",
    "options": [
      "a. Desgaste por empatía",
      "b. Burnout",
      "c. Trastorno adaptativo con ansiedad",
      "d. Trastorno por estrés post traumático."
    ],
    "answer": [
      "b. Burnout"
    ],
    "comment": "Correcta: b. El síndrome de Burnout (desgaste profesional) se asocia a sobrecarga laboral crónica (múltiples empleos y largas jornadas) y se caracteriza por la tríada de agotamiento emocional, despersonalización/cinismo («estoy con la mecha corta, me importa nada, qué se creen») y disminución del rendimiento/realización personal (dificultad para concentrarse). A diferencia del desgaste por empatía, predominan el desapego y la irritabilidad cínica (a, c y d incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 39,
    "id": 343,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Toma de decisiones compartidas",
    "question": "VIÑETA 11: María José trabaja en varias casas de familia en Maldonado. El miércoles fue a la policlínica muy molesta y con mucho dolor abdominal. El médico le da pase al cirujano a la brevedad porque en el examen físico constata una hernia inguinal. En una de las consultas el cirujano le plantea: En función de lo que venimos conversando ... Dime qué es lo más importante para ti en este momento ... ¿cuándo hacer la cirugía? ¿Te parece antes de que empiece la temporada, así damos tiempo a la recuperación?.\n\nSegún el modelo de los tres diálogos de Barnett et al 2021, ... ¿este planteo a qué momento corresponde?",
    "options": [
      "a. Al inicio de la RMP",
      "b. A la Charla de Equipo",
      "c. A la charla de Opciones",
      "d. A la charla de Decisiones."
    ],
    "answer": [
      "d. A la charla de Decisiones."
    ],
    "comment": "Correcta: d. En el modelo de los tres diálogos (Three-Talk Model) de toma de decisiones compartidas, la «Charla de Equipo» introduce la colaboración y plantea que hay decisiones por tomar; la «Charla de Opciones» compara alternativas con sus riesgos y beneficios; y la «Charla de Decisiones» explora las preferencias y prioridades del paciente («qué es lo más importante para ti») para llegar a una decisión conjunta concreta sobre qué hacer y cuándo (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 40,
    "id": 344,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Comunicación terapéutica y en el ámbito quirúrgico",
    "question": "En los últimos años se hace referencia a la comunicación centrada en el paciente.\n\n¿Cuál de las siguientes afirmaciones refleja mejor la comunicación terapéutica como una competencia transversal en la formación en medicina?",
    "options": [
      "a. El médico debe mantener una postura neutral y evitar involucrarse emocionalmente con el paciente",
      "b. La eficacia de la consulta médica va a depender de la expertise del médico, incluyendo sus destrezas técnicas",
      "c. La escucha activa permite al médico detectar objeciones y redirigir la conversación según sus propios objetivos",
      "d. Explorar las emociones del paciente y validar sus experiencias va a facilitar la alianza terapéutica."
    ],
    "answer": [
      "d. Explorar las emociones del paciente y validar sus experiencias va a facilitar la alianza terapéutica."
    ],
    "comment": "Correcta: d. El modelo de comunicación centrada en el paciente considera la comunicación terapéutica una competencia clínica esencial basada en la empatía, la exploración de sentimientos, expectativas y vivencias, y su validación para construir una sólida alianza terapéutica. El distanciamiento afectivo rígido, el reduccionismo técnico o usar la escucha para manipular la agenda del paciente contradicen este enfoque (a, b y c incorrectas).",
    "infoQuesto": "1er Parcial 2025"
  },
  {
    "numb": 345,
    "id": 345,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Ojo rojo y patología palpebral (Orzuelo y chalazión)",
    "question": "Viñeta 1: Paciente de 20 años, antecedentes personales (AP) de atopía. Consulta por cuadro de 3 días de evolución de secreción amarilla espesa en ojo izquierdo, prurito, sensación de cuerpo extraño. Ayer comienza con la misma sintomatología en el ojo derecho. Relata visión borrosa intermitente cuando se acumula abundante secreción. Días previos cursó infección respiratoria alta.<br>1. ¿Qué diagnóstico realiza?",
    "options": [
      "a. Conjuntivitis bacteriana",
      "b. Conjuntivitis viral",
      "c. Conjuntivitis alérgica",
      "d. Es necesario cultivo de secreciones"
    ],
    "answer": [
      "a. Conjuntivitis bacteriana"
    ],
    "comment": "La secreción amarilla espesa que provoca visión borrosa intermitente al acumularse y compromete inicialmente un ojo extendiéndose rápidamente al contralateral orienta a conjuntivitis bacteriana. El diagnóstico es clínico y no requiere cultivo de rutina.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 346,
    "id": 346,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Ojo rojo y patología palpebral (Orzuelo y chalazión)",
    "question": "¿Qué tratamiento indica?",
    "options": [
      "a. Loratadina 10 mg día por 7 días",
      "b. Olopatadina 1 gota en cada ojo cada 12 hs por 7 días",
      "c. Tobramicina 1 gota en cada ojo cada 6 hs por 5 a 7 días",
      "d. Según resultado de cultivo"
    ],
    "answer": [
      "c. Tobramicina 1 gota en cada ojo cada 6 hs por 5 a 7 días"
    ],
    "comment": "Ante una conjuntivitis bacteriana aguda no complicada se indica tratamiento antibiótico tópico (como tobramicina en colirio cada 6 hs durante 5 a 7 días), además de medidas de higiene ocular.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 1: Paciente de 20 años, antecedentes personales (AP) de atopía. Consulta por cuadro de 3 días de evolución de secreción amarilla espesa en ojo izquierdo, prurito, sensación de cuerpo extraño. Ayer comienza con la misma sintomatología en el ojo derecho. Relata visión borrosa intermitente cuando se acumula abundante secreción. Días previos cursó infección respiratoria alta."
  },
  {
    "numb": 347,
    "id": 347,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Agudeza visual, Snellen y ambliopía",
    "question": "Superado completamente este cuadro, el paciente concurre a control de salud y usted le realiza el control de agudeza visual.<br>¿A qué distancia de los optotipos de la cartilla de Snellen debe situarse el paciente?",
    "options": [
      "a. 30 cm",
      "b. 5 mts",
      "c. 2 mts",
      "d. 3 mts"
    ],
    "answer": [
      "b. 5 mts"
    ],
    "comment": "La cartilla estándar de Snellen para evaluar agudeza visual lejana se utiliza habitualmente a 5 o 6 metros (20 pies), según la escala de la cartilla disponible en consultorio.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 1: Paciente de 20 años, antecedentes personales (AP) de atopía. Consulta por cuadro de 3 días de evolución de secreción amarilla espesa en ojo izquierdo, prurito, sensación de cuerpo extraño. Ayer comienza con la misma sintomatología en el ojo derecho. Relata visión borrosa intermitente cuando se acumula abundante secreción. Días previos cursó infección respiratoria alta. Superado completamente este cuadro, el paciente concurre a control de salud y usted le realiza el control de agudeza visual."
  },
  {
    "numb": 348,
    "id": 348,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Oftalmología",
    "TEMA": "Agudeza visual, Snellen y ambliopía",
    "question": "¿Cómo procedemos a la exploración si el paciente usa lentes?",
    "options": [
      "a. Se hace con los lentes puestos",
      "b. Se acerca a la mitad de distancia",
      "c. Se debe quitar los lentes",
      "d. Debe hacerlo el técnico en oftalmología"
    ],
    "answer": [
      "a. Se hace con los lentes puestos"
    ],
    "comment": "Si la persona utiliza corrección óptica habitual para lejos, la agudeza visual debe explorarse primero con sus lentes puestos para valorar la visión corregida funcional.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 1: Paciente de 20 años, antecedentes personales (AP) de atopía. Consulta por cuadro de 3 días de evolución de secreción amarilla espesa en ojo izquierdo, prurito, sensación de cuerpo extraño. Ayer comienza con la misma sintomatología en el ojo derecho. Relata visión borrosa intermitente cuando se acumula abundante secreción. Días previos cursó infección respiratoria alta. Superado completamente este cuadro, el paciente concurre a control de salud y usted le realiza el control de agudeza visual."
  },
  {
    "numb": 349,
    "id": 349,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Herpes zóster",
    "question": "Viñeta 2: Paciente sexo femenino, 80 años. AP: HTA en tratamiento con telmisartán, fibrilación auricular crónica, anticoagulada con rivaroxabán. MC: Comienza hace 4 días con dolor urente a nivel dorsal izquierdo que aumenta en intensidad progresivamente. Hace 48 hs nota máculas eritematosas donde luego aparecen múltiples vesículas transparentes que se extienden desde el sector dorsal izquierdo hasta la cara lateral de la mama del mismo lado.<br>5. ¿Qué diagnóstico realiza?",
    "options": [
      "a. Herpes zóster torácico",
      "b. Infección bacteriana de piel y partes blandas",
      "c. Varicela",
      "d. Herpes simple extenso"
    ],
    "answer": [
      "a. Herpes zóster torácico"
    ],
    "comment": "El dolor urente prodrómico seguido de máculas eritematosas y vesículas agrupadas con distribución unilateral que respeta un dermatoma torácico (sin cruzar la línea media) es característico del herpes zóster.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 350,
    "id": 350,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Herpes zóster",
    "question": "¿Qué tratamiento medicamentoso indicaría?",
    "options": [
      "a. Aciclovir crema al 5% cada 8 hs por 7 días",
      "b. Aciclovir 200 mg cada 5 hs por 7 días",
      "c. Trimetoprim sulfametoxazol 800 mg cada 12 hs por 7 días",
      "d. Valaciclovir 1 gr cada 8 hs por 7 días"
    ],
    "answer": [
      "d. Valaciclovir 1 gr cada 8 hs por 7 días"
    ],
    "comment": "El tratamiento antiviral sistémico de elección en el herpes zóster (idealmente dentro de las primeras 72 horas de aparición de las lesiones) es valaciclovir 1 g v/o cada 8 horas por 7 días (o aciclovir 800 mg 5 veces al día, no 200 mg ni tópico).",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 2: Paciente sexo femenino, 80 años. AP: HTA en tratamiento con telmisartán, fibrilación auricular crónica, anticoagulada con rivaroxabán. MC: Comienza hace 4 días con dolor urente a nivel dorsal izquierdo que aumenta en intensidad progresivamente. Hace 48 hs nota máculas eritematosas donde luego aparecen múltiples vesículas transparentes que se extienden desde el sector dorsal izquierdo hasta la cara lateral de la mama del mismo lado."
  },
  {
    "numb": 351,
    "id": 351,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Herpes zóster",
    "question": "¿Cuál es la complicación más frecuente de esta entidad?",
    "options": [
      "a. Neuralgia posherpética",
      "b. Sobreinfección dérmica",
      "c. Neuropatía motora",
      "d. Recidiva"
    ],
    "answer": [
      "a. Neuralgia posherpética"
    ],
    "comment": "La neuralgia posherpética (dolor neuropático persistente en el dermatoma afectado luego de resuelto el exantema) es la complicación más frecuente del herpes zóster, especialmente en adultos mayores.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 2: Paciente sexo femenino, 80 años. AP: HTA en tratamiento con telmisartán, fibrilación auricular crónica, anticoagulada con rivaroxabán. MC: Comienza hace 4 días con dolor urente a nivel dorsal izquierdo que aumenta en intensidad progresivamente. Hace 48 hs nota máculas eritematosas donde luego aparecen múltiples vesículas transparentes que se extienden desde el sector dorsal izquierdo hasta la cara lateral de la mama del mismo lado."
  },
  {
    "numb": 352,
    "id": 352,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Dermatología",
    "TEMA": "Herpes zóster",
    "question": "¿Qué factores de riesgo presenta esta paciente para presentar esta complicación?",
    "options": [
      "a. Retraso en el comienzo del tratamiento",
      "b. Edad avanzada",
      "c. Localización torácica",
      "d. Uso de anticoagulantes orales"
    ],
    "answer": [
      "b. Edad avanzada"
    ],
    "comment": "La edad avanzada (80 años) es el principal factor de riesgo para desarrollar neuralgia posherpética tras un episodio de herpes zóster.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 2: Paciente sexo femenino, 80 años. AP: HTA en tratamiento con telmisartán, fibrilación auricular crónica, anticoagulada con rivaroxabán. MC: Comienza hace 4 días con dolor urente a nivel dorsal izquierdo que aumenta en intensidad progresivamente. Hace 48 hs nota máculas eritematosas donde luego aparecen múltiples vesículas transparentes que se extienden desde el sector dorsal izquierdo hasta la cara lateral de la mama del mismo lado."
  },
  {
    "numb": 353,
    "id": 353,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "Viñeta 3: Paciente sexo femenino, 66 años, hace limpiezas. Vive con su esposo. AP: HTA desde los 40 años, tratamiento con enalapril 40 mg día que toma en forma irregular, tabaquista 15 cigarrillos al día desde la juventud en etapa precontemplativa. Último perfil lipídico: LDL 110, TG 186, HDL 45. MC: Dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a derecha. Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución. Al examen: buen estado general. PA 140/90 mmHg, IMC 28. MMII: sin edema de MMII. Pulso pedio ausente a derecha, pulso presente fino a izquierda.<br>9. Con respecto al valor objetivo de LDL en esta paciente señale la opción correcta:",
    "options": [
      "a. 55 mg/dl",
      "b. 75 mg/dl",
      "c. 100 mg/dl",
      "d. 130 mg/dl"
    ],
    "answer": [
      "a. 55 mg/dl"
    ],
    "comment": "La paciente presenta enfermedad arterial periférica sintomática (claudicación intermitente y pulso pedio ausente), lo que la clasifica en riesgo cardiovascular muy alto, con objetivo de LDL < 55 mg/dl (y reducción ≥50% respecto al basal).",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 354,
    "id": 354,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "Con respecto al uso de estatinas en esta paciente, marque la opción correcta:",
    "options": [
      "a. No tiene indicación",
      "b. Debe usar de baja intensidad",
      "c. Debe usar de alta intensidad",
      "d. Se indicaría hasta lograr objetivo de LDL"
    ],
    "answer": [
      "c. Debe usar de alta intensidad"
    ],
    "comment": "En pacientes con enfermedad cardiovascular aterosclerótica establecida (como la arteriopatía periférica sintomática) está indicada la terapia crónica con estatinas de alta intensidad.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 3: Paciente sexo femenino, 66 años, hace limpiezas. Vive con su esposo. AP: HTA desde los 40 años, tratamiento con enalapril 40 mg día que toma en forma irregular, tabaquista 15 cigarrillos al día desde la juventud en etapa precontemplativa. Último perfil lipídico: LDL 110, TG 186, HDL 45. MC: Dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a derecha. Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución. Al examen: buen estado general. PA 140/90 mmHg, IMC 28. MMII: sin edema de MMII. Pulso pedio ausente a derecha, pulso presente fino a izquierda."
  },
  {
    "numb": 355,
    "id": 355,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "¿Qué recomendación haría con respecto a la actividad física?",
    "options": [
      "a. Evitar caminatas",
      "b. Caminar hasta el umbral del dolor",
      "c. Caminata 500 mts por día",
      "d. Caminar 100 mts más allá del umbral del dolor"
    ],
    "answer": [
      "b. Caminar hasta el umbral del dolor"
    ],
    "comment": "En la claudicación intermitente se recomienda ejercicio físico estructurado (caminatas frecuentes) llegando hasta el umbral del dolor o molestia moderada, reposar hasta que ceda y reanudar la marcha.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 3: Paciente sexo femenino, 66 años, hace limpiezas. Vive con su esposo. AP: HTA desde los 40 años, tratamiento con enalapril 40 mg día que toma en forma irregular, tabaquista 15 cigarrillos al día desde la juventud en etapa precontemplativa. Último perfil lipídico: LDL 110, TG 186, HDL 45. MC: Dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a derecha. Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución. Al examen: buen estado general. PA 140/90 mmHg, IMC 28. MMII: sin edema de MMII. Pulso pedio ausente a derecha, pulso presente fino a izquierda."
  },
  {
    "numb": 356,
    "id": 356,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "Con respecto a la antiagregación plaquetaria, ¿qué consideraciones haría en esta paciente?",
    "options": [
      "a. Ácido acetilsalicílico 100 mg",
      "b. No tiene indicación",
      "c. Clopidogrel 150 mg",
      "d. Ácido acetilsalicílico 325 mg"
    ],
    "answer": [
      "a. Ácido acetilsalicílico 100 mg"
    ],
    "comment": "La enfermedad arterial periférica sintomática tiene indicación de antiagregación plaquetaria simple crónica con ácido acetilsalicílico 75–100 mg/día (o clopidogrel 75 mg/día) para reducir eventos cardiovasculares mayores.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 3: Paciente sexo femenino, 66 años, hace limpiezas. Vive con su esposo. AP: HTA desde los 40 años, tratamiento con enalapril 40 mg día que toma en forma irregular, tabaquista 15 cigarrillos al día desde la juventud en etapa precontemplativa. Último perfil lipídico: LDL 110, TG 186, HDL 45. MC: Dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a derecha. Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución. Al examen: buen estado general. PA 140/90 mmHg, IMC 28. MMII: sin edema de MMII. Pulso pedio ausente a derecha, pulso presente fino a izquierda."
  },
  {
    "numb": 357,
    "id": 357,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Patología arterial periférica",
    "question": "¿Cuál es la causa de muerte más frecuente en personas con arteriopatía periférica sintomática?",
    "options": [
      "a. Gangrena",
      "b. Complicaciones post amputación",
      "c. Infección generalizada",
      "d. Enfermedad cardiovascular"
    ],
    "answer": [
      "d. Enfermedad cardiovascular"
    ],
    "comment": "La arteriopatía periférica es un marcador de aterosclerosis sistémica; la principal causa de morbimortalidad en estos pacientes son los eventos cardiovasculares (cardiopatía isquémica y ACV).",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 3: Paciente sexo femenino, 66 años, hace limpiezas. Vive con su esposo. AP: HTA desde los 40 años, tratamiento con enalapril 40 mg día que toma en forma irregular, tabaquista 15 cigarrillos al día desde la juventud en etapa precontemplativa. Último perfil lipídico: LDL 110, TG 186, HDL 45. MC: Dolor en pantorrillas tipo calambre que mejora con el reposo, mayor a derecha. Aparece aproximadamente a los 200 metros de marcha de varios meses de evolución. Al examen: buen estado general. PA 140/90 mmHg, IMC 28. MMII: sin edema de MMII. Pulso pedio ausente a derecha, pulso presente fino a izquierda."
  },
  {
    "numb": 358,
    "id": 358,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Insuficiencia venosa crónica",
    "question": "Viñeta 4: Paciente masculino de 60 años, mozo desde hace más de 30 años. Motivo de consulta: Refiere un cuadro de varios meses de evolución caracterizado por sensación de pesadez, tensión muscular y dolor sordo en ambas piernas, los cuales se intensifican progresivamente hacia el final del día tras jornadas de bipedestación prolongada. Asocia edema vespertino en la región perimaleolar que mejora tras el reposo nocturno, y calambres musculares nocturnos ocasionales en las pantorrillas. Examen físico: Se evidencian trayectos venosos varicosos dilatados y tortuosos en el territorio de la vena safena interna bilateralmente. Edema perimaleolar bilateral y áreas de hiperpigmentación supramaleolar en el tercio distal de la pierna izquierda. Pulsos arteriales distales (pedios y tibiales posteriores) conservados, simétricos y de buena amplitud en ambos MMII.<br>14. ¿Cuál es la prueba complementaria de elección para evaluar la patología de este paciente?",
    "options": [
      "a. Flebografía ascendente de miembros inferiores",
      "b. Eco-Doppler venoso de miembros inferiores",
      "c. Tomografía computarizada con contraste venoso",
      "d. Eco-Doppler arterial de miembros inferiores"
    ],
    "answer": [
      "b. Eco-Doppler venoso de miembros inferiores"
    ],
    "comment": "Ante clínica típica de insuficiencia venosa crónica (pesadez vespertina, várices, edema perimaleolar e hiperpigmentación con pulsos arteriales conservados), el eco-Doppler venoso de MMII es el estudio de elección.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 359,
    "id": 359,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Insuficiencia venosa crónica",
    "question": "¿Cuál de las siguientes intervenciones constituye el pilar fundamental del tratamiento conservador de la insuficiencia venosa crónica?",
    "options": [
      "a. Reposo absoluto en cama sin movilización de tobillos",
      "b. Terapia de compresión elástica graduada",
      "c. Administración de flebotónicos por vía oral de forma profiláctica",
      "d. Aplicación de calor local en piernas durante el reposo"
    ],
    "answer": [
      "b. Terapia de compresión elástica graduada"
    ],
    "comment": "La terapia de compresión elástica graduada (junto con medidas higiénico-posturales como elevación de miembros, ejercicio de bomba muscular y evitar bipedestación prolongada) es el pilar del manejo conservador.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 4: Paciente masculino de 60 años, mozo desde hace más de 30 años. Motivo de consulta: Refiere un cuadro de varios meses de evolución caracterizado por sensación de pesadez, tensión muscular y dolor sordo en ambas piernas, los cuales se intensifican progresivamente hacia el final del día tras jornadas de bipedestación prolongada. Asocia edema vespertino en la región perimaleolar que mejora tras el reposo nocturno, y calambres musculares nocturnos ocasionales en las pantorrillas. Examen físico: Se evidencian trayectos venosos varicosos dilatados y tortuosos en el territorio de la vena safena interna bilateralmente. Edema perimaleolar bilateral y áreas de hiperpigmentación supramaleolar en el tercio distal de la pierna izquierda. Pulsos arteriales distales (pedios y tibiales posteriores) conservados, simétricos y de buena amplitud en ambos MMII."
  },
  {
    "numb": 360,
    "id": 360,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Distiroidismos (hipo e hipertiroidismo)",
    "question": "Viñeta 5: Mujer de 45 años procedente de Montevideo, casada, vive con esposo e hijos de 8 y 15 años, de profesión empresaria. MC: Concurre a consulta para control con paraclínica. Usuaria refiere que hace 3 meses comenzó con episodios de ansiedad y dificultad para conciliar el sueño. Le cuesta concentrarse en las tareas que realiza, se siente con ánimo bajo, a veces astenia y le cuesta recordar nombres de personas que conoce últimamente. De la paraclínica a destacar: TSH de 7,2 uU/ml y T4 libre: 0,5 ng/dl. (Rango normal TSH: 0,5 a 5 uU/ml y T4 libre: 0,89 - 1,76 ng/dl).<br>16. Con respecto al diagnóstico clínico:",
    "options": [
      "a. Hipotiroidismo subclínico",
      "b. Hipotiroidismo",
      "c. Hipertiroidismo",
      "d. Hipertiroidismo subclínico"
    ],
    "answer": [
      "b. Hipotiroidismo"
    ],
    "comment": "Presenta TSH elevada (7,2 uU/ml) acompañada de T4 libre descendida (0,5 ng/dl; VN 0,89–1,76), lo que define un hipotiroidismo primario clínico (manifiesto).",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 361,
    "id": 361,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Distiroidismos (hipo e hipertiroidismo)",
    "question": "¿Qué tratamiento medicamentoso indicaría?",
    "options": [
      "a. Levotiroxina 50 mcg/día",
      "b. Metimazol 5 mg/día",
      "c. Levotiroxina 50 mcg/día y clonazepam 2 mg en la noche",
      "d. Metimazol 5 mg/día y alprazolam 1 mg si ansiedad"
    ],
    "answer": [
      "a. Levotiroxina 50 mcg/día"
    ],
    "comment": "El tratamiento de elección del hipotiroidismo es la reposición hormonal con levotiroxina oral en dosis inicial individualizada (50 mcg/día en adulto joven/mediana edad sin cardiopatía), tomada en ayunas.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 5: Mujer de 45 años procedente de Montevideo, casada, vive con esposo e hijos de 8 y 15 años, de profesión empresaria. MC: Concurre a consulta para control con paraclínica. Usuaria refiere que hace 3 meses comenzó con episodios de ansiedad y dificultad para conciliar el sueño. Le cuesta concentrarse en las tareas que realiza, se siente con ánimo bajo, a veces astenia y le cuesta recordar nombres de personas que conoce últimamente. De la paraclínica a destacar: TSH de 7,2 uU/ml y T4 libre: 0,5 ng/dl. (Rango normal TSH: 0,5 a 5 uU/ml y T4 libre: 0,89 - 1,76 ng/dl)."
  },
  {
    "numb": 362,
    "id": 362,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Distiroidismos (hipo e hipertiroidismo)",
    "question": "¿Cuál es el estudio de elección para el seguimiento?",
    "options": [
      "a. T4 al mes",
      "b. TSH a los 2 meses",
      "c. TSH al mes",
      "d. T4 y T3 al mes"
    ],
    "answer": [
      "c. TSH al mes"
    ],
    "comment": "El seguimiento bioquímico del hipotiroidismo primario en tratamiento sustitutivo se realiza con dosificación de TSH (aquí indicada al mes/4–6 semanas según el control inicial).",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 5: Mujer de 45 años procedente de Montevideo, casada, vive con esposo e hijos de 8 y 15 años, de profesión empresaria. MC: Concurre a consulta para control con paraclínica. Usuaria refiere que hace 3 meses comenzó con episodios de ansiedad y dificultad para conciliar el sueño. Le cuesta concentrarse en las tareas que realiza, se siente con ánimo bajo, a veces astenia y le cuesta recordar nombres de personas que conoce últimamente. De la paraclínica a destacar: TSH de 7,2 uU/ml y T4 libre: 0,5 ng/dl. (Rango normal TSH: 0,5 a 5 uU/ml y T4 libre: 0,89 - 1,76 ng/dl)."
  },
  {
    "numb": 363,
    "id": 363,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Infección del tracto urinario (Cistitis y pielonefritis)",
    "question": "Viñeta 6: Hombre de 55 años que consulta por cuadro de 48h caracterizado por dolor al orinar y fiebre de hasta 38 °C que desciende con antitérmicos. Niega vómitos, niega dolor abdominal. AP: niega antecedentes urológicos. Niega hospitalizaciones recientes. Niega ETS.<br>19. ¿Cuál es su diagnóstico clínico presuntivo?",
    "options": [
      "a. Infección urinaria baja",
      "b. Uretritis aguda",
      "c. Infección urinaria complicada",
      "d. Infección urinaria con compromiso sistémico"
    ],
    "answer": [
      "c. Infección urinaria complicada"
    ],
    "comment": "Toda infección del tracto urinario en el hombre, y más aún cuando se presenta con fiebre, se considera una infección urinaria complicada y obliga a estudiar compromiso parenquimatoso/prostático y factores anatómicos o obstructivos.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 364,
    "id": 364,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Infección del tracto urinario (Cistitis y pielonefritis)",
    "question": "¿Qué elemento de la semiología es importante para el diagnóstico?",
    "options": [
      "a. Palpación testicular",
      "b. Tacto rectal",
      "c. Ausencia de dolor abdominal",
      "d. Tiempo de evolución del cuadro"
    ],
    "answer": [
      "b. Tacto rectal"
    ],
    "comment": "En un varón con disuria y fiebre es fundamental valorar la próstata mediante tacto rectal (suave, evitando masaje prostático vigoroso si se sospecha prostatitis aguda) y evaluar el volumen/dolor prostático.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 6: Hombre de 55 años que consulta por cuadro de 48h caracterizado por dolor al orinar y fiebre de hasta 38 °C que desciende con antitérmicos. Niega vómitos, niega dolor abdominal. AP: niega antecedentes urológicos. Niega hospitalizaciones recientes. Niega ETS."
  },
  {
    "numb": 365,
    "id": 365,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Infección del tracto urinario (Cistitis y pielonefritis)",
    "question": "¿Cuál es la paraclínica que solicitaría?",
    "options": [
      "a. Tirilla de orina, urocultivo, función renal y hemograma",
      "b. Urocultivo, hemograma, función renal e ionograma",
      "c. Hemograma, PSA, función renal y urocultivo",
      "d. PSA, hemograma, función renal y tirilla de orina"
    ],
    "answer": [
      "a. Tirilla de orina, urocultivo, función renal y hemograma"
    ],
    "comment": "En una ITU complicada febril se debe solicitar examen/tirilla de orina y urocultivo previo al inicio antibiótico, junto con hemograma y función renal para valorar repercusión infecciosa y renal.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 6: Hombre de 55 años que consulta por cuadro de 48h caracterizado por dolor al orinar y fiebre de hasta 38 °C que desciende con antitérmicos. Niega vómitos, niega dolor abdominal. AP: niega antecedentes urológicos. Niega hospitalizaciones recientes. Niega ETS."
  },
  {
    "numb": 366,
    "id": 366,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Renal y Urológico",
    "TEMA": "Infección del tracto urinario (Cistitis y pielonefritis)",
    "question": "¿Qué tratamiento con antibioticoterapia indicaría?",
    "options": [
      "a. Ceftriaxona 1 g i/m dosis carga y nitrofurantoína 100 mg cada 6h v/o por 5 días",
      "b. Ciprofloxacina 1 g v/o dosis carga y nitrofurantoína 100 mg cada 6h v/o por 5 días",
      "c. Ceftriaxona 1 g i/m dosis carga y ciprofloxacina 500 mg cada 12h v/o por 7 días",
      "d. Fosfomicina 3 g dosis carga y ciprofloxacina 500 mg cada 12h v/o por 7 días"
    ],
    "answer": [
      "c. Ceftriaxona 1 g i/m dosis carga y ciprofloxacina 500 mg cada 12h v/o por 7 días"
    ],
    "comment": "En ITU febril/complicada con manejo ambulatorio no debe usarse nitrofurantoína ni fosfomicina (no alcanzan niveles tisulares adecuados). Se indica dosis carga parenteral (ceftriaxona 1 g i/m) seguida de antibiótico con buena penetración parenquimatosa como ciprofloxacina 500 mg cada 12h.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 6: Hombre de 55 años que consulta por cuadro de 48h caracterizado por dolor al orinar y fiebre de hasta 38 °C que desciende con antitérmicos. Niega vómitos, niega dolor abdominal. AP: niega antecedentes urológicos. Niega hospitalizaciones recientes. Niega ETS."
  },
  {
    "numb": 367,
    "id": 367,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Hematológico",
    "TEMA": "Anemias y anemia ferropénica",
    "question": "Viñeta 7: Mujer de 40 años que consulta por astenia, adinamia, palpitaciones de 2 meses de evolución; hace 1 mes presenta sensación de mareos y disnea a grandes esfuerzos. Refiere ciclos menstruales irregulares con hipermenorrea. Niega otra sintomatología en general. Viene a control con hemograma.<br>23. ¿Cuáles serían los hallazgos esperados en el hemograma?",
    "options": [
      "a. Amplitud de distribución eritrocitaria disminuida",
      "b. Volumen corpuscular medio aumentado",
      "c. Hemoglobina menor a 12 g/dl",
      "d. Hemoglobina corpuscular media aumentada"
    ],
    "answer": [
      "c. Hemoglobina menor a 12 g/dl"
    ],
    "comment": "En una mujer en edad fértil con síndrome anémico e hipermenorrea se espera anemia ferropénica: hemoglobina < 12 g/dl (criterio OMS en mujer no embarazada), con VCM y HCM disminuidos (microcítica hipocrómica) y ADE aumentada.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 368,
    "id": 368,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Hematológico",
    "TEMA": "Anemias y anemia ferropénica",
    "question": "¿Cuál sería el tratamiento medicamentoso?",
    "options": [
      "a. Ácido fólico 5 mg/día por 4 meses",
      "b. Sulfato ferroso 65 mg/día de hierro elemental",
      "c. Ácido fólico 10 mg/día por 4 meses",
      "d. Sulfato ferroso 300 mg/día de hierro elemental"
    ],
    "answer": [
      "b. Sulfato ferroso 65 mg/día de hierro elemental"
    ],
    "comment": "La reposición con hierro elemental en dosis moderadas (como 65 mg/día de hierro elemental, equivalente a un comprimido habitual de sulfato ferroso ~300-325 mg de sal) mejora la tolerancia digestiva y la absorción frente a dosis altas.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 7: Mujer de 40 años que consulta por astenia, adinamia, palpitaciones de 2 meses de evolución; hace 1 mes presenta sensación de mareos y disnea a grandes esfuerzos. Refiere ciclos menstruales irregulares con hipermenorrea. Niega otra sintomatología en general. Viene a control con hemograma."
  },
  {
    "numb": 369,
    "id": 369,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Hombro doloroso y capsulitis adhesiva",
    "question": "Viñeta 8: Hombre, 58 años, obrero de la construcción, consulta por cuadro que comienza hace algunos meses caracterizado por presentar dolor a nivel de hombro derecho, que le limita en algunas actividades de su trabajo como colocar las hiladas de bloques o ladrillos por encima de la cabeza, o hacer revoque con los brazos en alto. Hay días en que se le dificulta lavarse la cabeza. El dolor apareció en forma insidiosa, EVA 5/10 al realizar las actividades mencionadas, localizado principalmente en fosa supraespinosa y brazo que por momentos irradia hasta el codo. En los últimos días no puede dormir sobre el lado derecho de su cuerpo por el aumento del dolor. Al examen físico en hombro derecho: dolor a la palpación de espacio subacromial, leve dolor a la movilización activa, arco doloroso. No hay rubor ni edema local. Resto sin particularidades.<br>25. ¿Cuál es el diagnóstico clínico presuntivo en este paciente?",
    "options": [
      "a. Tendinopatía bicipital",
      "b. Tendinosis del supraespinoso",
      "c. Bursitis subacromial derecha",
      "d. Tendinosis del infraespinoso"
    ],
    "answer": [
      "b. Tendinosis del supraespinoso"
    ],
    "comment": "El dolor insidioso en fosa supraespinosa irradiado a brazo, desencadenado al elevar brazos por encima de la cabeza y al acostarse sobre ese lado, con arco doloroso y dolor subacromial sin signos fluxivos, es típico de tendinosis del supraespinoso.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 370,
    "id": 370,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Hombro doloroso y capsulitis adhesiva",
    "question": "¿Cuál es la maniobra semiológica que ayuda al diagnóstico?",
    "options": [
      "a. Test de Yocum",
      "b. Test de Hawkins",
      "c. Test de Jobe",
      "d. Test de Neer"
    ],
    "answer": [
      "c. Test de Jobe"
    ],
    "comment": "El test de Jobe («lata vacía») evalúa específicamente al tendón del músculo supraespinoso (abducción a 90°, anteversión 30° y rotación interna contra resistencia).",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 8: Hombre, 58 años, obrero de la construcción, consulta por cuadro que comienza hace algunos meses caracterizado por presentar dolor a nivel de hombro derecho, que le limita en algunas actividades de su trabajo como colocar las hiladas de bloques o ladrillos por encima de la cabeza, o hacer revoque con los brazos en alto. Hay días en que se le dificulta lavarse la cabeza. El dolor apareció en forma insidiosa, EVA 5/10 al realizar las actividades mencionadas, localizado principalmente en fosa supraespinosa y brazo que por momentos irradia hasta el codo. En los últimos días no puede dormir sobre el lado derecho de su cuerpo por el aumento del dolor. Al examen físico en hombro derecho: dolor a la palpación de espacio subacromial, leve dolor a la movilización activa, arco doloroso. No hay rubor ni edema local. Resto sin particularidades."
  },
  {
    "numb": 371,
    "id": 371,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Hombro doloroso y capsulitis adhesiva",
    "question": "¿Qué tratamiento no farmacológico indicaría?",
    "options": [
      "a. Movimientos excéntricos y movilidad pasiva",
      "b. Inmovilizar articulación y calor local",
      "c. Ejercicios de fortalecimiento o isométricos",
      "d. Inmovilizar articulación y frío local"
    ],
    "answer": [
      "a. Movimientos excéntricos y movilidad pasiva"
    ],
    "comment": "En la tendinopatía del manguito rotador debe evitarse la inmovilización prolongada (predispone a rigidez/capsulitis); la rehabilitación kinésica con movilidad pasiva y ejercicios excéntricos progresivos es el abordaje recomendado.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 8: Hombre, 58 años, obrero de la construcción, consulta por cuadro que comienza hace algunos meses caracterizado por presentar dolor a nivel de hombro derecho, que le limita en algunas actividades de su trabajo como colocar las hiladas de bloques o ladrillos por encima de la cabeza, o hacer revoque con los brazos en alto. Hay días en que se le dificulta lavarse la cabeza. El dolor apareció en forma insidiosa, EVA 5/10 al realizar las actividades mencionadas, localizado principalmente en fosa supraespinosa y brazo que por momentos irradia hasta el codo. En los últimos días no puede dormir sobre el lado derecho de su cuerpo por el aumento del dolor. Al examen físico en hombro derecho: dolor a la palpación de espacio subacromial, leve dolor a la movilización activa, arco doloroso. No hay rubor ni edema local. Resto sin particularidades."
  },
  {
    "numb": 372,
    "id": 372,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Patología de rodilla y gonartrosis",
    "question": "Viñeta 9: Mujer de 55 años, policía, que consulta por cuadro de 3 meses de evolución caracterizado por presentar dolor en rodilla izquierda que aparece al movimiento y calma parcialmente con reposo, sin irradiaciones, con aumento en la última semana de la intensidad del dolor, 7/10. Niega traumatismo, niega fiebre, a veces refiere dolores en hombros al trabajar. Al examen físico de rodilla izquierda: discreto edema, no rubor ni calor. Dolor a la palpación de líneas interarticulares. Maniobra del cajón y bostezo sin particularidades. Signo del témpano negativo.<br>28. ¿Cuál es el diagnóstico clínico?",
    "options": [
      "a. Lesión de ligamento cruzado anterior",
      "b. Monoartritis",
      "c. Artrosis de rodilla",
      "d. Lesión ligamentaria intraarticular"
    ],
    "answer": [
      "c. Artrosis de rodilla"
    ],
    "comment": "Mujer de 55 años con dolor mecánico en rodilla (aparece al movimiento, calma con reposo), dolor en líneas interarticulares, sin fiebre ni signos inflamatorios marcados y maniobras ligamentarias/témpano negativas: cuadro clínico típico de gonartrosis.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 373,
    "id": 373,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Patología de rodilla y gonartrosis",
    "question": "¿Cuál es la etiología de este cuadro?",
    "options": [
      "a. Factores traumáticos",
      "b. Primaria o idiopática",
      "c. Factores congénitos",
      "d. Factores metabólicos"
    ],
    "answer": [
      "b. Primaria o idiopática"
    ],
    "comment": "Al no mediar traumatismo previo ni patología metabólica/congénita evidente y asociar compromiso poliarticular mecánico leve (hombros), corresponde a una artrosis primaria o idiopática.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 9: Mujer de 55 años, policía, que consulta por cuadro de 3 meses de evolución caracterizado por presentar dolor en rodilla izquierda que aparece al movimiento y calma parcialmente con reposo, sin irradiaciones, con aumento en la última semana de la intensidad del dolor, 7/10. Niega traumatismo, niega fiebre, a veces refiere dolores en hombros al trabajar. Al examen físico de rodilla izquierda: discreto edema, no rubor ni calor. Dolor a la palpación de líneas interarticulares. Maniobra del cajón y bostezo sin particularidades. Signo del témpano negativo."
  },
  {
    "numb": 374,
    "id": 374,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Osteoarticular",
    "TEMA": "Patología de rodilla y gonartrosis",
    "question": "En cuanto a la epidemiología de esta patología:",
    "options": [
      "a. Es más frecuente en hombres que en mujeres en mayores de 50 años",
      "b. Se da con mayor frecuencia en afrodescendientes",
      "c. Causa frecuente de dolor crónico luego de los 50 años",
      "d. Principal causa de discapacidad en mayores de 65 años"
    ],
    "answer": [
      "d. Principal causa de discapacidad en mayores de 65 años"
    ],
    "comment": "La artrosis (especialmente de rodilla y cadera) es más frecuente en mujeres mayores de 50 años y constituye la principal causa de discapacidad musculoesquelética en personas mayores de 65 años.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 9: Mujer de 55 años, policía, que consulta por cuadro de 3 meses de evolución caracterizado por presentar dolor en rodilla izquierda que aparece al movimiento y calma parcialmente con reposo, sin irradiaciones, con aumento en la última semana de la intensidad del dolor, 7/10. Niega traumatismo, niega fiebre, a veces refiere dolores en hombros al trabajar. Al examen físico de rodilla izquierda: discreto edema, no rubor ni calor. Dolor a la palpación de líneas interarticulares. Maniobra del cajón y bostezo sin particularidades. Signo del témpano negativo."
  },
  {
    "numb": 375,
    "id": 375,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "¿Cuáles son los supuestos básicos del Modelo Transteórico del Cambio de Comportamiento en Salud?",
    "options": [
      "a. Las intervenciones se orientan en función del momento en que se encuentra la persona respecto del cambio.",
      "b. Los cambios comportamentales se dirigen a lograr la abstinencia en consumo de drogas.",
      "c. La motivación para cambiar es algo que deben tener las personas antes de intervenir.",
      "d. Las estrategias de intervención se dirigen a anticipar y evitar las recaídas en el consumo."
    ],
    "answer": [
      "a. Las intervenciones se orientan en función del momento en que se encuentra la persona respecto del cambio."
    ],
    "comment": "El Modelo Transteórico (Prochaska y DiClemente) concibe el cambio como un proceso por etapas (precontemplación, contemplación, preparación, acción, mantenimiento) y sostiene que las intervenciones deben adaptarse al estadio en que se encuentra cada persona.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 376,
    "id": 376,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "Según el Modelo Transteórico del Cambio de Comportamiento en Salud, ¿qué intervenciones pueden realizarse para que una persona avance de la etapa de contemplación a la etapa de preparación para la acción?",
    "options": [
      "a. Identificar consumos problemáticos.",
      "b. Ayudar a resolver la ambivalencia.",
      "c. Mostrar efectos positivos de la abstinencia.",
      "d. Prevenir las posibles recaídas."
    ],
    "answer": [
      "b. Ayudar a resolver la ambivalencia."
    ],
    "comment": "La etapa de contemplación se caracteriza por la ambivalencia entre razones para cambiar y para mantener la conducta; trabajar esa ambivalencia (balance decisional y entrevista motivacional) facilita avanzar hacia la preparación.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 377,
    "id": 377,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "Un hombre de 35 años consulta por otro motivo y, al interrogario, surge un consumo de alcohol que afecta su trabajo y sus vínculos, aunque él lo minimiza: \"tomo lo normal, como todos\". ¿Cuál considera la intervención más adecuada en el contexto de una consulta de medicina familiar y comunitaria?",
    "options": [
      "a. Confrontarlo con las consecuencias hasta que reconozca que tiene un problema.",
      "b. Explorar sus motivaciones para cambiar y acordar metas posibles.",
      "c. Plantearle abstinencia total inmediata como condición para iniciar un tratamiento.",
      "d. Derivar a un servicio especializado en salud mental para iniciar rehabilitación."
    ],
    "answer": [
      "b. Explorar sus motivaciones para cambiar y acordar metas posibles."
    ],
    "comment": "La confrontación rígida suele aumentar la resistencia. Desde el enfoque motivacional en el primer nivel de atención se exploran las propias motivaciones del paciente y se acuerdan metas realistas y posibles.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 378,
    "id": 378,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "¿Cómo se relaciona el uso problemático de sustancias y la dependencia?",
    "options": [
      "a. Uso problemático y dependencia son sinónimos.",
      "b. El uso problemático se define por la dependencia con la sustancia.",
      "c. Solo puede haber uso problemático con sustancias ilegales.",
      "d. Puede existir uso problemático sin dependencia."
    ],
    "answer": [
      "d. Puede existir uso problemático sin dependencia."
    ],
    "comment": "El uso problemático implica consumo con repercusiones negativas (físicas, psíquicas, laborales, vinculares o legales) independientemente de la frecuencia o de si existe dependencia física o psíquica.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 379,
    "id": 379,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Consumo problemático de sustancias",
    "question": "Un hombre de 29 años consume alcohol los fines de semana. Niega dificultad para controlar el consumo y síntomas al suspenderlo. El último sábado manejó alcoholizado, tuvo un accidente y su acompañante resultó lesionada. ¿Cómo caracterizaría su modalidad de consumo?",
    "options": [
      "a. Dependiente, porque las repercusiones muestran que el consumo se volvió central en su vida.",
      "b. Habitual, porque el consumo es regular y no presenta síndrome de abstinencia.",
      "c. Social, porque conducir alcoholizado evidencia que necesita tomar para animarse a realizar ciertas actividades.",
      "d. Problemático, porque hay consecuencias negativas para la persona y su entorno."
    ],
    "answer": [
      "d. Problemático, porque hay consecuencias negativas para la persona y su entorno."
    ],
    "comment": "Aunque no haya pérdida de control ni abstinencia, conducir bajo efectos del alcohol con un siniestro y lesiones a terceros configura claramente un consumo problemático por sus daños concretos a la persona y a su entorno.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 380,
    "id": 380,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Entrevista motivacional y modelo transteórico",
    "question": "Viñeta 10: Sergio, de 57 años, es mecánico y propietario de un taller. Vive con su esposa y tiene dos hijos que estudian en Montevideo. Tiene diabetes mellitus tipo 2 de reciente diagnóstico y fuma 20 cigarrillos diarios. Ingresa por lesiones necróticas en dos dedos del pie derecho, en contexto de enfermedad arterial periférica. Al explorar el tabaquismo, Sergio comenta: «Sé que el cigarrillo empeora la circulación y estoy pensando en dejarlo, pero me ayuda a calmarme cuando tengo problemas en el taller. Todavía no he decidido cuándo ni cómo hacerlo».<br>36. Según el modelo de Prochaska y DiClemente, ¿en qué etapa del proceso de cambio se encuentra Sergio respecto al tabaquismo?",
    "options": [
      "a. Precontemplación",
      "b. Contemplación",
      "c. Preparación",
      "d. Acción"
    ],
    "answer": [
      "b. Contemplación"
    ],
    "comment": "Sergio reconoce el daño del cigarrillo y expresa que está pensando en dejarlo, pero aún percibe beneficios («me ayuda a calmarme») y no decidió cuándo ni cómo hacerlo: típica ambivalencia de la etapa de contemplación.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 381,
    "id": 381,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Adherencia terapéutica",
    "question": "En la entrevista refiere: «Los comprimidos los tomo cuando me siento mal; si estoy bien, pienso que no los necesito. Además, algunas veces fui a retirarlos y no había». Sus horarios de alimentación dependen del trabajo.<br>¿Cuál es la intervención más adecuada para favorecer la adherencia después del alta?",
    "options": [
      "a. Solicitar a su esposa que supervise las tomas y asuma la organización del tratamiento para reducir las omisiones.",
      "b. Mantener las indicaciones y pedirle que registre los incumplimientos para determinar si merece simplificar el esquema.",
      "c. Explorar cómo realiza el tratamiento, comprobar su comprensión y acordar un plan viable que contemple el acceso a la medicación.",
      "d. Explicar nuevamente las complicaciones de la diabetes y solicitar su compromiso de cumplir las indicaciones establecidas."
    ],
    "answer": [
      "c. Explorar cómo realiza el tratamiento, comprobar su comprensión y acordar un plan viable que contemple el acceso a la medicación."
    ],
    "comment": "La adherencia es multidimensional (creencias sobre la enfermedad asintomática, rutinas laborales, barreras de acceso). Explorar su práctica real, verificar comprensión y co-construir un plan adaptado y accesible es la estrategia indicada.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 10: Sergio, de 57 años, es mecánico y propietario de un taller. Vive con su esposa y tiene dos hijos que estudian en Montevideo. Tiene diabetes mellitus tipo 2 de reciente diagnóstico y fuma 20 cigarrillos diarios. Ingresa por lesiones necróticas en dos dedos del pie derecho, en contexto de enfermedad arterial periférica. Al explorar el tabaquismo, Sergio comenta: «Sé que el cigarrillo empeora la circulación y estoy pensando en dejarlo, pero me ayuda a calmarme cuando tengo problemas en el taller. Todavía no he decidido cuándo ni cómo hacerlo»."
  },
  {
    "numb": 382,
    "id": 382,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Comunicación de malas noticias",
    "question": "Viñeta 11: José, de 67 años, concurre a la policlínica acompañado por su esposa, Elena. Los estudios solicitados por pérdida de peso e ictericia confirman un cáncer de páncreas avanzado. La Dra. anticipa que esta entrevista requiere privacidad, evitando interrupciones en el consultorio. José desea que Elena permanezca y comenta: «Me dijeron que podía ser una obstrucción; espero que puedan operarme».<br>38. Según el protocolo EPICEE, ¿cuál es la intervención más adecuada antes de comunicar los resultados?",
    "options": [
      "a. Explicar el diagnóstico y las alternativas terapéuticas, y después preguntarle cuánto deseaba conocer.",
      "b. Preguntarle qué entiende de su situación y cuánto desea conocer sobre los resultados de los estudios.",
      "c. Preguntarle a Elena cuánto cree que José puede tolerar y adaptar la información a su recomendación.",
      "d. Confirmar que espera una operación y centrar la información en las opciones de tratamiento disponibles."
    ],
    "answer": [
      "b. Preguntarle qué entiende de su situación y cuánto desea conocer sobre los resultados de los estudios."
    ],
    "comment": "En el protocolo EPICEE (Entorno, Percepción, Invitación, Conocimiento, Empatía, Estrategia), tras asegurar el entorno (P), antes de dar la información (C) se explora la percepción del paciente sobre su situación y se le invita a expresar cuánto desea saber.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 383,
    "id": 383,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Cuidados espirituales y duelo",
    "question": "(Continuación de viñeta) José falleció ocho meses después. A los cuatro meses del fallecimiento, Elena, de 68 años, consulta en la misma policlínica por insomnio y cansancio. Refiere tristeza y añoranza, especialmente al regresar a su casa. Mantiene su higiene, realiza las compras y comparte algunas comidas con sus hijos, durante las cuales puede disfrutar de sus nietos. Expresa: «A veces me río con ellos y después me siento culpable». Niega deseos de morir y consumo de psicofármacos.<br>¿Cuál es la interpretación clínica más adecuada con la información disponible?",
    "options": [
      "a. La persistencia de tristeza e insomnio a los cuatro meses permite establecer un episodio depresivo mayor.",
      "b. La culpa por disfrutar con sus nietos indica una dificultad patológica para aceptar la muerte de su esposo.",
      "c. Las manifestaciones son compatibles con un duelo esperable; corresponde valorar su evolución y repercusión funcional.",
      "d. La conservación de actividades cotidianas permite descartar complicaciones y prescindir del seguimiento."
    ],
    "answer": [
      "c. Las manifestaciones son compatibles con un duelo esperable; corresponde valorar su evolución y repercusión funcional."
    ],
    "comment": "A los 4 meses de la pérdida, las oleadas de tristeza, añoranza, insomnio leve o culpa transitoria coexisten con capacidad de disfrute y funcionamiento conservado, siendo compatibles con un duelo normal que requiere acompañamiento y seguimiento.",
    "infoQuesto": "2do Parcial 14/11/2026",
    "vignetteContext": "Viñeta 11: José, de 67 años, concurre a la policlínica acompañado por su esposa, Elena. Los estudios solicitados por pérdida de peso e ictericia confirman un cáncer de páncreas avanzado. La Dra. anticipa que esta entrevista requiere privacidad, evitando interrupciones en el consultorio. José desea que Elena permanezca y comenta: «Me dijeron que podía ser una obstrucción; espero que puedan operarme»."
  },
  {
    "numb": 384,
    "id": 384,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Profesionalismo y evaluación por competencias",
    "question": "Evaluar a un estudiante a la hora de conducir una entrevista clínica que integre razonamiento, comunicación y profesionalismo. ¿Cuál de las siguientes estrategias se ajusta al enfoque de evaluación por competencias que usamos en educación superior?",
    "options": [
      "a. Acreditar su desempeño mediante una prueba escrita sobre los pasos de la entrevista clínica.",
      "b. Utilizar su autoevaluación como evidencia suficiente de que puede conducir adecuadamente la entrevista.",
      "c. Calificar la exactitud del diagnóstico como indicador suficiente de las tres dimensiones.",
      "d. Observar su desempeño en un encuentro clínico y valorarlo mediante criterios explícitos que integren esas dimensiones."
    ],
    "answer": [
      "d. Observar su desempeño en un encuentro clínico y valorarlo mediante criterios explícitos que integren esas dimensiones."
    ],
    "comment": "La evaluación por competencias clínicas requiere observar el desempeño real o simulado («muestra cómo / hace» en la pirámide de Miller) utilizando rúbricas o criterios explícitos que integren conocimientos, habilidades comunicacionales y profesionalismo.",
    "infoQuesto": "2do Parcial 14/11/2026"
  },
  {
    "numb": 385,
    "id": 385,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "Viñeta 1: Ana, 42 años. MC: Angustia. Concurre a consulta con su médica de referencia. Refiere insomnio, ansiedad y angustia frente al diagnóstico de diabetes tipo 1 de su hijo Mateo, de 14 años. Desde entonces, el hogar atraviesa un período de alta tensión. Ana ha asumido de manera unilateral el cuidado, la administración de insulina y las restricciones alimentarias de Mateo, adoptando una postura de control estricto, siguiendo las recomendaciones médicas que le han realizado a Mateo. Carlos, su esposo y padre de Mateo, se muestra distante, evita hablar del diagnóstico y, cuando surgen discusiones entre Ana y Mateo por las pautas nutricionales, desautoriza abiertamente a Ana frente al adolescente para evitar conflictos con su hijo. A su vez, el espacio que la pareja dedicaba a su vida afectiva se ha visto drásticamente reducido, no solo por las demandas del debut diabético de Mateo, sino porque la madre de Ana (73 años), quien vive a pocas cuadras, ha comenzado a presentar fallas de memoria recientes, requiriendo supervisión constante por parte de la pareja. Ana y Carlos tienen además una hija, Lucía de 9 años.<br>Atendiendo a la composición familiar y los datos del Instituto Nacional de Estadística (INE) de Uruguay, ¿cómo se clasifica el hogar de Ana según tipología en los hogares?",
    "options": [
      "a. Hogar Extendido",
      "b. Hogar Biparental con hijos",
      "c. Hogar Compuesto",
      "d. Hogar Monoparental"
    ],
    "answer": [
      "b. Hogar Biparental con hijos"
    ],
    "comment": "En el hogar conviven ambos cónyuges (Ana y Carlos) junto con sus hijos (Mateo y Lucía). La madre de Ana vive en otra vivienda («a pocas cuadras»), por lo que no integra el hogar censal y la tipología corresponde a hogar biparental con hijos.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 386,
    "id": 386,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "De acuerdo con el modelo del Ciclo Vital Familiar de Carter y McGoldrick, ¿en qué etapa se encuentra la familia de Ana y cuál es la tarea de desarrollo primaria que deben resolver en este período?",
    "options": [
      "a. Familia con adolescentes: Flexibilización de los límites intergeneracionales para dar cabida a la autonomía de Mateo y redefinición de las fronteras del sistema frente al cuidado de la madre de Ana.",
      "b. Familia con niños pequeños: Renegociación del sistema marital para dar espacio al cuidado y crianza de Lucía, asumiendo los roles parentales iniciales.",
      "c. Aceptación de la inversión total de roles generacionales y afrontamiento de las pérdidas del desarrollo asociadas a la jubilación de Carlos y Ana.",
      "d. Familia en la etapa media (plataforma de despegue): Renegociación del sistema diádico como pareja tras la salida de los hijos del hogar y preparación para el rol de abuelos."
    ],
    "answer": [
      "a. Familia con adolescentes: Flexibilización de los límites intergeneracionales para dar cabida a la autonomía de Mateo y redefinición de las fronteras del sistema frente al cuidado de la madre de Ana."
    ],
    "comment": "Según el ciclo vital de Carter y McGoldrick, la etapa se define por el hijo mayor (Mateo, 14 años): «Familia con adolescentes», cuya tarea central es flexibilizar límites para permitir la autonomía del adolescente mientras se redefinen las relaciones con la generación mayor (cuidado de la madre de 73 años).",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 1: Ana, 42 años. MC: Angustia. Concurre a consulta con su médica de referencia. Refiere insomnio, ansiedad y angustia frente al diagnóstico de diabetes tipo 1 de su hijo Mateo, de 14 años. Desde entonces, el hogar atraviesa un período de alta tensión. Ana ha asumido de manera unilateral el cuidado, la administración de insulina y las restricciones alimentarias de Mateo, adoptando una postura de control estricto, siguiendo las recomendaciones médicas que le han realizado a Mateo. Carlos, su esposo y padre de Mateo, se muestra distante, evita hablar del diagnóstico y, cuando surgen discusiones entre Ana y Mateo por las pautas nutricionales, desautoriza abiertamente a Ana frente al adolescente para evitar conflictos con su hijo. A su vez, el espacio que la pareja dedicaba a su vida afectiva se ha visto drásticamente reducido, no solo por las demandas del debut diabético de Mateo, sino porque la madre de Ana (73 años), quien vive a pocas cuadras, ha comenzado a presentar fallas de memoria recientes, requiriendo supervisión constante por parte de la pareja. Ana y Carlos tienen además una hija, Lucía de 9 años."
  },
  {
    "numb": 387,
    "id": 387,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "El debut de Diabetes Mellitus Tipo 1 en Mateo irrumpe de manera imprevista en el sistema familiar. ¿Cómo se clasifica este tipo de crisis según la teoría familiar sistémica?",
    "options": [
      "a. Crisis Normativa",
      "b. Crisis Paranormativa",
      "c. Crisis Estructural",
      "d. Crisis de desvalimiento"
    ],
    "answer": [
      "b. Crisis Paranormativa"
    ],
    "comment": "Las enfermedades graves o de debut agudo e imprevisto (como una DM1 en la adolescencia) no forman parte de las transiciones esperables del ciclo vital y constituyen crisis paranormativas (accidentales o no normativas).",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 1: Ana, 42 años. MC: Angustia. Concurre a consulta con su médica de referencia. Refiere insomnio, ansiedad y angustia frente al diagnóstico de diabetes tipo 1 de su hijo Mateo, de 14 años. Desde entonces, el hogar atraviesa un período de alta tensión. Ana ha asumido de manera unilateral el cuidado, la administración de insulina y las restricciones alimentarias de Mateo, adoptando una postura de control estricto, siguiendo las recomendaciones médicas que le han realizado a Mateo. Carlos, su esposo y padre de Mateo, se muestra distante, evita hablar del diagnóstico y, cuando surgen discusiones entre Ana y Mateo por las pautas nutricionales, desautoriza abiertamente a Ana frente al adolescente para evitar conflictos con su hijo. A su vez, el espacio que la pareja dedicaba a su vida afectiva se ha visto drásticamente reducido, no solo por las demandas del debut diabético de Mateo, sino porque la madre de Ana (73 años), quien vive a pocas cuadras, ha comenzado a presentar fallas de memoria recientes, requiriendo supervisión constante por parte de la pareja. Ana y Carlos tienen además una hija, Lucía de 9 años."
  },
  {
    "numb": 388,
    "id": 388,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Familia y configuraciones familiares",
    "question": "En la viñeta, Carlos desautoriza a Ana frente a Mateo para evitar conflictos. ¿Qué dinámica relacional se está produciendo entre Carlos y Mateo contra Ana?",
    "options": [
      "a. Triangulación",
      "b. Alianza funcional.",
      "c. Coalición.",
      "d. Límite flexible."
    ],
    "answer": [
      "c. Coalición."
    ],
    "comment": "Una coalición intergeneracional ocurre cuando dos miembros de distinta jerarquía (padre e hijo) se unen explícita o implícitamente en contra o desautorizando a un tercero (la madre), debilitando el subsistema parental.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 1: Ana, 42 años. MC: Angustia. Concurre a consulta con su médica de referencia. Refiere insomnio, ansiedad y angustia frente al diagnóstico de diabetes tipo 1 de su hijo Mateo, de 14 años. Desde entonces, el hogar atraviesa un período de alta tensión. Ana ha asumido de manera unilateral el cuidado, la administración de insulina y las restricciones alimentarias de Mateo, adoptando una postura de control estricto, siguiendo las recomendaciones médicas que le han realizado a Mateo. Carlos, su esposo y padre de Mateo, se muestra distante, evita hablar del diagnóstico y, cuando surgen discusiones entre Ana y Mateo por las pautas nutricionales, desautoriza abiertamente a Ana frente al adolescente para evitar conflictos con su hijo. A su vez, el espacio que la pareja dedicaba a su vida afectiva se ha visto drásticamente reducido, no solo por las demandas del debut diabético de Mateo, sino porque la madre de Ana (73 años), quien vive a pocas cuadras, ha comenzado a presentar fallas de memoria recientes, requiriendo supervisión constante por parte de la pareja. Ana y Carlos tienen además una hija, Lucía de 9 años."
  },
  {
    "numb": 389,
    "id": 389,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "El Médico de Familia agenda consultas programadas específicas para explorar cómo la diabetes de Mateo afecta las emociones de cada integrante, evaluando activamente las tensiones entre Carlos y Ana para ayudarlos a reestructurar su apoyo. Según la clasificación de Doherty y Baird, ¿en qué nivel de participación familiar se sitúa el profesional?",
    "options": [
      "a. Nivel 1: Mínimo énfasis en la familia.",
      "b. Nivel 2: Información médica e intercambio colaborativo.",
      "c. Nivel 3 - 4: Apoyo emocional e intervención familiar programada para cambiar patrones disfuncionales breves.",
      "d. Nivel 5: Terapia familiar sistémica formal en salud mental (Psicoterapia Familiar)"
    ],
    "answer": [
      "c. Nivel 3 - 4: Apoyo emocional e intervención familiar programada para cambiar patrones disfuncionales breves."
    ],
    "comment": "En los niveles 3 y 4 de Doherty y Baird, el médico de familia explora sentimientos/reacciones emocionales (nivel 3) y realiza evaluación sistemática e intervención breve planificada sobre patrones interaccionales familiares (nivel 4), sin llegar a psicoterapia familiar formal (nivel 5).",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 1: Ana, 42 años. MC: Angustia. Concurre a consulta con su médica de referencia. Refiere insomnio, ansiedad y angustia frente al diagnóstico de diabetes tipo 1 de su hijo Mateo, de 14 años. Desde entonces, el hogar atraviesa un período de alta tensión. Ana ha asumido de manera unilateral el cuidado, la administración de insulina y las restricciones alimentarias de Mateo, adoptando una postura de control estricto, siguiendo las recomendaciones médicas que le han realizado a Mateo. Carlos, su esposo y padre de Mateo, se muestra distante, evita hablar del diagnóstico y, cuando surgen discusiones entre Ana y Mateo por las pautas nutricionales, desautoriza abiertamente a Ana frente al adolescente para evitar conflictos con su hijo. A su vez, el espacio que la pareja dedicaba a su vida afectiva se ha visto drásticamente reducido, no solo por las demandas del debut diabético de Mateo, sino porque la madre de Ana (73 años), quien vive a pocas cuadras, ha comenzado a presentar fallas de memoria recientes, requiriendo supervisión constante por parte de la pareja. Ana y Carlos tienen además una hija, Lucía de 9 años."
  },
  {
    "numb": 390,
    "id": 390,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Riesgo cardiovascular global y prevención",
    "question": "Viñeta 2: Juan, 38 años. Motivo de consulta: Control de salud. Refiere insomnio de conciliación desde hace 2 meses asociado a alto estrés laboral. No otros síntomas. Antecedentes Personales: No fuma. Sedentario, trabaja 9 horas sentado en oficina, no actividad física. Antecedentes Familiares: padre fallecido a los 50 años por cáncer de colon. Examen físico: IMC de 29 kg/m². PA 135/85 mmHg. Sin otros elementos a destacar.<br>6. Dada la combinación de sedentarismo, sobrepeso y estrés laboral, ¿cuál es la recomendación de la Guía de Dislipemias (2024) respecto a la evaluación del riesgo cardiovascular (RCV) de este paciente?",
    "options": [
      "a. Aplicar las tablas de Framingham recalibradas y, de obtener un riesgo bajo, no considerar el sedentarismo como factor agravante.",
      "b. Iniciar tratamiento con estatinas de alta intensidad debido al insomnio, que se considera un equivalente de enfermedad coronaria.",
      "c. Calcular el RCV mediante tablas de la OPS/OMS, asumiendo que el riesgo real puede ser mayor por el sobrepeso y sedentarismo.",
      "d. Postergar la estratificación de riesgo hasta que el paciente normalice su patrón de sueño, ya que el estrés invalida el cálculo del RCV."
    ],
    "answer": [
      "c. Calcular el RCV mediante tablas de la OPS/OMS, asumiendo que el riesgo real puede ser mayor por el sobrepeso y sedentarismo."
    ],
    "comment": "La guía nacional recomienda estratificar el RCV global con las tablas de OPS/OMS y considerar factores moduladores/agravantes no incluidos en la tabla (como sedentarismo y obesidad/sobrepeso) que pueden situar el riesgo real por encima del estimado.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 391,
    "id": 391,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Cardiovascular",
    "TEMA": "Riesgo cardiovascular global y prevención",
    "question": "Juan tiene un IMC de 29 kg/m². ¿Qué medida antropométrica es útil para identificar riesgo cardiometabólico independiente?",
    "options": [
      "a. Medición de la circunferencia de cuello",
      "b. Medición del perímetro o circunferencia de cintura (CC)",
      "c. Índice brazo/tobillo",
      "d. Pliegue bicipital y tricipital para cálculo de porcentaje graso."
    ],
    "answer": [
      "b. Medición del perímetro o circunferencia de cintura (CC)"
    ],
    "comment": "La circunferencia de cintura estima la adiposidad visceral/abdominal y aporta información independiente sobre riesgo cardiometabólico más allá del IMC.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 2: Juan, 38 años. Motivo de consulta: Control de salud. Refiere insomnio de conciliación desde hace 2 meses asociado a alto estrés laboral. No otros síntomas. Antecedentes Personales: No fuma. Sedentario, trabaja 9 horas sentado en oficina, no actividad física. Antecedentes Familiares: padre fallecido a los 50 años por cáncer de colon. Examen físico: IMC de 29 kg/m². PA 135/85 mmHg. Sin otros elementos a destacar."
  },
  {
    "numb": 392,
    "id": 392,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Endocrino y Metabólico",
    "TEMA": "Diabetes Mellitus",
    "question": "Según el algoritmo diagnóstico de la guía de diabetes del MSP (2017), ¿cuál es la conducta más adecuada para el tamizaje de DM2 en este paciente?",
    "options": [
      "a. No realizar tamizaje metabólico, ya que es menor de 45 años y no fuma.",
      "b. Solicitar Hemoglobina Glucosilada (HbA1c) como método diagnóstico inicial.",
      "c. Realizar tamizaje anual con Glucemia de ayuno en sangre venosa",
      "d. Realizar una Prueba de Tolerancia Oral a la Glucosa (PTOG) como primer estudio de entrada."
    ],
    "answer": [
      "c. Realizar tamizaje anual con Glucemia de ayuno en sangre venosa"
    ],
    "comment": "En adultos <45 años con sobrepeso/obesidad (IMC ≥25) y factores de riesgo adicionales como sedentarismo (y PA ≥130/85), la guía MSP indica tamizaje con glucemia de ayuno en sangre venosa.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 2: Juan, 38 años. Motivo de consulta: Control de salud. Refiere insomnio de conciliación desde hace 2 meses asociado a alto estrés laboral. No otros síntomas. Antecedentes Personales: No fuma. Sedentario, trabaja 9 horas sentado en oficina, no actividad física. Antecedentes Familiares: padre fallecido a los 50 años por cáncer de colon. Examen físico: IMC de 29 kg/m². PA 135/85 mmHg. Sin otros elementos a destacar."
  },
  {
    "numb": 393,
    "id": 393,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Control en salud (adolescente y adulto)",
    "question": "¿Cuál es la indicación para Juan según la Guía de Prevención de Cáncer Colorrectal del MSP (2024)?",
    "options": [
      "a. Solicitar test de sangre oculta en materia fecal (ESOMFi) cuantitativo cada 2 años a partir de los 50 años.",
      "b. Iniciar tamizaje con ESOMFi cuantitativo ahora, con un punto de corte de 200 ng/ml.",
      "c. Juan no pertenece a la \"población de riesgo promedio\"; debe ser derivado a especialista para considerar videocolonoscopía (VCC) y asesoramiento genético.",
      "d. Realizar tacto rectal anual; no requiere otros estudios antes de los 45 años."
    ],
    "answer": [
      "c. Juan no pertenece a la \"población de riesgo promedio\"; debe ser derivado a especialista para considerar videocolonoscopía (VCC) y asesoramiento genético."
    ],
    "comment": "El antecedente de familiar de primer grado (padre) fallecido a los 50 años por cáncer de colon ubica a Juan fuera del riesgo promedio, requiriendo valoración especializada para videocolonoscopía temprana (desde los 40 años o 10 años antes del caso índice) y asesoramiento genético.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 2: Juan, 38 años. Motivo de consulta: Control de salud. Refiere insomnio de conciliación desde hace 2 meses asociado a alto estrés laboral. No otros síntomas. Antecedentes Personales: No fuma. Sedentario, trabaja 9 horas sentado en oficina, no actividad física. Antecedentes Familiares: padre fallecido a los 50 años por cáncer de colon. Examen físico: IMC de 29 kg/m². PA 135/85 mmHg. Sin otros elementos a destacar."
  },
  {
    "numb": 394,
    "id": 394,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Promoción de la salud y niveles de prevención",
    "question": "Para abordar su situación clínica actual ¿cuál es la prescripción de actividad física (AF) recomendada siguiendo el modelo FITT?",
    "options": [
      "a. AF aeróbica de intensidad moderada, entre 150 y 300 minutos semanales, sumando fortalecimiento muscular 2 veces por semana.",
      "b. Ejercicio aeróbico vigoroso 30 minutos dos veces por semana para minimizar el riesgo de lesiones.",
      "c. Reposo hasta que desaparezca el insomnio, para evitar la fatiga crónica.",
      "d. Actividad física de intensidad leve, ya que el sobrepeso contraindica la AF moderada."
    ],
    "answer": [
      "a. AF aeróbica de intensidad moderada, entre 150 y 300 minutos semanales, sumando fortalecimiento muscular 2 veces por semana."
    ],
    "comment": "Las guías OMS/MSP recomiendan en adultos al menos 150 a 300 minutos semanales de actividad aeróbica moderada (o 75–150 min vigorosa) combinada con fortalecimiento muscular 2 o más días por semana.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 2: Juan, 38 años. Motivo de consulta: Control de salud. Refiere insomnio de conciliación desde hace 2 meses asociado a alto estrés laboral. No otros síntomas. Antecedentes Personales: No fuma. Sedentario, trabaja 9 horas sentado en oficina, no actividad física. Antecedentes Familiares: padre fallecido a los 50 años por cáncer de colon. Examen físico: IMC de 29 kg/m². PA 135/85 mmHg. Sin otros elementos a destacar."
  },
  {
    "numb": 395,
    "id": 395,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "Viñeta 3: José, 57 años. Trabaja en una carpintería desde hace 30 años. Motivo de consulta: Disnea. Acude a su centro de salud para seguimiento de \"fatiga\" y tos crónica con esputo blanquecino. Refiere que debe detenerse a descansar al caminar cien metros en terreno llano (mMRC grado 3). No ha presentado crisis que hayan requerido antibióticos o corticoides en el último año, ni ingresos hospitalarios. Buen estado general. Estable, SpO2 94% aire ambiente, tórax con ligero aumento del diámetro anteroposterior, murmullo vesicular disminuido globalmente sin ruidos agregados. No presenta edemas ni acropaquia.<br>11. Para confirmar el diagnóstico de EPOC en José, ¿cuál es el criterio espirométrico mandatorio?",
    "options": [
      "a. FEV1/FVC pre-broncodilatador < 0.70.",
      "b. FEV1/FVC pos-broncodilatador < 0.70",
      "c. FEV1 < 80% del valor predicho tras broncodilatador.",
      "d. Mejora del FEV1 > 12% y 200 ml tras broncodilatador."
    ],
    "answer": [
      "b. FEV1/FVC pos-broncodilatador < 0.70"
    ],
    "comment": "La espirometría pos-broncodilatador con relación FEV1/FVC < 0.70 demuestra limitación persistente al flujo aéreo y es mandatoria para confirmar el diagnóstico de EPOC.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 396,
    "id": 396,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "La espirometría de José muestra un FEV1/FVC de 0.62 y un FEV1 del 65% de su valor predicho. Según la clasificación GOLD de limitación al flujo aéreo, esto corresponde a:",
    "options": [
      "a. GOLD 1 (Leve).",
      "b. GOLD 2 (Moderado)",
      "c. GOLD 3 (Grave).",
      "d. GOLD 4 (Muy grave)."
    ],
    "answer": [
      "b. GOLD 2 (Moderado)"
    ],
    "comment": "Según GOLD: GOLD 1 ≥80%, GOLD 2 entre 50% y 79% (moderado), GOLD 3 entre 30% y 49% (grave) y GOLD 4 <30% (muy grave). Con FEV1 65% corresponde a GOLD 2.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 3: José, 57 años. Trabaja en una carpintería desde hace 30 años. Motivo de consulta: Disnea. Acude a su centro de salud para seguimiento de \"fatiga\" y tos crónica con esputo blanquecino. Refiere que debe detenerse a descansar al caminar cien metros en terreno llano (mMRC grado 3). No ha presentado crisis que hayan requerido antibióticos o corticoides en el último año, ni ingresos hospitalarios. Buen estado general. Estable, SpO2 94% aire ambiente, tórax con ligero aumento del diámetro anteroposterior, murmullo vesicular disminuido globalmente sin ruidos agregados. No presenta edemas ni acropaquia."
  },
  {
    "numb": 397,
    "id": 397,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "Considerando que José tiene un mMRC de 3 y no ha tenido exacerbaciones en el último año, ¿en qué grupo de la herramienta de evaluación ABE se clasifica?",
    "options": [
      "a. Grupo A.",
      "b. Grupo B",
      "c. Grupo E",
      "d. Grupo C."
    ],
    "answer": [
      "b. Grupo B"
    ],
    "comment": "Sin exacerbaciones moderadas/graves (0–1 sin ingreso), la clasificación depende de los síntomas: mMRC ≥ 2 (tiene mMRC 3) corresponde al Grupo B.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 3: José, 57 años. Trabaja en una carpintería desde hace 30 años. Motivo de consulta: Disnea. Acude a su centro de salud para seguimiento de \"fatiga\" y tos crónica con esputo blanquecino. Refiere que debe detenerse a descansar al caminar cien metros en terreno llano (mMRC grado 3). No ha presentado crisis que hayan requerido antibióticos o corticoides en el último año, ni ingresos hospitalarios. Buen estado general. Estable, SpO2 94% aire ambiente, tórax con ligero aumento del diámetro anteroposterior, murmullo vesicular disminuido globalmente sin ruidos agregados. No presenta edemas ni acropaquia."
  },
  {
    "numb": 398,
    "id": 398,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "Según GOLD 2026, ¿cuál es el tratamiento farmacológico inicial preferido para un paciente en el Grupo B como José?",
    "options": [
      "a. Monoterapia con LAMA (Anticolinérgico de larga acción) o LABA (Agonista Beta-2 Adrenérgico de Larga Acción).",
      "b. Combinación de LABA (Agonista Beta-2 Adrenérgico de Larga Acción) + LAMA (Anticolinérgico de larga acción)",
      "c. Combinación de LABA (Agonista Beta-2 Adrenérgico de Larga Acción) + ICS (Corticosteroide Inhalado).",
      "d. Triple terapia (LABA + LAMA + ICS)."
    ],
    "answer": [
      "b. Combinación de LABA (Agonista Beta-2 Adrenérgico de Larga Acción) + LAMA (Anticolinérgico de larga acción)"
    ],
    "comment": "Desde la actualización ABE de GOLD, la terapia inicial preferida en el Grupo B es la broncodilatación dual LABA + LAMA por mayor alivio sintomático y tolerancia al ejercicio.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 3: José, 57 años. Trabaja en una carpintería desde hace 30 años. Motivo de consulta: Disnea. Acude a su centro de salud para seguimiento de \"fatiga\" y tos crónica con esputo blanquecino. Refiere que debe detenerse a descansar al caminar cien metros en terreno llano (mMRC grado 3). No ha presentado crisis que hayan requerido antibióticos o corticoides en el último año, ni ingresos hospitalarios. Buen estado general. Estable, SpO2 94% aire ambiente, tórax con ligero aumento del diámetro anteroposterior, murmullo vesicular disminuido globalmente sin ruidos agregados. No presenta edemas ni acropaquia."
  },
  {
    "numb": 399,
    "id": 399,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "EPOC",
    "question": "En el seguimiento anual en atención primaria, ¿con qué frecuencia se debe repetir la espirometría para evaluar la progresión de la enfermedad?",
    "options": [
      "a. Cada 3 meses.",
      "b. Cada 6 meses.",
      "c. Al menos una vez al año",
      "d. Solo si presenta una exacerbación grave."
    ],
    "answer": [
      "c. Al menos una vez al año"
    ],
    "comment": "En el seguimiento del paciente con EPOC estable se recomienda realizar espirometría al menos una vez al año para detectar declives rápidos de la función pulmonar (FEV1).",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 3: José, 57 años. Trabaja en una carpintería desde hace 30 años. Motivo de consulta: Disnea. Acude a su centro de salud para seguimiento de \"fatiga\" y tos crónica con esputo blanquecino. Refiere que debe detenerse a descansar al caminar cien metros en terreno llano (mMRC grado 3). No ha presentado crisis que hayan requerido antibióticos o corticoides en el último año, ni ingresos hospitalarios. Buen estado general. Estable, SpO2 94% aire ambiente, tórax con ligero aumento del diámetro anteroposterior, murmullo vesicular disminuido globalmente sin ruidos agregados. No presenta edemas ni acropaquia."
  },
  {
    "numb": 400,
    "id": 400,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Cuidados espirituales y duelo",
    "question": "Viñeta 4: Paciente 55 años. Vive solo. Divorciado. MC: control postoperatorio. Diabético diagnosticado hace 15 años, consulta luego de internación por una amputación de miembro inferior derecho a nivel infrapatelar por complicación infecciosa. Refiere que ha pasado bien, adaptándose al tratamiento con insulinoterapia con el que fue dado de alta, teniendo los controles realizados en ayunas demostraron buen control. Manifiesta que recibe apoyo de integrantes de la iglesia evangelista que se encuentra en su barrio, donde él participa desde hace 8 años. Refiere que a pesar del apoyo, a veces siente que ha perdido la fe.<br>16. Con respecto a los cuidados espirituales en este paciente:",
    "options": [
      "a. Los cuidados espirituales básicos y avanzados, deben realizarse por parte del equipo de salud",
      "b. Es un paciente al que se le deben brindar cuidados espirituales avanzados por la gravedad de la situación",
      "c. Al tener una religión, excluye al equipo de salud de realizarlos",
      "d. La escucha activa realizada por el equipo de salud puede mejorar la enfermedad"
    ],
    "answer": [
      "d. La escucha activa realizada por el equipo de salud puede mejorar la enfermedad"
    ],
    "comment": "Los cuidados espirituales básicos (escucha activa, empatía, acompañamiento) corresponden a todo el equipo de salud y favorecen el bienestar integral, la adherencia y el afrontamiento de la enfermedad; los avanzados corresponden a referentes capacitados.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 401,
    "id": 401,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Cuidados espirituales y duelo",
    "question": "En cuanto a la valoración clínica espiritual en este paciente:",
    "options": [
      "a. El cuestionario GES es el instrumento de elección para el tamizaje rápido en el primer nivel de atención.",
      "b. La herramienta HOPE es un instrumento cualitativo adecuado y recomendado para explorar la historia espiritual en el contexto de la consulta médica.",
      "c. Los cuestionarios para valoración clínica espiritual deben ser aplicados durante visitas domiciliarias",
      "d. Dado que el usuario está cursando un duelo, es recomendable postergar la valoración espiritual"
    ],
    "answer": [
      "b. La herramienta HOPE es un instrumento cualitativo adecuado y recomendado para explorar la historia espiritual en el contexto de la consulta médica."
    ],
    "comment": "La guía HOPE (fuentes de esperanza, religión organizada, prácticas espirituales personales, efectos en la atención médica) permite explorar la historia espiritual de forma abierta y respetuosa durante la consulta.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 4: Paciente 55 años. Vive solo. Divorciado. MC: control postoperatorio. Diabético diagnosticado hace 15 años, consulta luego de internación por una amputación de miembro inferior derecho a nivel infrapatelar por complicación infecciosa. Refiere que ha pasado bien, adaptándose al tratamiento con insulinoterapia con el que fue dado de alta, teniendo los controles realizados en ayunas demostraron buen control. Manifiesta que recibe apoyo de integrantes de la iglesia evangelista que se encuentra en su barrio, donde él participa desde hace 8 años. Refiere que a pesar del apoyo, a veces siente que ha perdido la fe."
  },
  {
    "numb": 402,
    "id": 402,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Cuidados espirituales y duelo",
    "question": "Con respecto a la valoración de la dimensión espiritual en este paciente:",
    "options": [
      "a. Se debe realizar luego de que haya mejorado su relación con su fe a su religión",
      "b. Es necesario un abordaje interdisciplinario, antes de evaluar la dimensión espiritual",
      "c. Puede realizarse de manera estructurada o mediante preguntas abiertas",
      "d. Realizarla en esta etapa de morbilidad puede ser iatrogénico"
    ],
    "answer": [
      "c. Puede realizarse de manera estructurada o mediante preguntas abiertas"
    ],
    "comment": "La evaluación espiritual en la práctica clínica puede abordarse mediante guías/cuestionarios estructurados (como FICA o HOPE) o a través de preguntas abiertas integradas en la entrevista.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 4: Paciente 55 años. Vive solo. Divorciado. MC: control postoperatorio. Diabético diagnosticado hace 15 años, consulta luego de internación por una amputación de miembro inferior derecho a nivel infrapatelar por complicación infecciosa. Refiere que ha pasado bien, adaptándose al tratamiento con insulinoterapia con el que fue dado de alta, teniendo los controles realizados en ayunas demostraron buen control. Manifiesta que recibe apoyo de integrantes de la iglesia evangelista que se encuentra en su barrio, donde él participa desde hace 8 años. Refiere que a pesar del apoyo, a veces siente que ha perdido la fe."
  },
  {
    "numb": 403,
    "id": 403,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Cuidados espirituales y duelo",
    "question": "En relación a los cuidados espirituales básicos en este paciente:",
    "options": [
      "a. Se deben realizar en diálogo con su culto para no generar discrepancias entre el equipo de salud y su religión.",
      "b. Debe realizarla equipos de salud especializados en cuidados espirituales.",
      "c. La empatía, escucha activa y la compasión, son parte de estos cuidados.",
      "d. La empatía, escucha activa y la conexión, son parte de estos cuidados."
    ],
    "answer": [
      "c. La empatía, escucha activa y la compasión, son parte de estos cuidados."
    ],
    "comment": "Los cuidados espirituales básicos se sustentan en la presencia genuina, empatía, escucha activa y compasión por parte del equipo tratante, sin requerir formación confesional especializada.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 4: Paciente 55 años. Vive solo. Divorciado. MC: control postoperatorio. Diabético diagnosticado hace 15 años, consulta luego de internación por una amputación de miembro inferior derecho a nivel infrapatelar por complicación infecciosa. Refiere que ha pasado bien, adaptándose al tratamiento con insulinoterapia con el que fue dado de alta, teniendo los controles realizados en ayunas demostraron buen control. Manifiesta que recibe apoyo de integrantes de la iglesia evangelista que se encuentra en su barrio, donde él participa desde hace 8 años. Refiere que a pesar del apoyo, a veces siente que ha perdido la fe."
  },
  {
    "numb": 404,
    "id": 404,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Ciclo Vital, Prevención y Abordaje Integral",
    "TEMA": "Familia, salud mental y violencia en el PNA",
    "question": "En relación con la dinámica familiar y el soporte social de este paciente, considerando el modelo biopsicosocial en el Primer Nivel de Atención, señale la opción correcta:",
    "options": [
      "a. Vivir solo y atravesar un cuestionamiento de su fe tras una pérdida corporal severa constituyen factores de riesgo de aislamiento social, por lo que se debe evaluar su red de apoyo informal y familiar.",
      "b. Al estar divorciado y vivir solo, la intervención sobre el subsistema familiar carece de relevancia clínica en el plan de cuidados.",
      "c. La red comunitaria de la iglesia debe asumir el acompañamiento emocional para no recargar a la familia biológica.",
      "d. El familiograma y la evaluación de los apoyos familiares no son recomendables en este caso."
    ],
    "answer": [
      "a. Vivir solo y atravesar un cuestionamiento de su fe tras una pérdida corporal severa constituyen factores de riesgo de aislamiento social, por lo que se debe evaluar su red de apoyo informal y familiar."
    ],
    "comment": "Desde el enfoque biopsicosocial, la soledad residencial sumada a una discapacidad reciente (amputación) y crisis en su principal red comunitaria/espiritual aumenta el riesgo de aislamiento y depresión, haciendo clave explorar toda su red de apoyo.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 4: Paciente 55 años. Vive solo. Divorciado. MC: control postoperatorio. Diabético diagnosticado hace 15 años, consulta luego de internación por una amputación de miembro inferior derecho a nivel infrapatelar por complicación infecciosa. Refiere que ha pasado bien, adaptándose al tratamiento con insulinoterapia con el que fue dado de alta, teniendo los controles realizados en ayunas demostraron buen control. Manifiesta que recibe apoyo de integrantes de la iglesia evangelista que se encuentra en su barrio, donde él participa desde hace 8 años. Refiere que a pesar del apoyo, a veces siente que ha perdido la fe."
  },
  {
    "numb": 405,
    "id": 405,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Diversidad sexual y terapia hormonal",
    "question": "Viñeta 5: Mateo, 35 años. Motivo de consulta: Control de salud de rutina e inicio de seguimiento en el Primer Nivel de Atención. Hombre trans. En tratamiento de afirmación de género con masculinización hormonal (testosterona) desde hace 3 años. Conserva útero y cérvix, sin cirugías de afirmación de género pélvicas. Mantiene relaciones sexuales con mujeres cisgénero y hombres cisgénero. No presenta controles de salud ni tamizajes preventivos en los últimos 5 años. Expresa su deseo de iniciar el trámite de cambio registral en el futuro.<br>21. Al realizar la anamnesis y el registro en la historia clínica orientada a la diversidad en el caso de Mateo, ¿cuál es el estándar clínico recomendado?",
    "options": [
      "a. Registrar de forma obligatoria el nombre legal únicamente, hasta que el paciente complete el trámite de cambio registral.",
      "b. Utilizar el enfoque de dos preguntas: registrar la identidad de género autopercibida (junto con el nombre de uso social) y el sexo asignado al nacer.",
      "c. Omisionar el sexo asignado al nacer en la historia clínica para evitar situaciones de incomodidad en el equipo asistencial.",
      "d. Registrar la orientación sexual percibida por el profesional examinador según la apariencia física del paciente."
    ],
    "answer": [
      "b. Utilizar el enfoque de dos preguntas: registrar la identidad de género autopercibida (junto con el nombre de uso social) y el sexo asignado al nacer."
    ],
    "comment": "El método de dos pasos/preguntas garantiza trato digno (respetando identidad de género y nombre social independientemente del cambio registral) sin perder información clínica relevante derivada del sexo asignado al nacer y la anatomía conservada.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 406,
    "id": 406,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Diversidad sexual y terapia hormonal",
    "question": "Considerando los antecedentes de Mateo (35 años, hombre trans con cérvix conservado), ¿cuál es la conducta indicada para el cribado de cáncer de cuello uterino?",
    "options": [
      "a. Suspender el cribado de cérvix debido a que la terapia con testosterona elimina el riesgo de lesiones oncogénicas por VPH",
      "b. Continuar el cribado rutinario de cuello uterino según las mismas pautas epidemiológicas e intervalos indicados para la población con cérvix (población cisgénero).",
      "c. Sustituir el tamizaje citológico/molecular por ecografía transvaginal anual como método exclusivo de rastreo.",
      "d. Indicar una conización preventiva de rutina al cumplir los 40 años debido al uso prolongado de androgenoterapia."
    ],
    "answer": [
      "b. Continuar el cribado rutinario de cuello uterino según las mismas pautas epidemiológicas e intervalos indicados para la población con cérvix (población cisgénero)."
    ],
    "comment": "Toda persona que conserve cuello uterino mantiene riesgo de infección por VPH y lesiones cervicales independientemente de su identidad de género o terapia hormonal, por lo que aplican las mismas pautas de tamizaje.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 5: Mateo, 35 años. Motivo de consulta: Control de salud de rutina e inicio de seguimiento en el Primer Nivel de Atención. Hombre trans. En tratamiento de afirmación de género con masculinización hormonal (testosterona) desde hace 3 años. Conserva útero y cérvix, sin cirugías de afirmación de género pélvicas. Mantiene relaciones sexuales con mujeres cisgénero y hombres cisgénero. No presenta controles de salud ni tamizajes preventivos en los últimos 5 años. Expresa su deseo de iniciar el trámite de cambio registral en el futuro."
  },
  {
    "numb": 407,
    "id": 407,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Diversidad sexual y terapia hormonal",
    "question": "Con respecto a la definición clínica y conceptual de la Identidad de Género, señale la opción correcta:",
    "options": [
      "a. Es la atracción física, romántica y emocional profunda que una persona siente hacia otras personas de un género diferente o igual al suyo.",
      "b. Es una clasificación administrativa realizada exclusivamente por el equipo de salud según la orientación sexual que refiere el paciente.",
      "c. Es un término sinónimo de la expresión de género, que refiere a la vestimenta y modales adoptados socialmente.",
      "d. Es la vivencia interna e individual del género tal como cada persona la siente, la cual puede corresponder o no con el sexo asignado al nacer."
    ],
    "answer": [
      "d. Es la vivencia interna e individual del género tal como cada persona la siente, la cual puede corresponder o no con el sexo asignado al nacer."
    ],
    "comment": "La identidad de género es la vivencia interna e individual del género tal como cada persona la siente (Principios de Yogyakarta / guías MSP); la atracción refiere a orientación sexual y la vestimenta/conducta externa a expresión de género.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 5: Mateo, 35 años. Motivo de consulta: Control de salud de rutina e inicio de seguimiento en el Primer Nivel de Atención. Hombre trans. En tratamiento de afirmación de género con masculinización hormonal (testosterona) desde hace 3 años. Conserva útero y cérvix, sin cirugías de afirmación de género pélvicas. Mantiene relaciones sexuales con mujeres cisgénero y hombres cisgénero. No presenta controles de salud ni tamizajes preventivos en los últimos 5 años. Expresa su deseo de iniciar el trámite de cambio registral en el futuro."
  },
  {
    "numb": 408,
    "id": 408,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Diversidad sexual y terapia hormonal",
    "question": "Considerando que Mateo mantiene su tejido mamario (no se ha realizado mastectomía de masculinización/top surgery) y no presenta antecedentes familiares de alto riesgo, ¿cuál es la conducta recomendada para el tamizaje de cáncer de mama en el Primer Nivel de Atención?",
    "options": [
      "a. Seguir las mismas pautas de tamizaje mamográfico (edad e intervalos) recomendadas para la población de mujeres cisgénero de riesgo promedio",
      "b. Suspender el tamizaje mamográfico, ya que la testosterona induce la atrofia completa de los conductos y lobulillos mamarios, anulando el riesgo oncogénico.",
      "c. Solicitar ecografía mamaria semestral debido al potencial efecto estimulante del tratamiento hormonal con andrógenos.",
      "d. Indicar resonancia magnética mamaria anual como único estudio validado para hombres trans en hormonización."
    ],
    "answer": [
      "a. Seguir las mismas pautas de tamizaje mamográfico (edad e intervalos) recomendadas para la población de mujeres cisgénero de riesgo promedio"
    ],
    "comment": "En hombres trans que no se han realizado mastectomía bilateral (top surgery) y conservan tejido mamario sustancial, se recomienda mantener el tamizaje mamográfico según las edades e intervalos de la población de mujeres cisgénero.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 5: Mateo, 35 años. Motivo de consulta: Control de salud de rutina e inicio de seguimiento en el Primer Nivel de Atención. Hombre trans. En tratamiento de afirmación de género con masculinización hormonal (testosterona) desde hace 3 años. Conserva útero y cérvix, sin cirugías de afirmación de género pélvicas. Mantiene relaciones sexuales con mujeres cisgénero y hombres cisgénero. No presenta controles de salud ni tamizajes preventivos en los últimos 5 años. Expresa su deseo de iniciar el trámite de cambio registral en el futuro."
  },
  {
    "numb": 409,
    "id": 409,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Salud Sexual, Reproductiva e ITS",
    "TEMA": "Diversidad sexual y terapia hormonal",
    "question": "Durante la anamnesis, Mateo menciona que mantiene relaciones sexuales anales/vaginales con penetración con su pareja (hombre cisgénero) y manifiesta duda sobre si la testosterona actúa como método anticonceptivo. ¿Cuál es el consejo clínico adecuado basado en la evidencia?",
    "options": [
      "a. Confirmar que el tratamiento con testosterona genera anovulación permanente desde el primer mes, garantizando eficacia anticonceptiva",
      "b. Explicar que la terapia de masculinización hormonal no es un método anticonceptivo eficaz",
      "c. Recomendar el uso de anticonceptivos orales combinados con altas dosis de etinilestradiol para no interferir con los niveles plasmáticos de andrógenos.",
      "d. Se deberían aconsejar métodos anticonceptivos no hormonales."
    ],
    "answer": [
      "b. Explicar que la terapia de masculinización hormonal no es un método anticonceptivo eficaz"
    ],
    "comment": "Aunque la testosterona suele inducir amenorrea, la ovulación puede persistir o reanudarse de forma impredecible; por ello no es un método anticonceptivo y debe brindarse consejería anticonceptiva (además de prevención de ITS) si existen prácticas con riesgo de embarazo.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 5: Mateo, 35 años. Motivo de consulta: Control de salud de rutina e inicio de seguimiento en el Primer Nivel de Atención. Hombre trans. En tratamiento de afirmación de género con masculinización hormonal (testosterona) desde hace 3 años. Conserva útero y cérvix, sin cirugías de afirmación de género pélvicas. Mantiene relaciones sexuales con mujeres cisgénero y hombres cisgénero. No presenta controles de salud ni tamizajes preventivos en los últimos 5 años. Expresa su deseo de iniciar el trámite de cambio registral en el futuro."
  },
  {
    "numb": 410,
    "id": 410,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "Viñeta 6: Marcelo, 16 años. Sano. Motivo de consulta: odinofagia. Refiere dolor de 48 horas de evolución de inicio súbito. Disfagia para sólidos. Presentó fiebre de hasta 39°C constatada en domicilio. Niega tener tos, congestión nasal, rinorrea o irritación ocular. Al examen: TAX 38.7°C. FC 95 lpm. FR 14 rpm. PA 100/60 mmHg. PyM: normocoloreadas, sin exantemas. BF: Se observa edema amigdalino y uvular con presencia de exudados blanquecinos en parches sobre ambas amígdalas. Se aprecian petequias en el paladar blando. Cuello: adenopatías cervicales anteriores de 1.5 cm, bilaterales, móviles y marcadamente dolorosas a la palpación. Abd: no se palpan visceromegalias.<br>26. Utilizando los criterios de Centor para este paciente, ¿cuál es su puntaje y la conducta recomendada según las fuentes?",
    "options": [
      "a. 1 punto; se recomienda tratamiento únicamente sintomático.",
      "b. 2 puntos; el testeo microbiológico es opcional.",
      "c. 4 puntos; se debe realizar una prueba rápida de antígenos (RADT) o cultivo para confirmar Streptococcus pyogenes.",
      "d. 4 puntos; se debe iniciar tratamiento antibiótico empírico de inmediato sin necesidad de pruebas."
    ],
    "answer": [
      "c. 4 puntos; se debe realizar una prueba rápida de antígenos (RADT) o cultivo para confirmar Streptococcus pyogenes."
    ],
    "comment": "Marcelo suma 4 criterios de Centor: fiebre >38°C (+1), ausencia de tos (+1), adenopatías cervicales anteriores dolorosas (+1) y exudado amigdalino (+1). Con 3–4 puntos, las guías recomiendan confirmar mediante prueba rápida de antígenos o cultivo antes de indicar antibióticos.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 411,
    "id": 411,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "Marcelo pregunta cuál es la causa más probable de su condición. Según la epidemiología en adolescentes, ¿cuál es la respuesta correcta?",
    "options": [
      "a. El Estreptococo del grupo A (EGA) es responsable de la gran mayoría (>80%) de los casos.",
      "b. La mononucleosis infecciosa por virus de Epstein-Barr es la causa en el 50% de los adolescentes con exudados.",
      "c. Los virus respiratorios son la causa más frecuente, incluso si el cuadro sugiere una etiología bacteriana.",
      "d. Fusobacterium necrophorum es la etiología principal en este grupo etario."
    ],
    "answer": [
      "c. Los virus respiratorios son la causa más frecuente, incluso si el cuadro sugiere una etiología bacteriana."
    ],
    "comment": "En adolescentes y adultos, la mayoría de las faringitis agudas (incluso aquellas con puntaje de Centor elevado; con 4 puntos la probabilidad de EGA ronda ~50%) tienen etiología viral, por eso se sugiere confirmación microbiológica.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 6: Marcelo, 16 años. Sano. Motivo de consulta: odinofagia. Refiere dolor de 48 horas de evolución de inicio súbito. Disfagia para sólidos. Presentó fiebre de hasta 39°C constatada en domicilio. Niega tener tos, congestión nasal, rinorrea o irritación ocular. Al examen: TAX 38.7°C. FC 95 lpm. FR 14 rpm. PA 100/60 mmHg. PyM: normocoloreadas, sin exantemas. BF: Se observa edema amigdalino y uvular con presencia de exudados blanquecinos en parches sobre ambas amígdalas. Se aprecian petequias en el paladar blando. Cuello: adenopatías cervicales anteriores de 1.5 cm, bilaterales, móviles y marcadamente dolorosas a la palpación. Abd: no se palpan visceromegalias."
  },
  {
    "numb": 412,
    "id": 412,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "¿Cuál es el objetivo principal de administrar antibióticos en un caso confirmado de faringitis estreptocócica?",
    "options": [
      "a. Reducir la duración de los síntomas en al menos 5 días.",
      "b. Evitar la progresión a una glomerulonefritis postestreptocócica, la cual se previene siempre con el tratamiento.",
      "c. Tratar el dolor de forma más efectiva que con analgésicos orales.",
      "d. Prevenir complicaciones no supurativas, específicamente la fiebre reumática aguda."
    ],
    "answer": [
      "d. Prevenir complicaciones no supurativas, específicamente la fiebre reumática aguda."
    ],
    "comment": "El principal objetivo del tratamiento antibiótico en la faringitis por Streptococcus pyogenes es prevenir la fiebre reumática aguda (además de reducir complicaciones supurativas locales, contagiosidad y acortar levemente ~1 día los síntomas).",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 6: Marcelo, 16 años. Sano. Motivo de consulta: odinofagia. Refiere dolor de 48 horas de evolución de inicio súbito. Disfagia para sólidos. Presentó fiebre de hasta 39°C constatada en domicilio. Niega tener tos, congestión nasal, rinorrea o irritación ocular. Al examen: TAX 38.7°C. FC 95 lpm. FR 14 rpm. PA 100/60 mmHg. PyM: normocoloreadas, sin exantemas. BF: Se observa edema amigdalino y uvular con presencia de exudados blanquecinos en parches sobre ambas amígdalas. Se aprecian petequias en el paladar blando. Cuello: adenopatías cervicales anteriores de 1.5 cm, bilaterales, móviles y marcadamente dolorosas a la palpación. Abd: no se palpan visceromegalias."
  },
  {
    "numb": 413,
    "id": 413,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "Si se confirma la presencia de EGA y considerando que el paciente no tiene alergias medicamentosas, ¿cuál es el esquema de tratamiento de primera línea preferido?",
    "options": [
      "a. Amoxicilina 500 mg cada 8 horas durante 10 días.",
      "b. Azitromicina 500 mg una vez al día por 3 días.",
      "c. Amoxicilina-clavulanato 875/125 mg cada 12 horas por 7 días.",
      "d. Penicilina G benzatínica 1.2 millones de UI vía intramuscular, únicamente si hay riesgo de mala adherencia."
    ],
    "answer": [
      "a. Amoxicilina 500 mg cada 8 horas durante 10 días."
    ],
    "comment": "La amoxicilina oral (o penicilina V) por 10 días es el tratamiento de primera línea por su eficacia uniforme frente a EGA (sin resistencia reportada), espectro estrecho y seguridad. No se requiere inhibidor de betalactamasas ni macrólidos salvo alergia.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 6: Marcelo, 16 años. Sano. Motivo de consulta: odinofagia. Refiere dolor de 48 horas de evolución de inicio súbito. Disfagia para sólidos. Presentó fiebre de hasta 39°C constatada en domicilio. Niega tener tos, congestión nasal, rinorrea o irritación ocular. Al examen: TAX 38.7°C. FC 95 lpm. FR 14 rpm. PA 100/60 mmHg. PyM: normocoloreadas, sin exantemas. BF: Se observa edema amigdalino y uvular con presencia de exudados blanquecinos en parches sobre ambas amígdalas. Se aprecian petequias en el paladar blando. Cuello: adenopatías cervicales anteriores de 1.5 cm, bilaterales, móviles y marcadamente dolorosas a la palpación. Abd: no se palpan visceromegalias."
  },
  {
    "numb": 414,
    "id": 414,
    "discipline": "Medicina Familiar",
    "SISTEMA": "Respiratorio",
    "TEMA": "Infecciones respiratorias altas (Resfrío y faringitis)",
    "question": "En cuanto al manejo sintomático de Marcelo ¿qué intervención tiene mayor nivel de recomendación para el alivio del dolor?",
    "options": [
      "a. El uso rutinario de glucocorticoides sistémicos (como dexametasona) para reducir la inflamación.",
      "b. Antibióticos inmediatos, ya que estos suelen resolver el dolor en menos de 12 horas.",
      "c. Analgésicos orales sistémicos como el ibuprofeno o el paracetamol.",
      "d. Caramelos de benzocaína como terapia única debido a su inicio de acción ultra rápido."
    ],
    "answer": [
      "c. Analgésicos orales sistémicos como el ibuprofeno o el paracetamol."
    ],
    "comment": "Los AINE (ibuprofeno) y el paracetamol por vía oral constituyen el tratamiento de primera línea con mayor respaldo para aliviar la odinofagia y la fiebre en la faringitis aguda.",
    "infoQuesto": "1er Parcial 01/08/2026",
    "vignetteContext": "Viñeta 6: Marcelo, 16 años. Sano. Motivo de consulta: odinofagia. Refiere dolor de 48 horas de evolución de inicio súbito. Disfagia para sólidos. Presentó fiebre de hasta 39°C constatada en domicilio. Niega tener tos, congestión nasal, rinorrea o irritación ocular. Al examen: TAX 38.7°C. FC 95 lpm. FR 14 rpm. PA 100/60 mmHg. PyM: normocoloreadas, sin exantemas. BF: Se observa edema amigdalino y uvular con presencia de exudados blanquecinos en parches sobre ambas amígdalas. Se aprecian petequias en el paladar blando. Cuello: adenopatías cervicales anteriores de 1.5 cm, bilaterales, móviles y marcadamente dolorosas a la palpación. Abd: no se palpan visceromegalias."
  },
  {
    "numb": 415,
    "id": 415,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Violencia basada en género y doméstica",
    "question": "Según el Manual \"Atención de salud para las mujeres que han sufrido violencia de pareja o violencia sexual\", ¿qué acción se debe evitar durante la atención de primera línea a una mujer que sufre violencia basada en género?",
    "options": [
      "a. Garantizar un entorno de consulta seguro, privado y confidencial.",
      "b. Escuchar de manera activa, respetando los tiempos de la mujer.",
      "c. Convencer a la mujer para que abandone de inmediato la relación violenta.",
      "d. Ofrecer información y recursos para que ella tome sus propias decisiones."
    ],
    "answer": [
      "c. Convencer a la mujer para que abandone de inmediato la relación violenta."
    ],
    "comment": "El apoyo de primera línea (ANIMA) enfatiza escuchar sin juzgar y respetar la autonomía de la mujer; nunca se debe presionar o intentar convencerla de tomar decisiones apresuradas (como abandonar inmediatamente la relación) que puedan aumentar su riesgo.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 416,
    "id": 416,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Violencia basada en género y doméstica",
    "question": "De acuerdo con las directrices de la OMS citadas en el Manual, ¿cuál es la recomendación respecto a la detección de la violencia?",
    "options": [
      "a. Se exige la aplicación de un cuestionario de indagación sistemática a todas las pacientes sin excepción.",
      "b. Se prohíbe a los médicos preguntar sobre el tema a menos que haya denuncia judicial previa.",
      "c. Se recomienda el método de tamizaje o detección universal en las consultas del PNA.",
      "d. Se alienta a mencionar el tema ante indicadores de riesgo tales como lesiones o relatos."
    ],
    "answer": [
      "d. Se alienta a mencionar el tema ante indicadores de riesgo tales como lesiones o relatos."
    ],
    "comment": "Las directrices de la OMS no recomiendan el tamizaje universal indiscriminado cuando no existen condiciones mínimas de privacidad/respuesta, sino la indagación clínica dirigida ante signos, síntomas o indicadores de sospecha en un entorno seguro.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 417,
    "id": 417,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Depresión (adolescencia y adulto mayor)",
    "question": "Según la \"Guía de práctica clínica: Abordaje de la depresión en el primer nivel de atención\", ¿qué diferencias se identifican entre duelo y depresión?",
    "options": [
      "a. En el duelo predomina la ideación delirante, mientras que en la depresión la autoestima se mantiene intacta.",
      "b. En el duelo la autoestima se encuentra conservada, mientras que en la depresión se encuentra frecuentemente afectada.",
      "c. En el duelo el humor es menos constante, mientras que en la depresión los síntomas disminuyen drásticamente en días.",
      "d. En el duelo predomina la desesperanza, mientras que en la depresión el sentimiento imperante es solo de pérdida."
    ],
    "answer": [
      "b. En el duelo la autoestima se encuentra conservada, mientras que en la depresión se encuentra frecuentemente afectada."
    ],
    "comment": "En el duelo normal predomina el sentimiento de vacío y pérdida con autoestima generalmente conservada; en el episodio depresivo mayor son frecuentes los sentimientos de inutilidad, desvalorización y culpa patológica.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 418,
    "id": 418,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Conducta suicida y prevención del suicidio",
    "question": "Un profesional de la salud del PNA evalúa a un paciente que expresa reiteradamente: \"Desearía acostarme a dormir y no despertar más para terminar con esta angustia\". Sin embargo, el usuario niega explícitamente la intención de hacerse daño o de planificar un método para finalizar con su vida. ¿Cómo caracterizaría la sintomatología referida?",
    "options": [
      "a. Conducta autolesiva no suicida.",
      "b. Ideación suicida con plan implícito.",
      "c. Ideas de muerte sin planificación suicida.",
      "d. Intención suicida pura."
    ],
    "answer": [
      "c. Ideas de muerte sin planificación suicida."
    ],
    "comment": "Expresar deseos de morir o no despertar sin intención activa de provocarse la muerte ni un plan elaborado corresponde a ideas de muerte / ideación pasiva sin planificación suicida, lo que igual requiere valoración clínica cuidadosa del riesgo.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 419,
    "id": 419,
    "discipline": "Salud Mental",
    "SISTEMA": null,
    "TEMA": "Conducta suicida y prevención del suicidio",
    "question": "Un paciente egresa de una internación psiquiátrica luego de haber realizado un Intento de Autoeliminación (IAE), según la Guía de práctica clínica \"Abordaje de la conducta suicida\" ¿cómo se caracteriza el \"período de transición\"?",
    "options": [
      "a. La internación suprime el riesgo de un nuevo intento de suicidio.",
      "b. Durante el primer mes luego del alta, el riesgo de suicidio disminuye.",
      "c. La tasa de suicidio se incrementa respecto de población general.",
      "d. El riesgo de recidiva aumenta dos años después de la internación"
    ],
    "answer": [
      "c. La tasa de suicidio se incrementa respecto de población general."
    ],
    "comment": "Las primeras semanas y meses posteriores al alta de una internación psiquiátrica por IAE («período de transición») constituyen una etapa de muy alto riesgo en la que la tasa de suicidio es marcadamente superior a la de la población general, exigiendo seguimiento estrecho.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 420,
    "id": 420,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Profesionalismo y evaluación por competencias",
    "question": "¿Cuál de las siguientes afirmaciones define mejor el profesionalismo médico?",
    "options": [
      "a. Es la demostración de competencia científica y habilidades clínicas que permiten resolver eficazmente los problemas de salud de los pacientes.",
      "b. Es el conjunto de conocimientos, habilidades, valores que sustentan una práctica médica científica, ética y humanista, que fomenta la confianza entre paciente y sociedad.",
      "c. Es la adhesión rigurosa a las normas, protocolos y regulaciones institucionales como principal expresión de una práctica profesional de calidad.",
      "d. Es una característica personal basada principalmente en la vocación y la integridad individual, que se mantiene estable a lo largo de la vida profesional y depende de la formación."
    ],
    "answer": [
      "b. Es el conjunto de conocimientos, habilidades, valores que sustentan una práctica médica científica, ética y humanista, que fomenta la confianza entre paciente y sociedad."
    ],
    "comment": "El profesionalismo médico integra competencias científicas, éticas, comunicacionales y actitudinales al servicio del paciente y de la sociedad, sosteniendo el contrato social y la confianza pública en la profesión.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 421,
    "id": 421,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Profesionalismo y evaluación por competencias",
    "question": "Un docente desea evaluar si un estudiante es capaz de comunicar un diagnóstico de hipertensión a un paciente, explorar sus preocupaciones y construir un plan terapéutico compartido en un escenario estandarizado con un actor (ECPS). ¿En qué nivel de la pirámide de Miller se sitúa principalmente esta evaluación?",
    "options": [
      "a. Saber (Knows), porque evalúa conocimientos teóricos sobre comunicación.",
      "b. Saber cómo (Knows how), porque el estudiante explica cómo actuaría frente al paciente.",
      "c. Mostrar cómo (Shows how), porque demuestra su desempeño en una situación clínica simulada.",
      "d. Hacer (Does), porque evalúa el desempeño del estudiante en la práctica clínica habitual con pacientes reales."
    ],
    "answer": [
      "c. Mostrar cómo (Shows how), porque demuestra su desempeño en una situación clínica simulada."
    ],
    "comment": "En la pirámide de Miller, los exámenes clínicos con pacientes simulados/estandarizados (ECOE/ECPS) corresponden al nivel «Mostrar cómo» (Shows how), en contraste con «Hacer» (desempeño en la práctica real).",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 422,
    "id": 422,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Toma de decisiones compartidas",
    "question": "Un hombre de 74 años con fibrilación auricular no valvular debe iniciar tratamiento anticoagulante. Existen varias alternativas terapéuticas con eficacia comparable, pero con diferencias en el riesgo de sangrado, la necesidad de controles periódicos y el costo. El paciente pregunta: \"Doctor, ¿qué haría usted si estuviera en mi lugar?\" ¿Cuál de las siguientes respuestas refleja mejor la toma de decisiones compartidas?",
    "options": [
      "a. \"La evidencia muestra que una de las opciones que le propongo ofrece mejores resultados en pacientes con patologías similares a la que usted tiene, por lo que es esa la que le recomiendo.\"",
      "b. \"Le explicaré las alternativas, beneficios y riesgos; y luego me gustaría conocer los aspectos importantes para usted, antes de decidir juntos cuál se adapta mejor a su situación.\"",
      "c. \"Todas las opciones que le estoy proponiendo son válidas para usted desde el punto de vista científico, por lo que la decisión depende exclusivamente de usted quien es el beneficiario.\"",
      "d. \"Mi obligación profesional es indicarle el tratamiento que considero más adecuado para su situación actual; si usted no está de acuerdo, podemos solicitar una segunda opinión, es su derecho.\""
    ],
    "answer": [
      "b. \"Le explicaré las alternativas, beneficios y riesgos; y luego me gustaría conocer los aspectos importantes para usted, antes de decidir juntos cuál se adapta mejor a su situación.\""
    ],
    "comment": "La toma de decisiones compartidas combina la mejor evidencia médica (explicar opciones, riesgos y beneficios) con los valores y preferencias del paciente antes de consensuar una decisión conjunta (evitando tanto el paternalismo como el abandono decisional).",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 423,
    "id": 423,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Desgaste por empatía y Síndrome de Burnout",
    "question": "Una médica de 31 años comenzó hace ocho meses a trabajar en el hospital. Al incorporarse se ofrecía voluntariamente para cubrir guardias, permanecía varias horas después del horario laboral y manifestaba que \"por fin había encontrado el trabajo de sus sueños\". Actualmente comenta que el esfuerzo que realiza no se corresponde con el reconocimiento recibido, siente que nunca logra terminar sus tareas y duda de su capacidad para responder adecuadamente a las demandas asistenciales. A pesar de ello, continúa manteniendo un alto nivel de compromiso laboral. ¿En qué fase del síndrome de burnout se encuentra?",
    "options": [
      "a. Fase de apatía",
      "b. Fase de frustración.",
      "c. Fase inicial o de entusiasmo.",
      "d. Fase de estancamiento."
    ],
    "answer": [
      "d. Fase de estancamiento."
    ],
    "comment": "Tras la fase de entusiasmo inicial, la fase de estancamiento (o desilusión temprana en el modelo evolutivo de Edelwich y Brodsky) aparece cuando se percibe desequilibrio entre el esfuerzo invertido y las recompensas obtenidas, surgen dudas de eficacia, pero aún se sostiene el compromiso laboral antes de pasar a la frustración y la apatía.",
    "infoQuesto": "1er Parcial 01/08/2026"
  },
  {
    "numb": 424,
    "id": 424,
    "discipline": "Psicología Médica",
    "SISTEMA": null,
    "TEMA": "Toma de decisiones compartidas",
    "question": "María José trabaja en varias casas de familia en Maldonado. El miércoles fue a la policlínica muy molesta y con mucho dolor abdominal. El médico le da pase al cirujano a la brevedad porque en el examen físico constata una hernia inguinal. En una de las consultas el cirujano le plantea: \"En función de lo que venimos conversando ...Dime qué es lo más importante para ti ante esta realidad, ¿cuándo hacerla? Te parece antes de que empiece la temporada, así damos tiempo a la recuperación.\" Según el modelo de los tres diálogos de Brunett, este planteo a qué momento corresponde.",
    "options": [
      "a. al inicio de la RMP",
      "b. a la Charla de Equipo",
      "c. a la charla de Opciones",
      "d. a la charla de Decisiones."
    ],
    "answer": [
      "d. a la charla de Decisiones."
    ],
    "comment": "En el modelo de los tres diálogos (Elwyn/Brunett), la Charla de Decisiones (Decision Talk) se centra en explorar qué es lo más importante para el paciente en función de su contexto vital y avanzar hacia una preferencia informada y un acuerdo concreto sobre qué hacer y cuándo.",
    "infoQuesto": "1er Parcial 01/08/2026"
  }
];
