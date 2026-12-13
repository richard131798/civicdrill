export interface UscisFieldOfficeInfo {
  offices: string[];
  noteEn: string;
  noteEs: string;
}

export const USCIS_FIELD_OFFICES_LOCATOR_URL =
  'https://www.uscis.gov/about-us/find-a-uscis-office/field-offices';

export const USCIS_FIELD_OFFICES: Record<string, UscisFieldOfficeInfo> = {
  AL: {
    offices: ['Montgomery'],
    noteEn:
      'USCIS schedules most Alabama naturalization interviews at the Montgomery Field Office, though some northern Alabama ZIP codes may be routed regionally to Atlanta or Memphis. Always confirm the exact street address on your Form I-797C appointment notice.',
    noteEs:
      'USCIS programa la mayoría de las entrevistas en Alabama en la oficina de Montgomery, aunque ciertos códigos postales del norte pueden asignarse a Atlanta o Memphis. Verifique siempre la dirección exacta en su aviso Formulario I-797C.',
  },
  AK: {
    offices: ['Anchorage'],
    noteEn:
      'The Anchorage Field Office handles Form N-400 naturalization interviews for Alaska residents statewide. Check your Form I-797C interview notice for arrival instructions and security screening rules.',
    noteEs:
      'La oficina de Anchorage atiende las entrevistas del Formulario N-400 para residentes de todo Alaska. Confirme la dirección y hora exacta en su aviso de cita Formulario I-797C.',
  },
  AZ: {
    offices: ['Phoenix', 'Tucson'],
    noteEn:
      'Arizona applicants are assigned to either the Phoenix or Tucson USCIS Field Office based on residential ZIP code. Always verify your designated office and check-in time on your Form I-797C notice.',
    noteEs:
      'Los solicitantes en Arizona son asignados a la oficina local de USCIS en Phoenix o Tucson según su código postal. Verifique siempre la dirección y hora exacta en su aviso de cita Formulario I-797C.',
  },
  AR: {
    offices: ['Fort Smith', 'Memphis, TN (Regional)'],
    noteEn:
      'Western Arkansas residents typically interview at the Fort Smith Field Office, while eastern and central Arkansas ZIP codes are frequently served by the Memphis, TN Field Office. Confirm your exact assignment on Form I-797C.',
    noteEs:
      'Los residentes del oeste de Arkansas suelen acudir a la oficina de Fort Smith, mientras que gran parte del centro y este es atendida regionalmente en Memphis, TN. Confirme su sede exacta en su aviso Formulario I-797C.',
  },
  CA: {
    offices: [
      'Los Angeles',
      'San Fernando Valley',
      'San Francisco',
      'San Jose',
      'San Diego',
      'Santa Ana',
      'Fresno',
      'Sacramento',
      'San Bernardino',
      'Imperial',
    ],
    noteEn:
      'California has the largest network of USCIS Field Offices in the United States, assigned strictly by residential ZIP code. Because metro areas such as Los Angeles and the Bay Area span multiple offices, verify your exact building address on your Form I-797C notice.',
    noteEs:
      'California cuenta con la red más amplia de oficinas locales de USCIS en EE. UU., asignadas estrictamente por código postal. En áreas metropolitanas con varias sedes, confirme siempre la dirección exacta en su aviso Formulario I-797C.',
  },
  CO: {
    offices: ['Denver'],
    noteEn:
      'The Denver Field Office (located in Centennial, CO) conducts naturalization interviews for Colorado applicants statewide. Always verify your exact appointment address and arrival window on your Form I-797C notice.',
    noteEs:
      'La oficina local de Denver (ubicada en Centennial, CO) realiza las entrevistas de naturalización para todo Colorado. Confirme siempre la dirección y hora exacta en su aviso Formulario I-797C.',
  },
  CT: {
    offices: ['Hartford'],
    noteEn:
      'Connecticut residents are served by the USCIS Hartford Field Office for Form N-400 interviews and naturalization ceremonies. Check your Form I-797C appointment notice to confirm location and check-in rules.',
    noteEs:
      'Los residentes de Connecticut realizan su entrevista N-400 en la oficina local de USCIS en Hartford. Revise siempre su aviso Formulario I-797C para confirmar la dirección y los requisitos de ingreso.',
  },
  DE: {
    offices: ['Philadelphia, PA (Regional)', 'Mount Laurel, NJ (Regional)'],
    noteEn:
      'Delaware does not have an in-state USCIS Field Office; naturalization interviews for Delaware residents are handled regionally—primarily through the Philadelphia, PA Field Office (or nearby Mount Laurel, NJ depending on workload). Verify your exact location on Form I-797C.',
    noteEs:
      'Delaware no cuenta con una oficina local de USCIS dentro del estado; las entrevistas se atienden regionalmente, principalmente en Filadelfia, PA (o Mount Laurel, NJ según jurisdicción). Confirme la dirección exacta en su Formulario I-797C.',
  },
  FL: {
    offices: [
      'Miami',
      'Kendall',
      'Hialeah',
      'Oakland Park',
      'West Palm Beach',
      'Orlando',
      'Tampa',
      'Jacksonville',
      'Fort Myers',
    ],
    noteEn:
      'Florida operates nine USCIS Field Offices across South, Central, and North Florida, assigned by residential ZIP code. South Florida applicants should check carefully whether their Form I-797C lists Miami, Kendall, Hialeah, or Oakland Park.',
    noteEs:
      'Florida cuenta con nueve oficinas locales de USCIS distribuidas por código postal. En el sur de Florida, revise con atención si su aviso Formulario I-797C indica Miami, Kendall, Hialeah u Oakland Park.',
  },
  GA: {
    offices: ['Atlanta'],
    noteEn:
      'The USCIS Atlanta Field Office serves most Georgia naturalization applicants (certain coastal or border ZIP codes may occasionally route to Charleston, SC or Jacksonville, FL). Always verify your exact office on Form I-797C.',
    noteEs:
      'La oficina local de USCIS en Atlanta atiende a la mayoría de los solicitantes en Georgia (algunos códigos postales fronterizos pueden asignarse a Charleston, SC o Jacksonville, FL). Confirme siempre su sede en el Formulario I-797C.',
  },
  HI: {
    offices: ['Honolulu'],
    noteEn:
      'The Honolulu Field Office conducts naturalization interviews for Oahu and neighboring Hawaiian islands (with periodic neighbor-island scheduling as announced by USCIS). Verify your exact appointment notice on Form I-797C.',
    noteEs:
      'La oficina local de Honolulu atiende las entrevistas de naturalización para todo Hawái. Verifique siempre la dirección, fecha y hora exacta en su aviso Formulario I-797C.',
  },
  ID: {
    offices: ['Boise', 'Spokane, WA (Regional for northern ID)'],
    noteEn:
      'Southern and central Idaho residents interview at the USCIS Boise Field Office, while northern Idaho panhandle ZIP codes are typically served regionally by Spokane, WA. Confirm your assigned office on Form I-797C.',
    noteEs:
      'El centro y sur de Idaho se atiende en la oficina de Boise, mientras que el norte del estado suele asignarse regionalmente a Spokane, WA. Verifique su ubicación exacta en el aviso Formulario I-797C.',
  },
  IL: {
    offices: ['Chicago'],
    noteEn:
      'The Chicago Field Office handles the vast majority of Illinois N-400 interviews, while select southern or border counties may be routed regionally to St. Louis, MO, Indianapolis, IN, or Milwaukee, WI. Always confirm on Form I-797C.',
    noteEs:
      'La oficina local de Chicago atiende a la mayoría de los solicitantes en Illinois; algunos condados del sur o fronterizos pueden asignarse a St. Louis, MO o Milwaukee, WI. Confirme siempre su cita en el Formulario I-797C.',
  },
  IN: {
    offices: ['Indianapolis'],
    noteEn:
      'Indiana naturalization applicants are primarily served by the Indianapolis Field Office (northwest Indiana ZIP codes near Lake Michigan or border counties may occasionally route regionally). Check Form I-797C for your exact address.',
    noteEs:
      'La oficina local de Indianápolis atiende la mayoría de las entrevistas N-400 en Indiana. Revise siempre la dirección exacta asignada en su aviso Formulario I-797C.',
  },
  IA: {
    offices: ['Des Moines', 'Omaha, NE (Regional for western IA)'],
    noteEn:
      'Most Iowa applicants interview at the Des Moines Field Office, while western Iowa ZIP codes near Council Bluffs and Sioux City are commonly served by Omaha, NE. Confirm your assigned office on Form I-797C.',
    noteEs:
      'La mayoría de los solicitantes en Iowa acuden a la oficina de Des Moines, mientras que el oeste del estado suele ser atendido por Omaha, NE. Confirme siempre su sede en el Formulario I-797C.',
  },
  KS: {
    offices: ['Wichita', 'Kansas City, MO (Regional)'],
    noteEn:
      'Western and south-central Kansas residents interview at the Wichita Field Office, while eastern Kansas metros (including Overland Park, Kansas City, and Topeka) are served by the Kansas City, MO Field Office. Verify on Form I-797C.',
    noteEs:
      'El centro y oeste de Kansas se atiende en Wichita, mientras que el este de Kansas (incluyendo el área metropolitana de Kansas City y Topeka) corresponde a la oficina de Kansas City, MO. Confirme en su Formulario I-797C.',
  },
  KY: {
    offices: ['Louisville'],
    noteEn:
      'The USCIS Louisville Field Office handles most Kentucky N-400 interviews (northern Kentucky counties near Cincinnati may be served by Cincinnati, OH). Always confirm the exact location on your Form I-797C notice.',
    noteEs:
      'La oficina de Louisville atiende la mayoría de las entrevistas en Kentucky (el norte del estado puede corresponder a Cincinnati, OH). Verifique la dirección exacta en su aviso Formulario I-797C.',
  },
  LA: {
    offices: ['New Orleans'],
    noteEn:
      'Louisiana naturalization interviews are conducted by the New Orleans Field Office (Metairie, LA). Confirm your exact check-in time and street address on your Form I-797C appointment notice.',
    noteEs:
      'Las entrevistas de naturalización en Luisiana se realizan en la oficina local de Nueva Orleans (Metairie, LA). Confirme siempre su dirección y horario en su aviso Formulario I-797C.',
  },
  ME: {
    offices: ['Portland'],
    noteEn:
      'Maine applicants are served by the USCIS Portland Field Office (South Portland, ME). Verify your exact building address and arrival window on your Form I-797C notice.',
    noteEs:
      'Los solicitantes en Maine realizan su entrevista en la oficina local de Portland (South Portland, ME). Confirme siempre los detalles exactos en su aviso Formulario I-797C.',
  },
  MD: {
    offices: ['Baltimore'],
    noteEn:
      'The USCIS Baltimore Field Office handles naturalization interviews for Maryland residents statewide (select D.C.-border ZIP codes should verify on Form I-797C whether Baltimore or Fairfax, VA is assigned).',
    noteEs:
      'La oficina local de USCIS en Baltimore atiende las entrevistas de naturalización en Maryland. Verifique siempre en su aviso Formulario I-797C la dirección exacta de su cita.',
  },
  MA: {
    offices: ['Boston', 'Lawrence'],
    noteEn:
      'Massachusetts residents are scheduled at either the Boston or Lawrence USCIS Field Office depending on residential ZIP code. Check your Form I-797C notice carefully before interview day.',
    noteEs:
      'Los residentes de Massachusetts son citados en la oficina local de USCIS en Boston o en Lawrence según su código postal. Revise cuidadosamente su aviso Formulario I-797C antes del día de la entrevista.',
  },
  MI: {
    offices: ['Detroit'],
    noteEn:
      'The USCIS Detroit Field Office serves naturalization applicants across Michigan. Always verify the exact appointment address and security guidelines printed on your Form I-797C notice.',
    noteEs:
      'La oficina local de USCIS en Detroit atiende a los solicitantes de ciudadanía en todo Míchigan. Confirme siempre la dirección y los requisitos de acceso en su aviso Formulario I-797C.',
  },
  MN: {
    offices: ['Minneapolis-St. Paul (Bloomington)'],
    noteEn:
      'Minnesota residents interview at the USCIS Minneapolis-St. Paul Field Office in Bloomington, MN. Confirm your exact appointment time and suite details on your Form I-797C notice.',
    noteEs:
      'Los residentes de Minnesota presentan su entrevista en la oficina local de Minneapolis-St. Paul ubicada en Bloomington, MN. Verifique siempre su cita en el aviso Formulario I-797C.',
  },
  MS: {
    offices: ['New Orleans, LA (Regional)', 'Memphis, TN (Regional)', 'Montgomery, AL (Regional)'],
    noteEn:
      'Mississippi does not have an in-state USCIS Field Office. Residents are assigned regionally—typically to New Orleans, LA (southern/central MS), Memphis, TN (northern MS), or Montgomery, AL—based on ZIP code. Verify on Form I-797C.',
    noteEs:
      'Misisipi no cuenta con una oficina local de USCIS dentro del estado; los solicitantes son asignados regionalmente a Nueva Orleans, LA, Memphis, TN o Montgomery, AL según código postal. Confirme en su Formulario I-797C.',
  },
  MO: {
    offices: ['Kansas City', 'St. Louis'],
    noteEn:
      'Missouri applicants are served by either the Kansas City or St. Louis USCIS Field Office depending on residential ZIP code. Check your Form I-797C notice for exact address and parking details.',
    noteEs:
      'Los solicitantes en Misuri son atendidos por la oficina local de USCIS en Kansas City o St. Louis según su código postal. Verifique la dirección exacta en su aviso Formulario I-797C.',
  },
  MT: {
    offices: ['Helena'],
    noteEn:
      'The USCIS Helena Field Office handles Form N-400 interviews across Montana. Confirm your exact appointment date, location, and check-in rules on your Form I-797C notice.',
    noteEs:
      'La oficina local de USCIS en Helena atiende las entrevistas del Formulario N-400 en Montana. Confirme siempre la ubicación y hora exacta en su aviso Formulario I-797C.',
  },
  NE: {
    offices: ['Omaha'],
    noteEn:
      'The USCIS Omaha Field Office serves naturalization applicants across Nebraska. Always verify the exact appointment address printed on your Form I-797C notice.',
    noteEs:
      'La oficina local de USCIS en Omaha atiende a los solicitantes de naturalización en Nebraska. Verifique siempre la dirección exacta en su aviso Formulario I-797C.',
  },
  NV: {
    offices: ['Las Vegas', 'Reno'],
    noteEn:
      'Southern Nevada applicants interview at the Las Vegas Field Office, while northern Nevada residents are served by the Reno Field Office. Confirm your exact location on Form I-797C.',
    noteEs:
      'El sur de Nevada se atiende en la oficina de Las Vegas y el norte del estado en la oficina de Reno. Confirme siempre la sede exacta asignada en su aviso Formulario I-797C.',
  },
  NH: {
    offices: ['Manchester'],
    noteEn:
      'New Hampshire residents are served by the USCIS Manchester Field Office (some border ZIP codes near Massachusetts should still confirm on Form I-797C whether Manchester or Lawrence/Boston is listed).',
    noteEs:
      'Los residentes de Nuevo Hampshire son atendidos principalmente en la oficina local de Manchester. Confirme siempre la dirección exacta que aparece en su aviso Formulario I-797C.',
  },
  NJ: {
    offices: ['Newark', 'Mount Laurel'],
    noteEn:
      'Northern and central New Jersey ZIP codes are generally assigned to the Newark Field Office, while southern New Jersey residents interview at the Mount Laurel Field Office. Verify your exact office on Form I-797C.',
    noteEs:
      'El norte y centro de Nueva Jersey suelen asignarse a la oficina de Newark, mientras que el sur del estado acude a la oficina de Mount Laurel. Verifique su sede exacta en el aviso Formulario I-797C.',
  },
  NM: {
    offices: ['Albuquerque', 'El Paso, TX (Regional for southern NM)'],
    noteEn:
      'Most New Mexico residents interview at the Albuquerque Field Office, while southern New Mexico counties near Las Cruces are served regionally by the El Paso, TX Field Office. Confirm on Form I-797C.',
    noteEs:
      'La mayoría de los residentes de Nuevo México presentan su entrevista en Albuquerque, mientras que el sur del estado (zona de Las Cruces) se atiende regionalmente en El Paso, TX. Confirme en su Formulario I-797C.',
  },
  NY: {
    offices: [
      'New York City (Manhattan)',
      'Queens',
      'Brooklyn',
      'Long Island (Holtsville)',
      'Albany',
      'Buffalo',
    ],
    noteEn:
      'New York has six USCIS Field Offices assigned strictly by borough and residential ZIP code. NYC metro applicants should double-check whether Form I-797C lists Manhattan (Federal Plaza), Queens, Brooklyn, or Long Island.',
    noteEs:
      'Nueva York cuenta con seis oficinas locales de USCIS asignadas por condado y código postal. En el área de la ciudad de Nueva York, revise bien si su Formulario I-797C indica Manhattan, Queens, Brooklyn o Long Island.',
  },
  NC: {
    offices: ['Charlotte', 'Raleigh-Durham'],
    noteEn:
      'North Carolina applicants are served by either the Charlotte or Raleigh-Durham (Morrisville) USCIS Field Office based on ZIP code. Always verify your designated location on Form I-797C.',
    noteEs:
      'Los solicitantes en Carolina del Norte son asignados a la oficina local de USCIS en Charlotte o Raleigh-Durham según su código postal. Confirme siempre la dirección en su aviso Formulario I-797C.',
  },
  ND: {
    offices: ['Minneapolis-St. Paul, MN (Regional)'],
    noteEn:
      'North Dakota does not have an in-state USCIS Field Office; naturalization interviews for North Dakota residents are administered regionally by the Minneapolis-St. Paul (Bloomington, MN) Field Office. Verify on Form I-797C.',
    noteEs:
      'Dakota del Norte no cuenta con una oficina local de USCIS dentro del estado; las entrevistas se atienden regionalmente en la oficina de Minneapolis-St. Paul (Bloomington, MN). Confirme en su Formulario I-797C.',
  },
  OH: {
    offices: ['Cleveland', 'Columbus', 'Cincinnati'],
    noteEn:
      'Ohio has three USCIS Field Offices—Cleveland, Columbus, and Cincinnati—assigned by residential ZIP code. Check your Form I-797C notice for the exact office address and arrival time.',
    noteEs:
      'Ohio cuenta con tres oficinas locales de USCIS: Cleveland, Columbus y Cincinnati, asignadas por código postal. Confirme la dirección y hora exacta en su aviso Formulario I-797C.',
  },
  OK: {
    offices: ['Oklahoma City'],
    noteEn:
      'The USCIS Oklahoma City Field Office conducts Form N-400 interviews across Oklahoma. Verify your exact check-in instructions and office address on your Form I-797C notice.',
    noteEs:
      'La oficina local de USCIS en Oklahoma City realiza las entrevistas del Formulario N-400 en todo Oklahoma. Confirme siempre la dirección exacta en su aviso Formulario I-797C.',
  },
  OR: {
    offices: ['Portland'],
    noteEn:
      'Oregon naturalization applicants interview at the USCIS Portland Field Office. Confirm your exact appointment location and arrival guidelines on your Form I-797C notice.',
    noteEs:
      'Los solicitantes de ciudadanía en Oregón acuden a la oficina local de USCIS en Portland. Verifique siempre la dirección y hora exacta en su aviso Formulario I-797C.',
  },
  PA: {
    offices: ['Philadelphia', 'Pittsburgh'],
    noteEn:
      'Eastern and central Pennsylvania residents generally interview at the Philadelphia Field Office, while western Pennsylvania applicants are served by the Pittsburgh Field Office. Verify your exact assignment on Form I-797C.',
    noteEs:
      'El este y centro de Pensilvania suelen acudir a la oficina de Filadelfia, mientras que el oeste del estado se atiende en Pittsburgh. Confirme siempre su oficina asignada en el Formulario I-797C.',
  },
  RI: {
    offices: ['Providence (Johnston)'],
    noteEn:
      'Rhode Island residents are served by the USCIS Providence Field Office (located in Johnston, RI). Always check your Form I-797C appointment notice for exact arrival details.',
    noteEs:
      'Los residentes de Rhode Island realizan su entrevista en la oficina local de Providence (ubicada en Johnston, RI). Verifique siempre los detalles en su aviso Formulario I-797C.',
  },
  SC: {
    offices: ['Charleston', 'Greer'],
    noteEn:
      'Coastal and southern South Carolina applicants generally interview at the Charleston Field Office, while Upstate and Midlands residents are served by the Greer Field Office (or Charlotte, NC for select border ZIPs). Confirm on Form I-797C.',
    noteEs:
      'El sur y la costa de Carolina del Sur se atienden en Charleston, mientras que el norte del estado acude a la oficina de Greer. Confirme siempre su dirección exacta en el Formulario I-797C.',
  },
  SD: {
    offices: ['Minneapolis-St. Paul, MN (Regional)', 'Omaha, NE (Regional)'],
    noteEn:
      'South Dakota does not have an in-state USCIS Field Office; naturalization interviews are conducted regionally—primarily by the Minneapolis-St. Paul (Bloomington, MN) or Omaha, NE Field Office depending on ZIP code. Check Form I-797C.',
    noteEs:
      'Dakota del Sur no tiene oficina local de USCIS en el estado; las entrevistas se programan regionalmente en Minneapolis-St. Paul, MN u Omaha, NE según el código postal. Confirme en su Formulario I-797C.',
  },
  TN: {
    offices: ['Memphis', 'Nashville'],
    noteEn:
      'Tennessee applicants are assigned to either the Memphis or Nashville USCIS Field Office based on residential ZIP code. Always verify the exact office address printed on Form I-797C.',
    noteEs:
      'Los solicitantes en Tennessee son asignados a la oficina local de Memphis o Nashville según su código postal. Verifique siempre la dirección exacta en su aviso Formulario I-797C.',
  },
  TX: {
    offices: ['Houston', 'Dallas', 'San Antonio', 'El Paso', 'Harlingen'],
    noteEn:
      'Texas operates five major USCIS Field Offices—Houston, Dallas (Irving), San Antonio, El Paso, and Harlingen—assigned strictly by residential ZIP code. Austin-area residents are typically served by San Antonio; always confirm on Form I-797C.',
    noteEs:
      'Texas cuenta con cinco oficinas principales de USCIS: Houston, Dallas (Irving), San Antonio, El Paso y Harlingen, asignadas por código postal. Confirme siempre la sede exacta indicada en su aviso Formulario I-797C.',
  },
  UT: {
    offices: ['Salt Lake City'],
    noteEn:
      'Utah residents interview at the USCIS Salt Lake City Field Office. Confirm your exact street address and appointment time on your Form I-797C notice.',
    noteEs:
      'Los residentes de Utah presentan su entrevista en la oficina local de USCIS en Salt Lake City. Verifique siempre la dirección y hora en su aviso Formulario I-797C.',
  },
  VT: {
    offices: ['St. Albans'],
    noteEn:
      'Vermont applicants are served by the USCIS St. Albans Field Office (some southern Vermont border ZIP codes should still verify on Form I-797C whether St. Albans or Manchester, NH is listed).',
    noteEs:
      'Los solicitantes en Vermont son atendidos por la oficina local de USCIS en St. Albans. Confirme siempre la ubicación exacta impresa en su aviso Formulario I-797C.',
  },
  VA: {
    offices: ['Fairfax (Washington Field Office)', 'Norfolk'],
    noteEn:
      'Northern and central Virginia applicants generally interview at the Washington Field Office in Fairfax, VA, while Hampton Roads and southeastern Virginia residents are served by the Norfolk Field Office. Confirm on Form I-797C.',
    noteEs:
      'El norte y centro de Virginia suelen acudir a la oficina de Washington en Fairfax, VA, mientras que el sureste del estado se atiende en Norfolk. Confirme siempre su sede en el Formulario I-797C.',
  },
  WA: {
    offices: ['Seattle (Tukwila)', 'Spokane', 'Yakima'],
    noteEn:
      'Washington State residents are served by the Seattle (Tukwila), Spokane, or Yakima USCIS Field Office depending on residential ZIP code (Clark County / Vancouver residents may be served by Portland, OR). Confirm on Form I-797C.',
    noteEs:
      'En Washington, las entrevistas se realizan en Seattle (Tukwila), Spokane o Yakima según código postal (el área de Vancouver puede corresponder a Portland, OR). Confirme siempre en su Formulario I-797C.',
  },
  WV: {
    offices: ['Pittsburgh, PA (Regional)', 'Fairfax, VA (Regional)', 'Columbus, OH (Regional)'],
    noteEn:
      'West Virginia does not have an in-state USCIS Field Office; applicants are routed regionally to Pittsburgh, PA, Fairfax, VA (Washington Field Office), or nearby Ohio/Kentucky offices depending on county. Verify on Form I-797C.',
    noteEs:
      'Virginia Occidental no cuenta con oficina local de USCIS dentro del estado; las citas se asignan regionalmente a Pittsburgh, PA, Fairfax, VA o Columbus, OH según el condado. Confirme en su Formulario I-797C.',
  },
  WI: {
    offices: ['Milwaukee', 'Minneapolis-St. Paul, MN (Regional for western WI)'],
    noteEn:
      'Most Wisconsin naturalization applicants interview at the USCIS Milwaukee Field Office, while western Wisconsin ZIP codes near the Minnesota border are often served by Minneapolis-St. Paul (Bloomington, MN). Confirm on Form I-797C.',
    noteEs:
      'La mayoría de los solicitantes en Wisconsin acuden a la oficina de Milwaukee, mientras que el oeste del estado suele atenderse en Minneapolis-St. Paul, MN. Verifique siempre su Formulario I-797C.',
  },
  WY: {
    offices: ['Denver, CO (Regional)', 'Salt Lake City, UT (Regional)'],
    noteEn:
      'Wyoming does not have an in-state USCIS Field Office; naturalization interviews for Wyoming residents are handled regionally by the Denver, CO or Salt Lake City, UT Field Office based on ZIP code. Always confirm on Form I-797C.',
    noteEs:
      'Wyoming no cuenta con oficina local de USCIS dentro del estado; las entrevistas se realizan regionalmente en Denver, CO o Salt Lake City, UT según su código postal. Verifique siempre su aviso Formulario I-797C.',
  },
  DC: {
    offices: ['Fairfax, VA (USCIS Washington Field Office)'],
    noteEn:
      'Although District of Columbia residents live inside Washington, D.C., USCIS conducts D.C. Form N-400 naturalization interviews at the USCIS Washington Field Office located in Fairfax, Virginia. Always verify your exact appointment address on Form I-797C.',
    noteEs:
      'Aunque resida dentro de Washington D. C., USCIS realiza las entrevistas del Formulario N-400 en la Oficina Local de Washington ubicada en Fairfax, Virginia. Confirme siempre la dirección exacta en su aviso Formulario I-797C.',
  },
};
