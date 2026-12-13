export interface OfficerTip {
  en: string;
  es: string;
}

/**
 * 25 concise, interview-tested USCIS oral-exam tips covering the 8 dynamic
 * 2026 official questions and the trickiest Oct 2025 (Form M-1778) additions
 * and multi-answer traps.
 */
export const OFFICER_TIPS: Record<number, OfficerTip> = {
  10: {
    en: 'The officer asks for TWO ideas. Say two short, distinct phrases like "Equality" and "Liberty" — stopping at one will prompt a follow-up.',
    es: 'El oficial pide DOS ideas. Di dos frases cortas y claras como "Igualdad" y "Libertad" (en inglés: "Equality" y "Liberty").',
  },
  23: {
    en: 'Name ONE current U.S. senator for your state — you do not need to memorize both. Pick whichever name is easiest to pronounce clearly. (D.C. residents answer that D.C. has no U.S. senators.)',
    es: 'Solo debes nombrar a UN senador federal de tu estado, no a los dos. Elige el apellido más fácil de pronunciar. (En Washington D. C. no hay senadores federales.)',
  },
  29: {
    en: 'Your U.S. Representative depends on your exact residential ZIP code, not just your state. Check House.gov the week before your N-400 interview in case of a special election.',
    es: 'Tu representante depende de tu código postal exacto, no solo de tu estado. Verifícalo en House.gov una semana antes de tu entrevista.',
  },
  30: {
    en: '65/20 starred question. Saying the full name ("Mike Johnson") or just the last name ("Johnson") is accepted by USCIS. Do not confuse the Speaker with the Vice President.',
    es: 'Pregunta 65/20 (*). USCIS acepta el nombre completo ("Mike Johnson") o solo el apellido ("Johnson"). No lo confundas con el vicepresidente.',
  },
  37: {
    en: 'Added in Oct 2025. Either "the 22nd Amendment" or "to keep the president from becoming too powerful" earns full credit — pick whichever you recall faster aloud.',
    es: 'Añadida en oct. 2025. Tanto "la Enmienda 22" como "para evitar que el presidente tenga demasiado poder" son respuestas oficiales completas.',
  },
  38: {
    en: '65/20 starred question. USCIS accepts the full name ("Donald Trump") or last name only ("Trump"). Always double-check USCIS Test Updates before interview day.',
    es: 'Pregunta 65/20 (*). USCIS acepta el nombre completo ("Donald Trump") o solo el apellido ("Trump"). Revisa siempre las actualizaciones antes de tu cita.',
  },
  39: {
    en: '65/20 starred question. "JD Vance" or "Vance" alone is accepted. Many applicants accidentally name the Speaker of the House here — keep Q#30 and Q#39 separate.',
    es: 'Pregunta 65/20 (*). Se acepta "JD Vance" o solo "Vance". Un error común es confundirlo con el presidente de la Cámara (P#30).',
  },
  48: {
    en: 'Give TWO Cabinet positions. Easiest pair to remember under pressure: "Secretary of State" and "Vice President" (or "Attorney General").',
    es: 'Debes mencionar DOS cargos del Gabinete. El par más fácil de recordar: "Secretario de Estado" y "Vicepresidente" (o "Fiscal General").',
  },
  49: {
    en: 'Added in Oct 2025. Keep it concise — simply say "It decides who is elected president." You do not need to explain electors or state counts.',
    es: 'Añadida en oct. 2025. Respuesta corta y segura: "Decide quién es elegido presidente." No hace falta explicar el conteo de electores.',
  },
  54: {
    en: 'Watch the number trap! Q#53 asks total Supreme Court seats (9), while Q#54 asks how many justices are needed to decide a case — the answer here is FIVE (5).',
    es: '¡Cuidado con la trampa! La P#53 pregunta el total de jueces (9), pero la P#54 pregunta cuántos se necesitan para decidir un caso: CINCO (5).',
  },
  57: {
    en: '"John Roberts" or just "Roberts" is officially accepted. Do not confuse the Chief Justice with the Attorney General or the Speaker of the House.',
    es: 'Se acepta "John Roberts" o solo "Roberts". No confundas al Presidente de la Corte Suprema con el Fiscal General.',
  },
  60: {
    en: 'Added in Oct 2025. Anchor on the core phrase: "Powers not given to the federal government belong to the states or to the people."',
    es: 'Añadida en oct. 2025. Recuerda la idea clave: los poderes no dados al gobierno federal pertenecen a los estados o al pueblo.',
  },
  61: {
    en: '65/20 starred question. State governors can change after November elections — verify your state above. D.C. residents answer that Washington, D.C. has no governor.',
    es: 'Pregunta 65/20 (*). Confirma el gobernador actual de tu estado arriba. Quienes viven en Washington D. C. responden que D. C. no tiene gobernador.',
  },
  62: {
    en: 'Watch out for largest-city traps: Albany (not NYC), Tallahassee (not Miami), Sacramento (not LA), Austin (not Houston), Springfield (not Chicago), and Harrisburg (not Philadelphia).',
    es: 'Cuidado con confundir la ciudad más grande con la capital: Albany (no Nueva York), Tallahassee (no Miami), Sacramento (no Los Ángeles) y Austin (no Houston).',
  },
  65: {
    en: 'The 2025 test asks for THREE rights (up from two in 2008). Easiest trio: "freedom of speech, freedom of religion, and freedom of assembly."',
    es: 'El examen 2025 pide TRES derechos (antes eran dos). Trío más fácil: "libertad de expresión, libertad de religión y libertad de reunión".',
  },
  81: {
    en: 'Major 2025 change: you must now name FIVE original states (up from three in 2008). Fast memory group: New York, New Jersey, New Hampshire, Virginia, and Georgia.',
    es: 'Cambio clave de 2025: ahora debes nombrar CINCO estados originales (antes eran tres). Grupo fácil: Nueva York, Nueva Jersey, Nuevo Hampshire, Virginia y Georgia.',
  },
  83: {
    en: 'Only ONE writer is required. "Alexander Hamilton," "James Madison," "John Jay," or their pen name "Publius" are all accepted.',
    es: 'Solo necesitas nombrar a UNO: "Alexander Hamilton", "James Madison", "John Jay" o el seudónimo "Publius".',
  },
  89: {
    en: 'Added in Oct 2025. Shortest reliable answers: "First Secretary of the Treasury" or "One of the writers of the Federalist Papers."',
    es: 'Añadida en oct. 2025. Las respuestas más cortas y seguras: "Primer Secretario del Tesoro" o "Uno de los autores de los Escritos Federalistas".',
  },
  97: {
    en: 'Added in Oct 2025. Birthright and naturalized citizenship = "14th Amendment." Keep the trio straight: 14th = citizenship, 15th = men vote, 19th = women vote.',
    es: 'Añadida en oct. 2025. Ciudadanía por nacimiento o naturalización = "Enmienda 14". Regla rápida: 14 = ciudadanía, 15 = voto masculino, 19 = voto femenino.',
  },
  102: {
    en: 'Added in Oct 2025. Saying "1920," "After World War I," or "With the 19th Amendment" all score full credit — "1920" is the quickest oral answer.',
    es: 'Añadida en oct. 2025. Puedes responder "1920", "Después de la Primera Guerra Mundial" o "Con la Enmienda 19".',
  },
  107: {
    en: 'Added in Oct 2025. Only one fact is needed: "General during World War II" or "34th president of the United States" are the easiest to deliver clearly.',
    es: 'Añadida en oct. 2025. Basta un dato: "General durante la Segunda Guerra Mundial" o "Presidente número 34 de los Estados Unidos".',
  },
  124: {
    en: 'Added in Oct 2025. Just say "Out of many, one." You do not need to pronounce the Latin phrase back to the officer.',
    es: 'Añadida en oct. 2025. Basta decir "De muchos, uno" (en inglés: "Out of many, one"). No necesitas repetir la frase en latín.',
  },
  126: {
    en: '65/20 starred question — raised from two to THREE holidays in 2025. Easy trio: "Independence Day, Thanksgiving Day, and Christmas Day" (Juneteenth is also accepted).',
    es: 'Pregunta 65/20 (*): en 2025 subió de dos a TRES días festivos. Trío sencillo: "Día de la Independencia, Día de Acción de Gracias y Navidad".',
  },
  127: {
    en: 'Added in Oct 2025. Memorial Day honors soldiers who DIED in military service. Do not mix this up with Veterans Day (Q#128), which honors all who served.',
    es: 'Añadida en oct. 2025. Memorial Day honra a los soldados que MURIERON en servicio militar. No lo confundas con Veterans Day (P#128).',
  },
  128: {
    en: 'Added in Oct 2025. Veterans Day honors everyone who has served in the U.S. military (living or deceased) — distinct from Memorial Day (Q#127), which honors the fallen.',
    es: 'Añadida en oct. 2025. Veterans Day honra a todas las personas que sirvieron en las fuerzas armadas (vivas o fallecidas), a diferencia de Memorial Day (P#127).',
  },
};
