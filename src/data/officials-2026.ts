export interface StateOfficials {
  code: string;
  slug: string;
  name: string;
  esName: string;
  isState: boolean;
  capital: string;
  governor: string;
  governorParty: string;
  senators: string[];
}

export const FEDERAL_OFFICIALS_2026 = {
  "asOfDate": "2026-11-28",
  "congressNumber": 119,
  "president": "Donald J. Trump",
  "presidentAnswers": [
    "Donald J. Trump",
    "Donald Trump",
    "Trump"
  ],
  "vicePresident": "JD Vance",
  "vicePresidentAnswers": [
    "JD Vance",
    "Vance"
  ],
  "speakerOfHouse": "Mike Johnson",
  "speakerAnswers": [
    "Mike Johnson",
    "Johnson",
    "James Michael Johnson (birth name)"
  ],
  "chiefJustice": "John G. Roberts, Jr.",
  "chiefJusticeAnswers": [
    "John Roberts",
    "John G. Roberts, Jr.",
    "Roberts"
  ],
  "presidentParty": "Republican"
};

export const US_STATES_OFFICIALS: StateOfficials[] = [
  {
    "code": "AL",
    "slug": "alabama",
    "name": "Alabama",
    "esName": "Alabama",
    "isState": true,
    "capital": "Montgomery",
    "governor": "Kay Ivey",
    "governorParty": "Republican",
    "senators": [
      "Tommy Tuberville",
      "Katie Boyd Britt"
    ]
  },
  {
    "code": "AK",
    "slug": "alaska",
    "name": "Alaska",
    "esName": "Alaska",
    "isState": true,
    "capital": "Juneau",
    "governor": "Mike Dunleavy",
    "governorParty": "Republican",
    "senators": [
      "Dan Sullivan",
      "Lisa Murkowski"
    ]
  },
  {
    "code": "AZ",
    "slug": "arizona",
    "name": "Arizona",
    "esName": "Arizona",
    "isState": true,
    "capital": "Phoenix",
    "governor": "Katie Hobbs",
    "governorParty": "Democratic",
    "senators": [
      "Ruben Gallego",
      "Mark Kelly"
    ]
  },
  {
    "code": "AR",
    "slug": "arkansas",
    "name": "Arkansas",
    "esName": "Arkansas",
    "isState": true,
    "capital": "Little Rock",
    "governor": "Sarah Huckabee Sanders",
    "governorParty": "Republican",
    "senators": [
      "Tom Cotton",
      "John Boozman"
    ]
  },
  {
    "code": "CA",
    "slug": "california",
    "name": "California",
    "esName": "California",
    "isState": true,
    "capital": "Sacramento",
    "governor": "Gavin Newsom",
    "governorParty": "Democratic",
    "senators": [
      "Adam B. Schiff",
      "Alex Padilla"
    ]
  },
  {
    "code": "CO",
    "slug": "colorado",
    "name": "Colorado",
    "esName": "Colorado",
    "isState": true,
    "capital": "Denver",
    "governor": "Jared Polis",
    "governorParty": "Democratic",
    "senators": [
      "John W. Hickenlooper",
      "Michael F. Bennet"
    ]
  },
  {
    "code": "CT",
    "slug": "connecticut",
    "name": "Connecticut",
    "esName": "Connecticut",
    "isState": true,
    "capital": "Hartford",
    "governor": "Ned Lamont",
    "governorParty": "Democratic",
    "senators": [
      "Christopher Murphy",
      "Richard Blumenthal"
    ]
  },
  {
    "code": "DE",
    "slug": "delaware",
    "name": "Delaware",
    "esName": "Delaware",
    "isState": true,
    "capital": "Dover",
    "governor": "Matt Meyer",
    "governorParty": "Democratic",
    "senators": [
      "Lisa Blunt Rochester",
      "Christopher A. Coons"
    ]
  },
  {
    "code": "FL",
    "slug": "florida",
    "name": "Florida",
    "esName": "Florida",
    "isState": true,
    "capital": "Tallahassee",
    "governor": "Ron DeSantis",
    "governorParty": "Republican",
    "senators": [
      "Rick Scott",
      "Ashley Moody"
    ]
  },
  {
    "code": "GA",
    "slug": "georgia",
    "name": "Georgia",
    "esName": "Georgia",
    "isState": true,
    "capital": "Atlanta",
    "governor": "Brian Kemp",
    "governorParty": "Republican",
    "senators": [
      "Jon Ossoff",
      "Raphael G. Warnock"
    ]
  },
  {
    "code": "HI",
    "slug": "hawaii",
    "name": "Hawaii",
    "esName": "Hawaii",
    "isState": true,
    "capital": "Honolulu",
    "governor": "Josh Green",
    "governorParty": "Democratic",
    "senators": [
      "Mazie K. Hirono",
      "Brian Schatz"
    ]
  },
  {
    "code": "ID",
    "slug": "idaho",
    "name": "Idaho",
    "esName": "Idaho",
    "isState": true,
    "capital": "Boise",
    "governor": "Brad Little",
    "governorParty": "Republican",
    "senators": [
      "James E. Risch",
      "Mike Crapo"
    ]
  },
  {
    "code": "IL",
    "slug": "illinois",
    "name": "Illinois",
    "esName": "Illinois",
    "isState": true,
    "capital": "Springfield",
    "governor": "JB Pritzker",
    "governorParty": "Democratic",
    "senators": [
      "Richard J. Durbin",
      "Tammy Duckworth"
    ]
  },
  {
    "code": "IN",
    "slug": "indiana",
    "name": "Indiana",
    "esName": "Indiana",
    "isState": true,
    "capital": "Indianapolis",
    "governor": "Mike Braun",
    "governorParty": "Republican",
    "senators": [
      "Jim Banks",
      "Todd Young"
    ]
  },
  {
    "code": "IA",
    "slug": "iowa",
    "name": "Iowa",
    "esName": "Iowa",
    "isState": true,
    "capital": "Des Moines",
    "governor": "Kim Reynolds",
    "governorParty": "Republican",
    "senators": [
      "Joni Ernst",
      "Chuck Grassley"
    ]
  },
  {
    "code": "KS",
    "slug": "kansas",
    "name": "Kansas",
    "esName": "Kansas",
    "isState": true,
    "capital": "Topeka",
    "governor": "Laura Kelly",
    "governorParty": "Democratic",
    "senators": [
      "Roger Marshall",
      "Jerry Moran"
    ]
  },
  {
    "code": "KY",
    "slug": "kentucky",
    "name": "Kentucky",
    "esName": "Kentucky",
    "isState": true,
    "capital": "Frankfort",
    "governor": "Andy Beshear",
    "governorParty": "Democratic",
    "senators": [
      "Mitch McConnell",
      "Rand Paul"
    ]
  },
  {
    "code": "LA",
    "slug": "louisiana",
    "name": "Louisiana",
    "esName": "Louisiana",
    "isState": true,
    "capital": "Baton Rouge",
    "governor": "Jeff Landry",
    "governorParty": "Republican",
    "senators": [
      "Bill Cassidy",
      "John Kennedy"
    ]
  },
  {
    "code": "ME",
    "slug": "maine",
    "name": "Maine",
    "esName": "Maine",
    "isState": true,
    "capital": "Augusta",
    "governor": "Janet Mills",
    "governorParty": "Democratic",
    "senators": [
      "Angus S. King, Jr.",
      "Susan M. Collins"
    ]
  },
  {
    "code": "MD",
    "slug": "maryland",
    "name": "Maryland",
    "esName": "Maryland",
    "isState": true,
    "capital": "Annapolis",
    "governor": "Wes Moore",
    "governorParty": "Democratic",
    "senators": [
      "Angela D. Alsobrooks",
      "Chris Van Hollen"
    ]
  },
  {
    "code": "MA",
    "slug": "massachusetts",
    "name": "Massachusetts",
    "esName": "Massachusetts",
    "isState": true,
    "capital": "Boston",
    "governor": "Maura Healey",
    "governorParty": "Democratic",
    "senators": [
      "Elizabeth Warren",
      "Edward J. Markey"
    ]
  },
  {
    "code": "MI",
    "slug": "michigan",
    "name": "Michigan",
    "esName": "Míchigan",
    "isState": true,
    "capital": "Lansing",
    "governor": "Gretchen Whitmer",
    "governorParty": "Democratic",
    "senators": [
      "Elissa Slotkin",
      "Gary C. Peters"
    ]
  },
  {
    "code": "MN",
    "slug": "minnesota",
    "name": "Minnesota",
    "esName": "Minnesota",
    "isState": true,
    "capital": "Saint Paul",
    "governor": "Tim Walz",
    "governorParty": "Democratic",
    "senators": [
      "Amy Klobuchar",
      "Tina Smith"
    ]
  },
  {
    "code": "MS",
    "slug": "mississippi",
    "name": "Mississippi",
    "esName": "Mississippi",
    "isState": true,
    "capital": "Jackson",
    "governor": "Tate Reeves",
    "governorParty": "Republican",
    "senators": [
      "Roger F. Wicker",
      "Cindy Hyde-Smith"
    ]
  },
  {
    "code": "MO",
    "slug": "missouri",
    "name": "Missouri",
    "esName": "Missouri",
    "isState": true,
    "capital": "Jefferson City",
    "governor": "Mike Kehoe",
    "governorParty": "Republican",
    "senators": [
      "Josh Hawley",
      "Eric Schmitt"
    ]
  },
  {
    "code": "MT",
    "slug": "montana",
    "name": "Montana",
    "esName": "Montana",
    "isState": true,
    "capital": "Helena",
    "governor": "Greg Gianforte",
    "governorParty": "Republican",
    "senators": [
      "Tim Sheehy",
      "Steve Daines"
    ]
  },
  {
    "code": "NE",
    "slug": "nebraska",
    "name": "Nebraska",
    "esName": "Nebraska",
    "isState": true,
    "capital": "Lincoln",
    "governor": "Jim Pillen",
    "governorParty": "Republican",
    "senators": [
      "Deb Fischer",
      "Pete Ricketts"
    ]
  },
  {
    "code": "NV",
    "slug": "nevada",
    "name": "Nevada",
    "esName": "Nevada",
    "isState": true,
    "capital": "Carson City",
    "governor": "Joe Lombardo",
    "governorParty": "Republican",
    "senators": [
      "Jacky Rosen",
      "Catherine Cortez Masto"
    ]
  },
  {
    "code": "NH",
    "slug": "new-hampshire",
    "name": "New Hampshire",
    "esName": "Nuevo Hampshire",
    "isState": true,
    "capital": "Concord",
    "governor": "Kelly Ayotte",
    "governorParty": "Republican",
    "senators": [
      "Jeanne Shaheen",
      "Margaret Wood Hassan"
    ]
  },
  {
    "code": "NJ",
    "slug": "new-jersey",
    "name": "New Jersey",
    "esName": "Nueva Jersey",
    "isState": true,
    "capital": "Trenton",
    "governor": "Mikie Sherrill",
    "governorParty": "Democratic",
    "senators": [
      "Andy Kim",
      "Cory A. Booker"
    ]
  },
  {
    "code": "NM",
    "slug": "new-mexico",
    "name": "New Mexico",
    "esName": "Nuevo México",
    "isState": true,
    "capital": "Santa Fe",
    "governor": "Michelle Lujan Grisham",
    "governorParty": "Democratic",
    "senators": [
      "Martin Heinrich",
      "Ben Ray Luján"
    ]
  },
  {
    "code": "NY",
    "slug": "new-york",
    "name": "New York",
    "esName": "Nueva York",
    "isState": true,
    "capital": "Albany",
    "governor": "Kathy Hochul",
    "governorParty": "Democratic",
    "senators": [
      "Kirsten E. Gillibrand",
      "Charles E. Schumer"
    ]
  },
  {
    "code": "NC",
    "slug": "north-carolina",
    "name": "North Carolina",
    "esName": "Carolina del Norte",
    "isState": true,
    "capital": "Raleigh",
    "governor": "Josh Stein",
    "governorParty": "Democratic",
    "senators": [
      "Thom Tillis",
      "Ted Budd"
    ]
  },
  {
    "code": "ND",
    "slug": "north-dakota",
    "name": "North Dakota",
    "esName": "Dakota del Norte",
    "isState": true,
    "capital": "Bismarck",
    "governor": "Kelly Armstrong",
    "governorParty": "Republican",
    "senators": [
      "Kevin Cramer",
      "John Hoeven"
    ]
  },
  {
    "code": "OH",
    "slug": "ohio",
    "name": "Ohio",
    "esName": "Ohio",
    "isState": true,
    "capital": "Columbus",
    "governor": "Mike DeWine",
    "governorParty": "Republican",
    "senators": [
      "Bernie Moreno",
      "Jon Husted"
    ]
  },
  {
    "code": "OK",
    "slug": "oklahoma",
    "name": "Oklahoma",
    "esName": "Oklahoma",
    "isState": true,
    "capital": "Oklahoma City",
    "governor": "Kevin Stitt",
    "governorParty": "Republican",
    "senators": [
      "Alan Armstrong",
      "James Lankford"
    ]
  },
  {
    "code": "OR",
    "slug": "oregon",
    "name": "Oregon",
    "esName": "Oregón",
    "isState": true,
    "capital": "Salem",
    "governor": "Tina Kotek",
    "governorParty": "Democratic",
    "senators": [
      "Jeff Merkley",
      "Ron Wyden"
    ]
  },
  {
    "code": "PA",
    "slug": "pennsylvania",
    "name": "Pennsylvania",
    "esName": "Pensilvania",
    "isState": true,
    "capital": "Harrisburg",
    "governor": "Josh Shapiro",
    "governorParty": "Democratic",
    "senators": [
      "David McCormick",
      "John Fetterman"
    ]
  },
  {
    "code": "RI",
    "slug": "rhode-island",
    "name": "Rhode Island",
    "esName": "Rhode Island",
    "isState": true,
    "capital": "Providence",
    "governor": "Dan McKee",
    "governorParty": "Democratic",
    "senators": [
      "Sheldon Whitehouse",
      "Jack Reed"
    ]
  },
  {
    "code": "SC",
    "slug": "south-carolina",
    "name": "South Carolina",
    "esName": "Carolina del Sur",
    "isState": true,
    "capital": "Columbia",
    "governor": "Henry McMaster",
    "governorParty": "Republican",
    "senators": [
      "Darline Graham",
      "Tim Scott"
    ]
  },
  {
    "code": "SD",
    "slug": "south-dakota",
    "name": "South Dakota",
    "esName": "Dakota del Sur",
    "isState": true,
    "capital": "Pierre",
    "governor": "Larry Rhoden",
    "governorParty": "Republican",
    "senators": [
      "Mike Rounds",
      "John Thune"
    ]
  },
  {
    "code": "TN",
    "slug": "tennessee",
    "name": "Tennessee",
    "esName": "Tennessee",
    "isState": true,
    "capital": "Nashville",
    "governor": "Bill Lee",
    "governorParty": "Republican",
    "senators": [
      "Marsha Blackburn",
      "Bill Hagerty"
    ]
  },
  {
    "code": "TX",
    "slug": "texas",
    "name": "Texas",
    "esName": "Texas",
    "isState": true,
    "capital": "Austin",
    "governor": "Greg Abbott",
    "governorParty": "Republican",
    "senators": [
      "Ted Cruz",
      "John Cornyn"
    ]
  },
  {
    "code": "UT",
    "slug": "utah",
    "name": "Utah",
    "esName": "Utah",
    "isState": true,
    "capital": "Salt Lake City",
    "governor": "Spencer Cox",
    "governorParty": "Republican",
    "senators": [
      "John R. Curtis",
      "Mike Lee"
    ]
  },
  {
    "code": "VT",
    "slug": "vermont",
    "name": "Vermont",
    "esName": "Vermont",
    "isState": true,
    "capital": "Montpelier",
    "governor": "Phil Scott",
    "governorParty": "Republican",
    "senators": [
      "Bernard Sanders",
      "Peter Welch"
    ]
  },
  {
    "code": "VA",
    "slug": "virginia",
    "name": "Virginia",
    "esName": "Virginia",
    "isState": true,
    "capital": "Richmond",
    "governor": "Abigail Spanberger",
    "governorParty": "Democratic",
    "senators": [
      "Tim Kaine",
      "Mark R. Warner"
    ]
  },
  {
    "code": "WA",
    "slug": "washington",
    "name": "Washington",
    "esName": "Washington",
    "isState": true,
    "capital": "Olympia",
    "governor": "Bob Ferguson",
    "governorParty": "Democratic",
    "senators": [
      "Maria Cantwell",
      "Patty Murray"
    ]
  },
  {
    "code": "WV",
    "slug": "west-virginia",
    "name": "West Virginia",
    "esName": "Virginia Occidental",
    "isState": true,
    "capital": "Charleston",
    "governor": "Patrick Morrisey",
    "governorParty": "Republican",
    "senators": [
      "James C. Justice",
      "Shelley Moore Capito"
    ]
  },
  {
    "code": "WI",
    "slug": "wisconsin",
    "name": "Wisconsin",
    "esName": "Wisconsin",
    "isState": true,
    "capital": "Madison",
    "governor": "Tony Evers",
    "governorParty": "Democratic",
    "senators": [
      "Tammy Baldwin",
      "Ron Johnson"
    ]
  },
  {
    "code": "WY",
    "slug": "wyoming",
    "name": "Wyoming",
    "esName": "Wyoming",
    "isState": true,
    "capital": "Cheyenne",
    "governor": "Mark Gordon",
    "governorParty": "Republican",
    "senators": [
      "John Barrasso",
      "Cynthia M. Lummis"
    ]
  },
  {
    "code": "DC",
    "slug": "district-of-columbia",
    "name": "District of Columbia",
    "esName": "Washington D. C.",
    "isState": false,
    "capital": "",
    "governor": "D.C. has no Governor (federal district)",
    "governorParty": "",
    "senators": []
  }
];

export const TOP_BILINGUAL_STATES = ['CA', 'TX', 'FL', 'NY', 'IL', 'NJ', 'AZ', 'GA', 'WA', 'VA', 'NC', 'PA', 'MA', 'CO', 'NV', 'NM', 'MD', 'OH', 'MI', 'DC'];
