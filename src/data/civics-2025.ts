export interface CivicsQuestion {
  number: number;
  category: string;
  subcategory: string;
  question: string;
  acceptedAnswers: string[];
  questionEs: string;
  acceptedAnswersEs: string[];
  is6520: boolean;
  dynamicField: 'us_senators' | 'us_representative' | 'speaker_of_house' | 'president' | 'vice_president' | 'chief_justice' | 'governor' | 'state_capital' | null;
}

export const CIVICS_META = {
  version: "2025",
  formNumber: "M-1778 (09/25)",
  effectiveDate: "2025-10-20",
  totalQuestions: 128,
  examAskCount: 20,
  examPassScore: 12,
  examFailStop: 9,
  senior6520BankCount: 20,
  senior6520AskCount: 10,
  senior6520PassScore: 6,
  officialSourceUrl: 'https://www.uscis.gov/citizenship/find-study-materials-and-resources/study-for-the-test',
  officialUpdatesUrl: 'https://www.uscis.gov/citizenship/testupdates',
};

export const CIVICS_QUESTIONS: CivicsQuestion[] = [
  {
    "number": 1,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "What is the form of government of the United States?",
    "acceptedAnswers": [
      "Republic",
      "Constitution-based federal republic",
      "Representative democracy"
    ],
    "questionEs": "¿Cuál es la forma de gobierno de los Estados Unidos?",
    "acceptedAnswersEs": [
      "República",
      "República federal basada en la Constitución",
      "Democracia representativa"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 2,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "What is the supreme law of the land?",
    "acceptedAnswers": [
      "(U.S.) Constitution"
    ],
    "questionEs": "¿Cuál es la ley suprema de la nación?",
    "acceptedAnswersEs": [
      "La Constitución (de los EE. UU.)"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 3,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "Name one thing the U.S. Constitution does.",
    "acceptedAnswers": [
      "Forms the government",
      "Defines powers of government",
      "Defines the parts of government",
      "Protects the rights of the people"
    ],
    "questionEs": "Mencione una cosa que hace la Constitución de los EE. UU.",
    "acceptedAnswersEs": [
      "Forma el gobierno",
      "Define los poderes del gobierno",
      "Define las partes del gobierno",
      "Protege los derechos del pueblo"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 4,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "The U.S. Constitution starts with the words “We the People.” What does “We the People” mean?",
    "acceptedAnswers": [
      "Self-government",
      "Popular sovereignty",
      "Consent of the governed",
      "People should govern themselves",
      "(Example of) social contract"
    ],
    "questionEs": "La Constitución de los EE. UU. comienza con las palabras “We the People” (“Nosotros el Pueblo”). ¿Qué significa “Nosotros el Pueblo”?",
    "acceptedAnswersEs": [
      "Autogobierno",
      "Soberanía popular",
      "Consentimiento de los gobernados",
      "El pueblo debe gobernarse a sí mismo",
      "(Ejemplo de un) contrato social"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 5,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "How are changes made to the U.S. Constitution?",
    "acceptedAnswers": [
      "Amendments",
      "The amendment process"
    ],
    "questionEs": "¿Cómo se hacen cambios a la Constitución de los EE. UU.?",
    "acceptedAnswersEs": [
      "Enmiendas",
      "El proceso de enmienda"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 6,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "What does the Bill of Rights protect?",
    "acceptedAnswers": [
      "(The basic) rights of Americans",
      "(The basic) rights of people living in the United States"
    ],
    "questionEs": "¿Qué protege la Carta de Derechos?",
    "acceptedAnswersEs": [
      "Los derechos (básicos) de los estadounidenses",
      "Los derechos (básicos) de las personas que viven en los Estados Unidos"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 7,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "How many amendments does the U.S. Constitution have?",
    "acceptedAnswers": [
      "Twenty-seven (27)"
    ],
    "questionEs": "¿Cuántas enmiendas tiene la Constitución de los EE. UU.?",
    "acceptedAnswersEs": [
      "Veintisiete (27)"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 8,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "Why is the Declaration of Independence important?",
    "acceptedAnswers": [
      "It says America is free from British control.",
      "It says all people are created equal.",
      "It identifies inherent rights.",
      "It identifies individual freedoms."
    ],
    "questionEs": "¿Por qué es importante la Declaración de Independencia?",
    "acceptedAnswersEs": [
      "Dice que América es libre del control británico.",
      "Dice que todas las personas son creadas iguales.",
      "Identifica derechos inherentes.",
      "Identifica libertades individuales."
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 9,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "What founding document said the American colonies were free from Britain?",
    "acceptedAnswers": [
      "Declaration of Independence"
    ],
    "questionEs": "¿Qué documento fundacional estableció que las colonias americanas eran libres de Gran Bretaña?",
    "acceptedAnswersEs": [
      "La Declaración de Independencia"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 10,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "Name two important ideas from the Declaration of Independence and the U.S. Constitution.",
    "acceptedAnswers": [
      "Equality",
      "Liberty",
      "Social contract",
      "Natural rights",
      "Limited government",
      "Self-government"
    ],
    "questionEs": "Mencione dos ideas importantes de la Declaración de Independencia y de la Constitución de los EE. UU.",
    "acceptedAnswersEs": [
      "Igualdad",
      "Libertad",
      "Contrato social",
      "Derechos naturales",
      "Gobierno limitado",
      "Autogobierno"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 11,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "The words “Life, Liberty, and the pursuit of Happiness” are in what founding document?",
    "acceptedAnswers": [
      "Declaration of Independence"
    ],
    "questionEs": "¿En qué documento fundacional se encuentran las palabras “Vida, Libertad y la búsqueda de la Felicidad”?",
    "acceptedAnswersEs": [
      "La Declaración de Independencia"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 12,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "What is the economic system of the United States?",
    "acceptedAnswers": [
      "Capitalism",
      "Free market economy"
    ],
    "questionEs": "¿Cuál es el sistema económico de los Estados Unidos?",
    "acceptedAnswersEs": [
      "Capitalismo",
      "Economía de mercado libre"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 13,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "What is the rule of law?",
    "acceptedAnswers": [
      "Everyone must follow the law.",
      "Leaders must obey the law.",
      "Government must obey the law.",
      "No one is above the law."
    ],
    "questionEs": "¿Qué es el Estado de derecho (el imperio de la ley)?",
    "acceptedAnswersEs": [
      "Todos deben cumplir la ley.",
      "Los líderes deben obedecer la ley.",
      "El gobierno debe obedecer la ley.",
      "Nadie está por encima de la ley."
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 14,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "Many documents influenced the U.S. Constitution. Name one.",
    "acceptedAnswers": [
      "Declaration of Independence",
      "Articles of Confederation",
      "Federalist Papers",
      "Anti-Federalist Papers",
      "Virginia Declaration of Rights",
      "Fundamental Orders of Connecticut",
      "Mayflower Compact",
      "Iroquois Great Law of Peace"
    ],
    "questionEs": "Muchos documentos influyeron en la Constitución de los EE. UU. Mencione uno.",
    "acceptedAnswersEs": [
      "La Declaración de Independencia",
      "Los Artículos de la Confederación",
      "Los Documentos Federalistas",
      "Los Documentos Antifederalistas",
      "La Declaración de Derechos de Virginia",
      "Las Órdenes Fundamentales de Connecticut",
      "El Pacto del Mayflower",
      "La Gran Ley de la Paz de los Iroqueses"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 15,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "A: Principles of American Government",
    "question": "There are three branches of government. Why?",
    "acceptedAnswers": [
      "So one part does not become too powerful",
      "Checks and balances",
      "Separation of powers"
    ],
    "questionEs": "Hay tres ramas del gobierno. ¿Por qué?",
    "acceptedAnswersEs": [
      "Para que una parte no se vuelva demasiado poderosa",
      "Freno y contrapeso (cheques y balances)",
      "Separación de poderes"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 16,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Name the three branches of government.",
    "acceptedAnswers": [
      "Legislative, executive, and judicial",
      "Congress, president, and the courts"
    ],
    "questionEs": "Mencione las tres ramas del gobierno.",
    "acceptedAnswersEs": [
      "Legislativa, ejecutiva y judicial",
      "El Congreso, el presidente y los tribunales"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 17,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "The President of the United States is in charge of which branch of government?",
    "acceptedAnswers": [
      "Executive branch"
    ],
    "questionEs": "¿De qué rama del gobierno está a cargo el Presidente de los Estados Unidos?",
    "acceptedAnswersEs": [
      "La rama ejecutiva"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 18,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "What part of the federal government writes laws?",
    "acceptedAnswers": [
      "(U.S.) Congress",
      "(U.S. or national) legislature",
      "Legislative branch"
    ],
    "questionEs": "¿Qué parte del gobierno federal escribe las leyes?",
    "acceptedAnswersEs": [
      "El Congreso (de los EE. UU.)",
      "La legislatura (de los EE. UU. o nacional)",
      "La rama legislativa"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 19,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "What are the two parts of the U.S. Congress?",
    "acceptedAnswers": [
      "Senate and House (of Representatives)"
    ],
    "questionEs": "¿Cuáles son las dos partes del Congreso de los EE. UU.?",
    "acceptedAnswersEs": [
      "El Senado y la Cámara de Representantes"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 20,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Name one power of the U.S. Congress.",
    "acceptedAnswers": [
      "Writes laws",
      "Declares war",
      "Makes the federal budget"
    ],
    "questionEs": "Mencione un poder del Congreso de los EE. UU.",
    "acceptedAnswersEs": [
      "Escribe las leyes",
      "Declara la guerra",
      "Crea el presupuesto federal"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 21,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "How many U.S. senators are there?",
    "acceptedAnswers": [
      "One hundred (100)"
    ],
    "questionEs": "¿Cuántos senadores de los EE. UU. hay?",
    "acceptedAnswersEs": [
      "Cien (100)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 22,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "How long is a term for a U.S. senator?",
    "acceptedAnswers": [
      "Six (6) years"
    ],
    "questionEs": "¿Cuál es la duración del mandato de un senador de los EE. UU.?",
    "acceptedAnswersEs": [
      "Seis (6) años"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 23,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Who is one of your state’s U.S. senators now?",
    "acceptedAnswers": [
      "Answers will vary. [District of Columbia residents and residents of U.S. territories should answer that D.C. (or the territory where the applicant lives) has no U.S. senators.]"
    ],
    "questionEs": "¿Quién es uno de los senadores federales de su estado actualmente?",
    "acceptedAnswersEs": [
      "Las respuestas variarán. [Los residentes del Distrito de Columbia y los residentes de los territorios de EE. UU. deben responder que D.C. (o el territorio donde vive el solicitante) no tiene senadores federales]."
    ],
    "is6520": false,
    "dynamicField": "us_senators"
  },
  {
    "number": 24,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "How many voting members are in the House of Representatives?",
    "acceptedAnswers": [
      "Four hundred thirty-five (435)"
    ],
    "questionEs": "¿Cuántos miembros con derecho a voto hay en la Cámara de Representantes?",
    "acceptedAnswersEs": [
      "Cuatrocientos treinta y cinco (435)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 25,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "How long is a term for a member of the House of Representatives?",
    "acceptedAnswers": [
      "Two (2) years"
    ],
    "questionEs": "¿Cuál es la duración del mandato de un miembro de la Cámara de Representantes?",
    "acceptedAnswersEs": [
      "Dos (2) años"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 26,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Why do U.S. representatives serve shorter terms than U.S. senators?",
    "acceptedAnswers": [
      "To more closely follow public opinion"
    ],
    "questionEs": "¿Por qué los representantes de EE. UU. sirven por mandatos más cortos que los senadores de EE. UU.?",
    "acceptedAnswersEs": [
      "Para seguir más de cerca la opinión pública"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 27,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "How many senators does each state have?",
    "acceptedAnswers": [
      "Two (2)"
    ],
    "questionEs": "¿Cuántos senadores tiene cada estado?",
    "acceptedAnswersEs": [
      "Dos (2)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 28,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Why does each state have two senators?",
    "acceptedAnswers": [
      "Equal representation (for small states)",
      "The Great Compromise (Connecticut Compromise)"
    ],
    "questionEs": "¿Por qué cada estado tiene dos senadores?",
    "acceptedAnswersEs": [
      "Representación igualitaria (para los estados pequeños)",
      "El Gran Compromiso (el Compromiso de Connecticut)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 29,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Name your U.S. representative.",
    "acceptedAnswers": [
      "Answers will vary. [Residents of territories with nonvoting Delegates or Resident Commissioners may provide the name of that Delegate or Commissioner. Also acceptable is any statement that the territory has no (voting) representatives in Congress.]"
    ],
    "questionEs": "Mencione a su representante de EE. UU.",
    "acceptedAnswersEs": [
      "Las respuestas variarán. [Los residentes de territorios con Delegados o Comisionados Residentes sin derecho a voto pueden proporcionar el nombre de dicho Delegado o Comisionado. También se acepta cualquier declaración de que el territorio no tiene representantes (con derecho a voto) en el Congreso]."
    ],
    "is6520": false,
    "dynamicField": "us_representative"
  },
  {
    "number": 30,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "What is the name of the Speaker of the House of Representatives now?",
    "acceptedAnswers": [
      "Mike Johnson",
      "Johnson",
      "James Michael Johnson (birth name)"
    ],
    "questionEs": "¿Cuál es el nombre del presidente de la Cámara de Representantes actualmente?",
    "acceptedAnswersEs": [
      "Mike Johnson",
      "Johnson",
      "James Michael Johnson (nombre de nacimiento)"
    ],
    "is6520": true,
    "dynamicField": "speaker_of_house"
  },
  {
    "number": 31,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Who does a U.S. senator represent?",
    "acceptedAnswers": [
      "Citizens of their state",
      "People of their state"
    ],
    "questionEs": "¿A quién representa un senador de EE. UU.?",
    "acceptedAnswersEs": [
      "A los ciudadanos de su estado",
      "A la gente de su estado"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 32,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Who elects U.S. senators?",
    "acceptedAnswers": [
      "Citizens from their state"
    ],
    "questionEs": "¿Quién elige a los senadores de EE. UU.?",
    "acceptedAnswersEs": [
      "Los ciudadanos de su estado"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 33,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Who does a member of the House of Representatives represent?",
    "acceptedAnswers": [
      "Citizens in their (congressional) district",
      "Citizens in their district",
      "People from their (congressional) district",
      "People in their district"
    ],
    "questionEs": "¿A quién representa un miembro de la Cámara de Representantes?",
    "acceptedAnswersEs": [
      "A los ciudadanos de su distrito (congresional)",
      "A los ciudadanos de su distrito",
      "A la gente de su distrito (congresional)",
      "A la gente de su distrito"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 34,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Who elects members of the House of Representatives?",
    "acceptedAnswers": [
      "Citizens from their (congressional) district"
    ],
    "questionEs": "¿Quién elige a los miembros de la Cámara de Representantes?",
    "acceptedAnswersEs": [
      "Los ciudadanos de su distrito (congresional)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 35,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Some states have more representatives than other states. Why?",
    "acceptedAnswers": [
      "(Because of) the state’s population",
      "(Because) they have more people",
      "(Because) some states have more people"
    ],
    "questionEs": "Algunos estados tienen más representantes que otros estados. ¿Por qué?",
    "acceptedAnswersEs": [
      "(Debido a) la población del estado",
      "(Porque) tienen más gente",
      "(Porque) algunos estados tienen más gente"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 36,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "The President of the United States is elected for how many years?",
    "acceptedAnswers": [
      "Four (4) years"
    ],
    "questionEs": "¿Por cuántos años es elegido el presidente de los Estados Unidos?",
    "acceptedAnswersEs": [
      "Cuatro (4) años"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 37,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "The President of the United States can serve only two terms. Why?",
    "acceptedAnswers": [
      "(Because of) the 22nd Amendment",
      "To keep the president from becoming too powerful"
    ],
    "questionEs": "El presidente de los Estados Unidos solo puede servir dos mandatos. ¿Por qué?",
    "acceptedAnswersEs": [
      "(Debido a) la Enmienda 22",
      "Para evitar que el presidente se vuelva demasiado poderoso"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 38,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "What is the name of the President of the United States now?",
    "acceptedAnswers": [
      "Donald J. Trump",
      "Donald Trump",
      "Trump"
    ],
    "questionEs": "¿Cuál es el nombre del presidente de los Estados Unidos actualmente?",
    "acceptedAnswersEs": [
      "Donald J. Trump",
      "Donald Trump",
      "Trump"
    ],
    "is6520": true,
    "dynamicField": "president"
  },
  {
    "number": 39,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "What is the name of the Vice President of the United States now?",
    "acceptedAnswers": [
      "JD Vance",
      "Vance"
    ],
    "questionEs": "¿Cuál es el nombre del vicepresidente de los Estados Unidos actualmente?",
    "acceptedAnswersEs": [
      "JD Vance",
      "Vance"
    ],
    "is6520": true,
    "dynamicField": "vice_president"
  },
  {
    "number": 40,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "If the president can no longer serve, who becomes president?",
    "acceptedAnswers": [
      "The Vice President (of the United States)"
    ],
    "questionEs": "Si el presidente ya no puede ejercer sus funciones, ¿quién se convierte en presidente?",
    "acceptedAnswersEs": [
      "El vicepresidente (de los Estados Unidos)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 41,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Name one power of the president.",
    "acceptedAnswers": [
      "Signs bills into law",
      "Vetoes bills",
      "Enforces laws",
      "Commander in Chief (of the military)",
      "Chief diplomat",
      "Appoints federal judges"
    ],
    "questionEs": "Mencione un poder del presidente.",
    "acceptedAnswersEs": [
      "Firma proyectos de ley para convertirlos en ley",
      "Veta proyectos de ley",
      "Hace cumplir las leyes",
      "Comandante en Jefe (de las fuerzas armadas)",
      "Diplomático en jefe",
      "Nombra a jueces federales"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 42,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Who is Commander in Chief of the U.S. military?",
    "acceptedAnswers": [
      "The President (of the United States)"
    ],
    "questionEs": "¿Quién es el Comandante en Jefe de las fuerzas armadas de EE. UU.?",
    "acceptedAnswersEs": [
      "El presidente (de los Estados Unidos)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 43,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Who signs bills to become laws?",
    "acceptedAnswers": [
      "The President (of the United States)"
    ],
    "questionEs": "¿Quién firma los proyectos de ley para que se conviertan en leyes?",
    "acceptedAnswersEs": [
      "El presidente (de los Estados Unidos)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 44,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Who vetoes bills?",
    "acceptedAnswers": [
      "The President (of the United States)"
    ],
    "questionEs": "¿Quién veta los proyectos de ley?",
    "acceptedAnswersEs": [
      "El presidente (de los Estados Unidos)"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 45,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Who appoints federal judges?",
    "acceptedAnswers": [
      "The President (of the United States)"
    ],
    "questionEs": "¿Quién nombra a los jueces federales?",
    "acceptedAnswersEs": [
      "El Presidente (de los Estados Unidos)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 46,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "The executive branch has many parts. Name one.",
    "acceptedAnswers": [
      "President (of the United States)",
      "Cabinet",
      "Federal departments and agencies"
    ],
    "questionEs": "La rama ejecutiva tiene muchas partes. Mencione una.",
    "acceptedAnswersEs": [
      "El Presidente (de los Estados Unidos)",
      "El Gabinete",
      "Departamentos y agencias federales"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 47,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "What does the President’s Cabinet do?",
    "acceptedAnswers": [
      "Advises the President (of the United States)"
    ],
    "questionEs": "¿Qué hace el Gabinete del Presidente?",
    "acceptedAnswersEs": [
      "Aconseja al Presidente (de los Estados Unidos)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 48,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "What are two Cabinet-level positions?",
    "acceptedAnswers": [
      "Attorney General",
      "Secretary of Agriculture",
      "Secretary of Commerce",
      "Secretary of Education",
      "Secretary of Energy",
      "Secretary of Health and Human Services",
      "Secretary of Homeland Security",
      "Secretary of Housing and Urban Development",
      "Secretary of the Interior",
      "Secretary of Labor",
      "Secretary of State",
      "Secretary of Transportation",
      "Secretary of the Treasury",
      "Secretary of Veterans Affairs",
      "Secretary of War (Defense)",
      "Vice-President",
      "Administrator of the Environmental Protection Agency",
      "Administrator of the Small Business Administration",
      "Director of the Central Intelligence Agency",
      "Director of the Office of Management and Budget",
      "Director of National Intelligence",
      "United States Trade Representative"
    ],
    "questionEs": "¿Cuáles son dos cargos a nivel de Gabinete?",
    "acceptedAnswersEs": [
      "Fiscal General",
      "Secretario de Agricultura",
      "Secretario de Comercio",
      "Secretario de Educación",
      "Secretario de Energía",
      "Secretario de Salud y Servicios Humanos",
      "Secretario de Seguridad Nacional",
      "Secretario de Vivienda y Desarrollo Urbano",
      "Secretario del Interior",
      "Secretario del Trabajo",
      "Secretario de Estado",
      "Secretario de Transporte",
      "Secretario del Tesoro",
      "Secretario de Asuntos de los Veteranos",
      "Secretario de Guerra (Defensa)",
      "Vicepresidente",
      "Administrador de la Agencia de Protección Ambiental",
      "Administrador de la Administración de Pequeñas Empresas",
      "Director de la Agencia Central de Inteligencia",
      "Director de la Oficina de Administración y Presupuesto",
      "Director de Inteligencia Nacional",
      "Representante Comercial de los Estados Unidos"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 49,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Why is the Electoral College important?",
    "acceptedAnswers": [
      "It decides who is elected president.",
      "It provides a compromise between the popular election of the president and congressional selection."
    ],
    "questionEs": "¿Por qué es importante el Colegio Electoral?",
    "acceptedAnswersEs": [
      "Decide quién es elegido presidente.",
      "Proporciona un compromiso entre la elección popular del presidente y la selección por el Congreso."
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 50,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "What is one part of the judicial branch?",
    "acceptedAnswers": [
      "Supreme Court",
      "Federal Courts"
    ],
    "questionEs": "¿Cuál es una parte de la rama judicial?",
    "acceptedAnswersEs": [
      "La Corte Suprema",
      "Tribunales federales"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 51,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "What does the judicial branch do?",
    "acceptedAnswers": [
      "Reviews laws",
      "Explains laws",
      "Resolves disputes (disagreements) about the law",
      "Decides if a law goes against the (U.S.) Constitution"
    ],
    "questionEs": "¿Qué hace la rama judicial?",
    "acceptedAnswersEs": [
      "Revisa las leyes",
      "Explica las leyes",
      "Resuelve disputas (desacuerdos) sobre la ley",
      "Decide si una ley va en contra de la Constitución (de los EE. UU.)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 52,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "What is the highest court in the United States?",
    "acceptedAnswers": [
      "Supreme Court"
    ],
    "questionEs": "¿Cuál es el tribunal más alto de los Estados Unidos?",
    "acceptedAnswersEs": [
      "La Corte Suprema"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 53,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "How many seats are on the Supreme Court?",
    "acceptedAnswers": [
      "Nine (9)"
    ],
    "questionEs": "¿Cuántos magistrados hay en la Corte Suprema?",
    "acceptedAnswersEs": [
      "Nueve (9)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 54,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "How many Supreme Court justices are usually needed to decide a case?",
    "acceptedAnswers": [
      "Five (5)"
    ],
    "questionEs": "¿Cuántos magistrados de la Corte Suprema se necesitan generalmente para decidir un caso?",
    "acceptedAnswersEs": [
      "Cinco (5)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 55,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "How long do Supreme Court justices serve?",
    "acceptedAnswers": [
      "(For) life",
      "Lifetime appointment",
      "(Until) retirement"
    ],
    "questionEs": "¿Por cuánto tiempo desempeñan su cargo los magistrados de la Corte Suprema?",
    "acceptedAnswersEs": [
      "(De) por vida",
      "Nombramiento vitalicio",
      "(Hasta) la jubilación"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 56,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Supreme Court justices serve for life. Why?",
    "acceptedAnswers": [
      "To be independent (of politics)",
      "To limit outside (political) influence"
    ],
    "questionEs": "Los magistrados de la Corte Suprema sirven de por vida. ¿Por qué?",
    "acceptedAnswersEs": [
      "Para ser independientes (de la política)",
      "Para limitar la influencia (política) externa"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 57,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Who is the Chief Justice of the United States now?",
    "acceptedAnswers": [
      "John Roberts",
      "John G. Roberts, Jr.",
      "Roberts"
    ],
    "questionEs": "¿Quién es el Juez Presidente de los Estados Unidos actualmente?",
    "acceptedAnswersEs": [
      "John Roberts",
      "John G. Roberts, Jr.",
      "Roberts"
    ],
    "is6520": false,
    "dynamicField": "chief_justice"
  },
  {
    "number": 58,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Name one power that is only for the federal government.",
    "acceptedAnswers": [
      "Print paper money",
      "Mint coins",
      "Declare war",
      "Create an army",
      "Make treaties",
      "Set foreign policy"
    ],
    "questionEs": "Mencione un poder que le corresponda únicamente al gobierno federal.",
    "acceptedAnswersEs": [
      "Imprimir papel moneda",
      "Acuñar monedas",
      "Declarar la guerra",
      "Crear un ejército",
      "Hacer tratados",
      "Establecer la política exterior"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 59,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Name one power that is only for the states.",
    "acceptedAnswers": [
      "Provide schooling and education",
      "Provide protection (police)",
      "Provide safety (fire departments)",
      "Give a driver’s license",
      "Approve zoning and land use"
    ],
    "questionEs": "Mencione un poder que le corresponda únicamente a los estados.",
    "acceptedAnswersEs": [
      "Proporcionar escuelas y educación",
      "Proporcionar protección (policía)",
      "Proporcionar seguridad (departamentos de bomberos)",
      "Otorgar licencias de conducir",
      "Aprobar la zonificación y el uso de la tierra"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 60,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "What is the purpose of the 10th Amendment?",
    "acceptedAnswers": [
      "(It states that the) powers not given to the federal government belong to the states or to the people."
    ],
    "questionEs": "¿Cuál es el propósito de la Décima Enmienda?",
    "acceptedAnswersEs": [
      "(Establece que) los poderes que no se le otorgan al gobierno federal pertenecen a los estados o al pueblo."
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 61,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "Who is the governor of your state now?",
    "acceptedAnswers": [
      "Answers will vary. [District of Columbia residents should answer that D.C. does not have a governor.]"
    ],
    "questionEs": "¿Quién es el gobernador de su estado actualmente?",
    "acceptedAnswersEs": [
      "Las respuestas variarán. [Los residentes del Distrito de Columbia deben responder que D.C. no tiene gobernador]."
    ],
    "is6520": true,
    "dynamicField": "governor"
  },
  {
    "number": 62,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "B: System of Government",
    "question": "What is the capital of your state?",
    "acceptedAnswers": [
      "Answers will vary. [District of Columbia residents should answer that D.C. is not a state and does not have a capital. Residents of U.S. territories should name the capital of the territory.]"
    ],
    "questionEs": "¿Cuál es la capital de su estado?",
    "acceptedAnswersEs": [
      "Las respuestas variarán. [Los residentes del Distrito de Columbia deben responder que D.C. no es un estado y no tiene capital. Los residentes de los territorios de EE. UU. deben mencionar la capital del territorio]."
    ],
    "is6520": false,
    "dynamicField": "state_capital"
  },
  {
    "number": 63,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "C: Rights and Responsibilities",
    "question": "There are four amendments to the U.S. Constitution about who can vote. Describe one of them.",
    "acceptedAnswers": [
      "Citizens eighteen (18) and older (can vote).",
      "You don’t have to pay (a poll tax) to vote.",
      "Any citizen can vote. (Women and men can vote.)",
      "A male citizen of any race (can vote)."
    ],
    "questionEs": "Hay cuatro enmiendas a la Constitución de los EE. UU. sobre quiénes pueden votar. Describa una de ellas.",
    "acceptedAnswersEs": [
      "Los ciudadanos de dieciocho (18) años en adelante (pueden votar).",
      "No tiene que pagar (un impuesto electoral) para votar.",
      "Cualquier ciudadano puede votar. (Las mujeres y los hombres pueden votar).",
      "Un ciudadano varón de cualquier raza (puede votar)."
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 64,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "C: Rights and Responsibilities",
    "question": "Who can vote in federal elections, run for federal office, and serve on a jury in the United States?",
    "acceptedAnswers": [
      "Citizens",
      "Citizens of the United States",
      "U.S. citizens"
    ],
    "questionEs": "¿Quiénes pueden votar en las elecciones federales, postularse para un cargo federal y ser miembros de un jurado en los Estados Unidos?",
    "acceptedAnswersEs": [
      "Ciudadanos",
      "Ciudadanos de los Estados Unidos",
      "Ciudadanos estadounidenses"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 65,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "C: Rights and Responsibilities",
    "question": "What are three rights of everyone living in the United States?",
    "acceptedAnswers": [
      "Freedom of expression",
      "Freedom of speech",
      "Freedom of assembly",
      "Freedom to petition the government",
      "Freedom of religion",
      "The right to bear arms"
    ],
    "questionEs": "¿Cuáles son tres derechos de todas las personas que viven en los Estados Unidos?",
    "acceptedAnswersEs": [
      "Libertad de expresión",
      "Libertad de palabra",
      "Libertad de reunión",
      "Libertad de presentar peticiones al gobierno",
      "Libertad de religión",
      "El derecho a portar armas"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 66,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "C: Rights and Responsibilities",
    "question": "What do we show loyalty to when we say the Pledge of Allegiance?",
    "acceptedAnswers": [
      "The United States",
      "The flag"
    ],
    "questionEs": "¿A qué demostramos lealtad cuando decimos el Juramento de Lealtad (Pledge of Allegiance)?",
    "acceptedAnswersEs": [
      "A los Estados Unidos",
      "A la bandera"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 67,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "C: Rights and Responsibilities",
    "question": "Name two promises that new citizens make in the Oath of Allegiance.",
    "acceptedAnswers": [
      "Give up loyalty to other countries",
      "Defend the (U.S.) Constitution",
      "Obey the laws of the United States",
      "Serve in the military (if needed)",
      "Serve (help, do important work for) the nation (if needed)",
      "Be loyal to the United States"
    ],
    "questionEs": "Mencione dos promesas que los nuevos ciudadanos hacen en el Juramento de Lealtad.",
    "acceptedAnswersEs": [
      "Renunciar a la lealtad a otros países",
      "Defender la Constitución (de los EE. UU.)",
      "Obedecer las leyes de los Estados Unidos",
      "Servir en las fuerzas armadas (si es necesario)",
      "Servir (ayudar, hacer trabajo importante para) a la nación (si es necesario)",
      "Ser leal a los Estados Unidos"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 68,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "C: Rights and Responsibilities",
    "question": "How can people become United States citizens?",
    "acceptedAnswers": [
      "Be born in the United States, under the conditions set by the 14th Amendment",
      "Naturalize",
      "Derive citizenship (under conditions set by Congress)"
    ],
    "questionEs": "¿Cómo se puede convertir una persona en ciudadano de los Estados Unidos?",
    "acceptedAnswersEs": [
      "Nacer en los Estados Unidos, bajo las condiciones establecidas por la 14ª Enmienda",
      "Naturalizarse",
      "Obtener la ciudadanía por derivación (bajo las condiciones establecidas por el Congreso)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 69,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "C: Rights and Responsibilities",
    "question": "What are two examples of civic participation in the United States?",
    "acceptedAnswers": [
      "Vote",
      "Run for office",
      "Join a political party",
      "Help with a campaign",
      "Join a civic group",
      "Join a community group",
      "Give an elected official your opinion (on an issue)",
      "Contact elected officials",
      "Support or oppose an issue or policy",
      "Write to a newspaper"
    ],
    "questionEs": "¿Cuáles son dos ejemplos de participación cívica en los Estados Unidos?",
    "acceptedAnswersEs": [
      "Votar",
      "Postularse para un cargo público",
      "Unirse a un partido político",
      "Ayudar en una campaña política",
      "Unirse a un grupo cívico",
      "Unirse a un grupo comunitario",
      "Darle su opinión a un funcionario electo (sobre un asunto)",
      "Comunicarse con funcionarios electos",
      "Apoyar o rechazar un asunto o política",
      "Escribir a un periódico"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 70,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "C: Rights and Responsibilities",
    "question": "What is one way Americans can serve their country?",
    "acceptedAnswers": [
      "Vote",
      "Pay taxes",
      "Obey the law",
      "Serve in the military",
      "Run for office",
      "Work for local, state, or federal government"
    ],
    "questionEs": "¿Cuál es una manera en que los estadounidenses pueden servir a su país?",
    "acceptedAnswersEs": [
      "Votar",
      "Pagar impuestos",
      "Obedecer la ley",
      "Servir en las fuerzas armadas",
      "Postularse para un cargo público",
      "Trabajar para el gobierno local, estatal o federal"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 71,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "C: Rights and Responsibilities",
    "question": "Why is it important to pay federal taxes?",
    "acceptedAnswers": [
      "Required by law",
      "All people pay to fund the federal government",
      "Required by the (U.S.) Constitution (16th Amendment)",
      "Civic duty"
    ],
    "questionEs": "¿Por qué es importante pagar los impuestos federales?",
    "acceptedAnswersEs": [
      "Lo exige la ley",
      "Todas las personas pagan para financiar al gobierno federal",
      "Lo exige la Constitución (de los EE. UU.) (16ª Enmienda)",
      "Es un deber cívico"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 72,
    "category": "AMERICAN GOVERNMENT",
    "subcategory": "C: Rights and Responsibilities",
    "question": "It is important for all men age 18 through 25 to register for the Selective Service. Name one reason why.",
    "acceptedAnswers": [
      "Required by law",
      "Civic duty",
      "Makes the draft fair, if needed"
    ],
    "questionEs": "Es importante que todos los hombres de 18 a 25 años se registren en el Servicio Selectivo. Mencione una razón por qué.",
    "acceptedAnswersEs": [
      "Lo exige la ley",
      "Es un deber cívico",
      "Hace que el reclutamiento militar sea justo, si es necesario"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 73,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "The colonists came to America for many reasons. Name one.",
    "acceptedAnswers": [
      "Freedom",
      "Political liberty",
      "Religious freedom",
      "Economic opportunity",
      "Escape persecution"
    ],
    "questionEs": "Los colonos llegaron a América por muchas razones. Mencione una.",
    "acceptedAnswersEs": [
      "Libertad",
      "Libertad política",
      "Libertad religiosa",
      "Oportunidad económica",
      "Escapar de la persecución"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 74,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "Who lived in America before the Europeans arrived?",
    "acceptedAnswers": [
      "American Indians",
      "Native Americans"
    ],
    "questionEs": "¿Quiénes vivían en América antes de la llegada de los europeos?",
    "acceptedAnswersEs": [
      "Indios americanos",
      "Nativos americanos"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 75,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "What group of people was taken and sold as slaves?",
    "acceptedAnswers": [
      "Africans",
      "People from Africa"
    ],
    "questionEs": "¿Qué grupo de personas fue traído y vendido como esclavos?",
    "acceptedAnswersEs": [
      "Africanos",
      "Personas de África"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 76,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "What war did the Americans fight to win independence from Britain?",
    "acceptedAnswers": [
      "American Revolution",
      "The (American) Revolutionary War",
      "War for (American) Independence"
    ],
    "questionEs": "¿Qué guerra pelearon los estadounidenses para ganar su independencia de Gran Bretaña?",
    "acceptedAnswersEs": [
      "La Revolución Americana",
      "La Guerra de Independencia (de los Estados Unidos)",
      "La guerra por la independencia (americana)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 77,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "Name one reason why the Americans declared independence from Britain.",
    "acceptedAnswers": [
      "High taxes",
      "Taxation without representation",
      "British soldiers stayed in Americans’ houses (boarding, quartering)",
      "They did not have self-government",
      "Boston Massacre",
      "Boston Tea Party (Tea Act)",
      "Stamp Act",
      "Sugar Act",
      "Townshend Acts",
      "Intolerable (Coercive) Acts"
    ],
    "questionEs": "Mencione una razón por la cual los estadounidenses declararon la independencia de Gran Bretaña.",
    "acceptedAnswersEs": [
      "Impuestos altos",
      "Tributación sin representación",
      "Los soldados británicos se alojaban en las casas de los estadounidenses (alojamiento y cuartel)",
      "No tenían autogobierno",
      "La Masacre de Boston",
      "El Motín del Té de Boston (Ley del Té)",
      "La Ley del Timbre (Stamp Act)",
      "La Ley del Azúcar (Sugar Act)",
      "Las Leyes de Townshend",
      "Las Leyes Intolerables (Coercitivas)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 78,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "Who wrote the Declaration of Independence?",
    "acceptedAnswers": [
      "(Thomas) Jefferson"
    ],
    "questionEs": "¿Quién escribió la Declaración de Independencia?",
    "acceptedAnswersEs": [
      "(Thomas) Jefferson"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 79,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "When was the Declaration of Independence adopted?",
    "acceptedAnswers": [
      "July 4, 1776"
    ],
    "questionEs": "¿Cuándo fue adoptada la Declaración de Independencia?",
    "acceptedAnswersEs": [
      "El 4 de julio de 1776"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 80,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "The American Revolution had many important events. Name one.",
    "acceptedAnswers": [
      "(Battle of) Bunker Hill",
      "Declaration of Independence",
      "Washington Crossing the Delaware (Battle of Trenton)",
      "(Battle of) Saratoga",
      "Valley Forge (Encampment)",
      "(Battle of) Yorktown (British surrender at Yorktown)"
    ],
    "questionEs": "La Revolución Americana tuvo muchos eventos importantes. Mencione uno.",
    "acceptedAnswersEs": [
      "(La Batalla de) Bunker Hill",
      "La Declaración de Independencia",
      "Washington cruzando el Delaware (La Batalla de Trenton)",
      "(La Batalla de) Saratoga",
      "El campamento de Valley Forge",
      "(La Batalla de) Yorktown (La rendición británica en Yorktown)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 81,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "There were 13 original states. Name five.",
    "acceptedAnswers": [
      "New Hampshire",
      "Massachusetts",
      "Rhode Island",
      "Connecticut",
      "New York",
      "New Jersey",
      "Pennsylvania",
      "Delaware",
      "Maryland",
      "Virginia",
      "North Carolina",
      "South Carolina",
      "Georgia"
    ],
    "questionEs": "Había 13 estados originales. Mencione cinco.",
    "acceptedAnswersEs": [
      "Nuevo Hampshire",
      "Massachusetts",
      "Rhode Island",
      "Connecticut",
      "Nueva York",
      "Nueva Jersey",
      "Pensilvania",
      "Delaware",
      "Maryland",
      "Virginia",
      "Carolina del Norte",
      "Carolina del Sur",
      "Georgia"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 82,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "What founding document was written in 1787?",
    "acceptedAnswers": [
      "(U.S.) Constitution"
    ],
    "questionEs": "¿Qué documento fundador fue escrito en 1787?",
    "acceptedAnswersEs": [
      "La Constitución (de los EE. UU.)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 83,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "The Federalist Papers supported the passage of the U.S. Constitution. Name one of the writers.",
    "acceptedAnswers": [
      "(James) Madison",
      "(Alexander) Hamilton",
      "(John) Jay",
      "Publius"
    ],
    "questionEs": "Los Documentos Federalistas (The Federalist Papers) apoyaron la aprobación de la Constitución de los EE. UU. Mencione a uno de los escritores.",
    "acceptedAnswersEs": [
      "(James) Madison",
      "(Alexander) Hamilton",
      "(John) Jay",
      "Publius"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 84,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "Why were the Federalist Papers important?",
    "acceptedAnswers": [
      "They helped people understand the (U.S.) Constitution.",
      "They supported passing the (U.S.) Constitution."
    ],
    "questionEs": "¿Por qué fueron importantes los Documentos Federalistas (The Federalist Papers)?",
    "acceptedAnswersEs": [
      "Ayudaron a la gente a entender la Constitución (de los EE. UU.).",
      "Apoyaron la aprobación de la Constitución (de los EE. UU.)."
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 85,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "Benjamin Franklin is famous for many things. Name one.",
    "acceptedAnswers": [
      "Founded the first free public libraries",
      "First Postmaster General of the United States",
      "Helped write the Declaration of Independence",
      "Inventor",
      "U.S. diplomat"
    ],
    "questionEs": "Benjamin Franklin es famoso por muchas cosas. Mencione una.",
    "acceptedAnswersEs": [
      "Fundó las primeras bibliotecas públicas gratuitas",
      "Primer director general de correos de los Estados Unidos",
      "Ayudó a escribir la Declaración de Independencia",
      "Inventor",
      "Diplomático de los EE. UU."
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 86,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "George Washington is famous for many things. Name one.",
    "acceptedAnswers": [
      "“Father of Our Country”",
      "First president of the United States",
      "General of the Continental Army",
      "President of the Constitutional Convention"
    ],
    "questionEs": "George Washington es famoso por muchas cosas. Mencione una.",
    "acceptedAnswersEs": [
      "“Padre de Nuestra Patria”",
      "Primer presidente de los Estados Unidos",
      "General del Ejército Continental",
      "Presidente de la Convención Constitucional"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 87,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "Thomas Jefferson is famous for many things. Name one.",
    "acceptedAnswers": [
      "Writer of the Declaration of Independence",
      "Third president of the United States",
      "Doubled the size of the United States (Louisiana Purchase)",
      "First Secretary of State",
      "Founded the University of Virginia",
      "Writer of the Virginia Statute on Religious Freedom"
    ],
    "questionEs": "Thomas Jefferson es famoso por muchas cosas. Mencione una.",
    "acceptedAnswersEs": [
      "Autor de la Declaración de Independencia",
      "Tercer presidente de los Estados Unidos",
      "Duplicó el tamaño de los Estados Unidos (Compra de Luisiana)",
      "Primer secretario de Estado",
      "Fundó la Universidad de Virginia",
      "Autor del Estatuto de Virginia para la Libertad Religiosa"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 88,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "James Madison is famous for many things. Name one.",
    "acceptedAnswers": [
      "“Father of the Constitution”",
      "Fourth president of the United States",
      "President during the War of 1812",
      "One of the writers of the Federalist Papers"
    ],
    "questionEs": "James Madison es famoso por muchas cosas. Mencione una.",
    "acceptedAnswersEs": [
      "“Padre de la Constitución”",
      "Cuarto presidente de los Estados Unidos",
      "Presidente durante la Guerra de 1812",
      "Uno de los escritores de los Documentos Federalistas (The Federalist Papers)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 89,
    "category": "AMERICAN HISTORY",
    "subcategory": "A: Colonial Period and Independence",
    "question": "Alexander Hamilton is famous for many things. Name one.",
    "acceptedAnswers": [
      "First Secretary of the Treasury",
      "One of the writers of the Federalist Papers",
      "Helped establish the First Bank of the United States",
      "Aide to General George Washington",
      "Member of the Continental Congress"
    ],
    "questionEs": "Alexander Hamilton es famoso por muchas cosas. Mencione una.",
    "acceptedAnswersEs": [
      "Primer secretario del Tesoro",
      "Uno de los escritores de los Documentos Federalistas",
      "Ayudó a establecer el primer Banco de los Estados Unidos",
      "Ayudante del general George Washington",
      "Miembro del Congreso Continental"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 90,
    "category": "AMERICAN HISTORY",
    "subcategory": "B: 1800s",
    "question": "What territory did the United States buy from France in 1803?",
    "acceptedAnswers": [
      "Louisiana Territory",
      "Louisiana"
    ],
    "questionEs": "¿Qué territorio le compró los Estados Unidos a Francia en 1803?",
    "acceptedAnswersEs": [
      "El territorio de Luisiana",
      "Luisiana"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 91,
    "category": "AMERICAN HISTORY",
    "subcategory": "B: 1800s",
    "question": "Name one war fought by the United States in the 1800s.",
    "acceptedAnswers": [
      "War of 1812",
      "Mexican-American War",
      "Civil War",
      "Spanish-American War"
    ],
    "questionEs": "Mencione una guerra en la que peleó los Estados Unidos durante el siglo XIX (los años 1800).",
    "acceptedAnswersEs": [
      "La guerra de 1812",
      "La guerra entre México y Estados Unidos",
      "La Guerra Civil",
      "La guerra hispanoamericana"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 92,
    "category": "AMERICAN HISTORY",
    "subcategory": "B: 1800s",
    "question": "Name the U.S. war between the North and the South.",
    "acceptedAnswers": [
      "The Civil War"
    ],
    "questionEs": "Mencione la guerra de los Estados Unidos entre el Norte y el Sur.",
    "acceptedAnswersEs": [
      "La Guerra Civil"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 93,
    "category": "AMERICAN HISTORY",
    "subcategory": "B: 1800s",
    "question": "The Civil War had many important events. Name one.",
    "acceptedAnswers": [
      "(Battle of) Fort Sumter",
      "Emancipation Proclamation",
      "(Battle of) Vicksburg",
      "(Battle of) Gettysburg",
      "Sherman’s March",
      "(Surrender at) Appomattox",
      "(Battle of) Antietam/Sharpsburg",
      "Lincoln was assassinated."
    ],
    "questionEs": "La Guerra Civil tuvo muchos eventos importantes. Mencione uno.",
    "acceptedAnswersEs": [
      "(Batalla de) Fort Sumter",
      "Proclamación de Emancipación",
      "(Batalla de) Vicksburg",
      "(Batalla de) Gettysburg",
      "Marcha de Sherman",
      "(Rendición en) Appomattox",
      "(Batalla de) Antietam/Sharpsburg",
      "Lincoln fue asesinado."
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 94,
    "category": "AMERICAN HISTORY",
    "subcategory": "B: 1800s",
    "question": "Abraham Lincoln is famous for many things. Name one.",
    "acceptedAnswers": [
      "Freed the slaves (Emancipation Proclamation)",
      "Saved (or preserved) the Union",
      "Led the United States during the Civil War",
      "16th president of the United States",
      "Delivered the Gettysburg Address"
    ],
    "questionEs": "Abraham Lincoln es famoso por muchas cosas. Mencione una.",
    "acceptedAnswersEs": [
      "Liberó a los esclavos (Proclamación de Emancipación)",
      "Salvó (o preservó) la Unión",
      "Dirigió los Estados Unidos durante la Guerra Civil",
      "Decimosexto presidente de los Estados Unidos",
      "Pronunció el Discurso de Gettysburg"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 95,
    "category": "AMERICAN HISTORY",
    "subcategory": "B: 1800s",
    "question": "What did the Emancipation Proclamation do?",
    "acceptedAnswers": [
      "Freed the slaves",
      "Freed slaves in the Confederacy",
      "Freed slaves in the Confederate states",
      "Freed slaves in most Southern states"
    ],
    "questionEs": "¿Qué hizo la Proclamación de Emancipación?",
    "acceptedAnswersEs": [
      "Liberó a los esclavos",
      "Liberó a los esclavos en la Confederación",
      "Liberó a los esclavos en los estados confederados",
      "Liberó a los esclavos en la mayoría de los estados del Sur"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 96,
    "category": "AMERICAN HISTORY",
    "subcategory": "B: 1800s",
    "question": "What U.S. war ended slavery?",
    "acceptedAnswers": [
      "The Civil War"
    ],
    "questionEs": "¿Qué guerra de los Estados Unidos puso fin a la esclavitud?",
    "acceptedAnswersEs": [
      "La Guerra Civil"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 97,
    "category": "AMERICAN HISTORY",
    "subcategory": "B: 1800s",
    "question": "What amendment says all persons born or naturalized in the United States, and subject to the jurisdiction thereof, are U.S. citizens?",
    "acceptedAnswers": [
      "14th Amendment"
    ],
    "questionEs": "¿Qué enmienda establece que todas las personas nacidas o naturalizadas en los Estados Unidos, y sujetas a su jurisdicción, son ciudadanos estadounidenses?",
    "acceptedAnswersEs": [
      "La 14.ª enmienda"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 98,
    "category": "AMERICAN HISTORY",
    "subcategory": "B: 1800s",
    "question": "When did all men get the right to vote?",
    "acceptedAnswers": [
      "After the Civil War",
      "During Reconstruction",
      "(With the) 15th Amendment",
      "1870"
    ],
    "questionEs": "¿Cuándo obtuvieron todos los hombres el derecho al voto?",
    "acceptedAnswersEs": [
      "Después de la Guerra Civil",
      "Durante la Reconstrucción",
      "(Con la) 15.ª enmienda",
      "1870"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 99,
    "category": "AMERICAN HISTORY",
    "subcategory": "B: 1800s",
    "question": "Name one leader of the women’s rights movement in the 1800s.",
    "acceptedAnswers": [
      "Susan B. Anthony",
      "Elizabeth Cady Stanton",
      "Sojourner Truth",
      "Harriet Tubman",
      "Lucretia Mott",
      "Lucy Stone"
    ],
    "questionEs": "Mencione un líder del movimiento por los derechos de las mujeres en el siglo XIX (los años 1800).",
    "acceptedAnswersEs": [
      "Susan B. Anthony",
      "Elizabeth Cady Stanton",
      "Sojourner Truth",
      "Harriet Tubman",
      "Lucretia Mott",
      "Lucy Stone"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 100,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Name one war fought by the United States in the 1900s.",
    "acceptedAnswers": [
      "World War I",
      "World War II",
      "Korean War",
      "Vietnam War",
      "(Persian) Gulf War"
    ],
    "questionEs": "Mencione una guerra en la que peleó los Estados Unidos durante el siglo XX (los años 1900).",
    "acceptedAnswersEs": [
      "La Primera Guerra Mundial",
      "La Segunda Guerra Mundial",
      "La Guerra de Corea",
      "La Guerra de Vietnam",
      "La Guerra del Golfo (Pérsico)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 101,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Why did the United States enter World War I?",
    "acceptedAnswers": [
      "Because Germany attacked U.S. (civilian) ships",
      "To support the Allied Powers (England, France, Italy, and Russia)",
      "To oppose the Central Powers (Germany, Austria-Hungary, the Ottoman Empire, and Bulgaria)"
    ],
    "questionEs": "¿Por qué entró los Estados Unidos en la Primera Guerra Mundial?",
    "acceptedAnswersEs": [
      "Porque Alemania atacó barcos (civiles) de los Estados Unidos",
      "Para apoyar a las Potencias Aliadas (Inglaterra, Francia, Italia y Rusia)",
      "Para oponerse a las Potencias Centrales (Alemania, Austria-Hungría, el Imperio otomano y Bulgaria)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 102,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "When did all women get the right to vote?",
    "acceptedAnswers": [
      "1920",
      "After World War I",
      "(With the) 19th Amendment"
    ],
    "questionEs": "¿Cuándo obtuvieron todas las mujeres el derecho al voto?",
    "acceptedAnswersEs": [
      "1920",
      "Después de la Primera Guerra Mundial",
      "(Con la) 19.ª enmienda"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 103,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "What was the Great Depression?",
    "acceptedAnswers": [
      "Longest economic recession in modern history"
    ],
    "questionEs": "¿Qué fue la Gran Depresión?",
    "acceptedAnswersEs": [
      "La recesión económica más larga de la historia moderna"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 104,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "When did the Great Depression start?",
    "acceptedAnswers": [
      "The Great Crash (1929)",
      "Stock market crash of 1929"
    ],
    "questionEs": "¿Cuándo comenzó la Gran Depresión?",
    "acceptedAnswersEs": [
      "El Gran Crac (1929)",
      "El desplome del mercado de valores de 1929"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 105,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Who was president during the Great Depression and World War II?",
    "acceptedAnswers": [
      "(Franklin) Roosevelt"
    ],
    "questionEs": "¿Quién era el presidente durante la Gran Depresión y la Segunda Guerra Mundial?",
    "acceptedAnswersEs": [
      "(Franklin) Roosevelt"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 106,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Why did the United States enter World War II?",
    "acceptedAnswers": [
      "(Bombing of) Pearl Harbor",
      "Japanese attacked Pearl Harbor",
      "To support the Allied Powers (England, France, and Russia)",
      "To oppose the Axis Powers (Germany, Italy, and Japan)"
    ],
    "questionEs": "¿Por qué entró los Estados Unidos en la Segunda Guerra Mundial?",
    "acceptedAnswersEs": [
      "(El bombardeo de) Pearl Harbor",
      "Japón atacó Pearl Harbor",
      "Para apoyar a las Potencias Aliadas (Inglaterra, Francia y Rusia)",
      "Para oponerse a las Potencias del Eje (Alemania, Italia y Japón)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 107,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Dwight Eisenhower is famous for many things. Name one.",
    "acceptedAnswers": [
      "General during World War II",
      "President at the end of (during) the Korean War",
      "34th president of the United States",
      "Signed the Federal-Aid Highway Act of 1956 (Created the Interstate System)"
    ],
    "questionEs": "Dwight Eisenhower es famoso por muchas cosas. Mencione una.",
    "acceptedAnswersEs": [
      "General durante la Segunda Guerra Mundial",
      "Presidente al final de (durante) la Guerra de Corea",
      "Trigésimo cuarto presidente de los Estados Unidos",
      "Firmó la Ley de Ayuda Federal para Carreteras de 1956 (Creó el Sistema Interestatal)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 108,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Who was the United States’ main rival during the Cold War?",
    "acceptedAnswers": [
      "Soviet Union",
      "USSR",
      "Russia"
    ],
    "questionEs": "¿Quién era el principal rival de los Estados Unidos durante la Guerra Fría?",
    "acceptedAnswersEs": [
      "La Unión Soviética",
      "URSS",
      "Rusia"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 109,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "During the Cold War, what was one main concern of the United States?",
    "acceptedAnswers": [
      "Communism",
      "Nuclear war"
    ],
    "questionEs": "Durante la Guerra Fría, ¿cuál era una de las principales preocupaciones de los Estados Unidos?",
    "acceptedAnswersEs": [
      "El comunismo",
      "La guerra nuclear"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 110,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Why did the United States enter the Korean War?",
    "acceptedAnswers": [
      "To stop the spread of communism"
    ],
    "questionEs": "¿Por qué entró los Estados Unidos en la Guerra de Corea?",
    "acceptedAnswersEs": [
      "Para detener la propagación del comunismo"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 111,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Why did the United States enter the Vietnam War?",
    "acceptedAnswers": [
      "To stop the spread of communism"
    ],
    "questionEs": "¿Por qué entró Estados Unidos en la guerra de Vietnam?",
    "acceptedAnswersEs": [
      "Para detener la propagación del comunismo"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 112,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "What did the civil rights movement do?",
    "acceptedAnswers": [
      "Fought to end racial discrimination"
    ],
    "questionEs": "¿Qué hizo el movimiento de los derechos civiles?",
    "acceptedAnswersEs": [
      "Luchó para poner fin a la discriminación racial"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 113,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Martin Luther King, Jr. is famous for many things. Name one.",
    "acceptedAnswers": [
      "Fought for civil rights",
      "Worked for equality for all Americans",
      "Worked to ensure that people would “not be judged by the color of their skin, but by the content of their character”"
    ],
    "questionEs": "Martin Luther King, Jr. es famoso por muchas cosas. Mencione una.",
    "acceptedAnswersEs": [
      "Luchó por los derechos civiles",
      "Trabajó por la igualdad para todos los estadounidenses",
      "Trabajó para asegurar que las personas \"no fueran juzgadas por el color de su piel, sino por el contenido de su carácter\""
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 114,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Why did the United States enter the Persian Gulf War?",
    "acceptedAnswers": [
      "To force the Iraqi military from Kuwait"
    ],
    "questionEs": "¿Por qué entró Estados Unidos en la guerra del Golfo Pérsico?",
    "acceptedAnswersEs": [
      "Para obligar al ejército iraquí a salir de Kuwait"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 115,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "What major event happened on September 11, 2001 in the United States?",
    "acceptedAnswers": [
      "Terrorists attacked the United States",
      "Terrorists took over two planes and crashed them into the World Trade Center in New York City",
      "Terrorists took over a plane and crashed into the Pentagon in Arlington, Virginia",
      "Terrorists took over a plane originally aimed at Washington, D.C., and crashed in a field in Pennsylvania"
    ],
    "questionEs": "¿Qué gran evento ocurrió el 11 de septiembre de 2001 en Estados Unidos?",
    "acceptedAnswersEs": [
      "Los terroristas atacaron Estados Unidos",
      "Los terroristas se apoderaron de dos aviones y los estrellaron contra el Centro Mundial de Comercio (World Trade Center) en la ciudad de Nueva York",
      "Los terroristas se apoderaron de un avión y lo estrellaron contra el Pentágono en Arlington, Virginia",
      "Los terroristas se apoderaron de un avión originalmente dirigido a Washington, D.C., y se estrelló en un campo en Pensilvania"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 116,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Name one U.S. military conflict after the September 11, 2001 attacks.",
    "acceptedAnswers": [
      "(Global) War on Terror",
      "War in Afghanistan",
      "War in Iraq"
    ],
    "questionEs": "Mencione un conflicto militar de EE. UU. después de los ataques del 11 de septiembre de 2001.",
    "acceptedAnswersEs": [
      "Guerra contra el Terrorismo (global)",
      "Guerra en Afganistán",
      "Guerra en Irak"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 117,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Name one American Indian tribe in the United States.",
    "acceptedAnswers": [
      "Apache",
      "Blackfeet",
      "Cayuga",
      "Cherokee",
      "Cheyenne",
      "Chippewa",
      "Choctaw",
      "Creek",
      "Crow",
      "Hopi",
      "Huron",
      "Inupiat",
      "Lakota",
      "Mohawk",
      "Mohegan",
      "Navajo",
      "Oneida",
      "Onondaga",
      "Pueblo",
      "Seminole",
      "Seneca",
      "Shawnee",
      "Sioux",
      "Teton",
      "Tuscarora"
    ],
    "questionEs": "Mencione una tribu de indios americanos en Estados Unidos.",
    "acceptedAnswersEs": [
      "Apache",
      "Blackfeet",
      "Cayuga",
      "Cherokee",
      "Cheyenne",
      "Chippewa",
      "Choctaw",
      "Creek",
      "Crow",
      "Hopi",
      "Huron",
      "Inupiat",
      "Lakota",
      "Mohawk",
      "Mohegan",
      "Navajo",
      "Oneida",
      "Onondaga",
      "Pueblo",
      "Seminole",
      "Seneca",
      "Shawnee",
      "Sioux",
      "Teton",
      "Tuscarora"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 118,
    "category": "AMERICAN HISTORY",
    "subcategory": "C: Recent American History and Other Important Historical Information",
    "question": "Name one example of an American innovation.",
    "acceptedAnswers": [
      "Light bulb",
      "Automobile (cars, internal combustion engine)",
      "Skyscrapers",
      "Airplane",
      "Assembly line",
      "Landing on the moon",
      "Integrated circuit (IC)"
    ],
    "questionEs": "Mencione un ejemplo de una innovación estadounidense.",
    "acceptedAnswersEs": [
      "Bombilla",
      "Automóvil (carros, motor de combustión interna)",
      "Rascacielos",
      "Avión",
      "Línea de ensamblaje",
      "Aterrizaje en la luna",
      "Circuito integrado (IC)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 119,
    "category": "SYMBOLS AND HOLIDAYS",
    "subcategory": "A: Symbols",
    "question": "What is the capital of the United States?",
    "acceptedAnswers": [
      "Washington, D.C."
    ],
    "questionEs": "¿Cuál es la capital de Estados Unidos?",
    "acceptedAnswersEs": [
      "Washington, D.C."
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 120,
    "category": "SYMBOLS AND HOLIDAYS",
    "subcategory": "A: Symbols",
    "question": "Where is the Statue of Liberty?",
    "acceptedAnswers": [
      "New York (Harbor)",
      "Liberty Island"
    ],
    "questionEs": "¿Dónde está la Estatua de la Libertad?",
    "acceptedAnswersEs": [
      "Nueva York (Puerto)",
      "Isla de la Libertad (Liberty Island)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 121,
    "category": "SYMBOLS AND HOLIDAYS",
    "subcategory": "A: Symbols",
    "question": "Why does the flag have 13 stripes?",
    "acceptedAnswers": [
      "(Because there were) 13 original colonies",
      "(Because the stripes) represent the original colonies"
    ],
    "questionEs": "¿Por qué tiene la bandera 13 franjas?",
    "acceptedAnswersEs": [
      "(Porque había) 13 colonias originales",
      "(Porque las franjas) representan las colonias originales"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 122,
    "category": "SYMBOLS AND HOLIDAYS",
    "subcategory": "A: Symbols",
    "question": "Why does the flag have 50 stars?",
    "acceptedAnswers": [
      "(Because there is) one star for each state",
      "(Because) each star represents a state",
      "(Because there are) 50 states"
    ],
    "questionEs": "¿Por qué tiene la bandera 50 estrellas?",
    "acceptedAnswersEs": [
      "(Porque hay) una estrella por cada estado",
      "(Porque) cada estrella representa un estado",
      "(Porque hay) 50 estados"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 123,
    "category": "SYMBOLS AND HOLIDAYS",
    "subcategory": "A: Symbols",
    "question": "What is the name of the national anthem?",
    "acceptedAnswers": [
      "The Star-Spangled Banner"
    ],
    "questionEs": "¿Cómo se llama el himno nacional?",
    "acceptedAnswersEs": [
      "The Star-Spangled Banner (La bandera ensangrentada de estrellas / El pendón estrellado)"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 124,
    "category": "SYMBOLS AND HOLIDAYS",
    "subcategory": "A: Symbols",
    "question": "The Nation’s first motto was “E Pluribus Unum.” What does that mean?",
    "acceptedAnswers": [
      "Out of many, one",
      "We all become one"
    ],
    "questionEs": "El primer lema de la nación fue \"E Pluribus Unum\". ¿Qué significa eso?",
    "acceptedAnswersEs": [
      "De muchos, uno",
      "Todos nos volvemos uno"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 125,
    "category": "SYMBOLS AND HOLIDAYS",
    "subcategory": "B: Holidays",
    "question": "What is Independence Day?",
    "acceptedAnswers": [
      "A holiday to celebrate U.S. independence (from Britain)",
      "The country’s birthday"
    ],
    "questionEs": "¿Qué es el Día de la Independencia?",
    "acceptedAnswersEs": [
      "Un día festivo para celebrar la independencia de EE. UU. (de Gran Bretaña)",
      "El cumpleaños del país"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 126,
    "category": "SYMBOLS AND HOLIDAYS",
    "subcategory": "B: Holidays",
    "question": "Name three national U.S. holidays.",
    "acceptedAnswers": [
      "New Year’s Day",
      "Martin Luther King, Jr. Day",
      "Presidents Day (Washington’s Birthday)",
      "Memorial Day",
      "Juneteenth",
      "Independence Day",
      "Labor Day",
      "Columbus Day",
      "Veterans Day",
      "Thanksgiving Day",
      "Christmas Day"
    ],
    "questionEs": "Mencione tres días festivos nacionales de EE. UU.",
    "acceptedAnswersEs": [
      "Año Nuevo",
      "Día de Martin Luther King, Jr.",
      "Día de los Presidentes (Cumpleaños de Washington)",
      "Día de los Caídos (Memorial Day)",
      "Juneteenth (Día de la Emancipación)",
      "Día de la Independencia",
      "Día del Trabajo",
      "Día de la Raza (Columbus Day)",
      "Día de los Veteranos",
      "Día de Acción de Gracias",
      "Navidad"
    ],
    "is6520": true,
    "dynamicField": null
  },
  {
    "number": 127,
    "category": "SYMBOLS AND HOLIDAYS",
    "subcategory": "B: Holidays",
    "question": "What is Memorial Day?",
    "acceptedAnswers": [
      "A holiday to honor soldiers who died in military service"
    ],
    "questionEs": "¿Qué es el Día de los Caídos (Memorial Day)?",
    "acceptedAnswersEs": [
      "Un día festivo para honrar a los soldados que murieron en servicio militar"
    ],
    "is6520": false,
    "dynamicField": null
  },
  {
    "number": 128,
    "category": "SYMBOLS AND HOLIDAYS",
    "subcategory": "B: Holidays",
    "question": "What is Veterans Day?",
    "acceptedAnswers": [
      "A holiday to honor people in the (U.S.) military",
      "A holiday to honor people who have served (in the U.S. military)"
    ],
    "questionEs": "¿Qué es el Día de los Veteranos?",
    "acceptedAnswersEs": [
      "Un día festivo para honrar a las personas en las fuerzas armadas (de EE. UU.)",
      "Un día festivo para honrar a las personas que han servido (en las fuerzas armadas de EE. UU.)"
    ],
    "is6520": false,
    "dynamicField": null
  }
];
