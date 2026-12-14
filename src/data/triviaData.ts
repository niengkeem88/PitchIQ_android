export type DifficultyId =
  | 'ROOKIE'
  | 'ACADEMY'
  | 'FIRST_TEAM'
  | 'CONTINENTAL'
  | 'LEGEND';

export interface DifficultyLevel {
  id: DifficultyId;
  tier: number;
  title: string;
  difficultyLabel: string;
  subtitle: string;
  basePoints: number;
}

export interface TriviaQuestion {
  id: string;
  levelId: DifficultyId;
  category: string;
  era: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  clue: string;
  matchFact: string;
}

export interface LevelProgress {
  bestScore: number;
  bestCorrect: number;
  stars: number;
}

export const PASS_THRESHOLD = 4;

export const DIFFICULTY_LEVELS: DifficultyLevel[] = [
  {
    id: 'ROOKIE',
    tier: 1,
    title: 'Rookie',
    difficultyLabel: 'Easy',
    subtitle: 'Famous clubs, World Cup icons & basics',
    basePoints: 100,
  },
  {
    id: 'ACADEMY',
    tier: 2,
    title: 'Academy',
    difficultyLabel: 'Normal',
    subtitle: 'Classic finals, golden boots & stadiums',
    basePoints: 150,
  },
  {
    id: 'FIRST_TEAM',
    tier: 3,
    title: 'First Team',
    difficultyLabel: 'Intermediate',
    subtitle: 'Tournament records & iconic milestones',
    basePoints: 200,
  },
  {
    id: 'CONTINENTAL',
    tier: 4,
    title: 'Continental',
    difficultyLabel: 'Challenging',
    subtitle: 'Champions League & South American lore',
    basePoints: 250,
  },
  {
    id: 'LEGEND',
    tier: 5,
    title: 'Legend',
    difficultyLabel: 'Hard',
    subtitle: 'Deep football history & rare match stats',
    basePoints: 350,
  },
];

export const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  // TIER 1: ROOKIE (EASY)
  {
    id: 'r1',
    levelId: 'ROOKIE',
    category: 'World Cup',
    era: '1930–2022',
    prompt: "Which national team has won the most FIFA Men's World Cup titles?",
    options: ['Germany', 'Brazil', 'Italy', 'Argentina'],
    correctIndex: 1,
    clue: 'Their famous yellow shirts are nicknamed the Seleção.',
    matchFact: 'Brazil have lifted the trophy five times: 1958, 1962, 1970, 1994, and 2002.',
  },
  {
    id: 'r2',
    levelId: 'ROOKIE',
    category: 'Laws of the Game',
    era: 'Standard Rules',
    prompt: 'How many players from one team are on the pitch at kickoff in an official 11-a-side match?',
    options: ['10', '11', '12', '9'],
    correctIndex: 1,
    clue: 'Ten outfield players plus one goalkeeper.',
    matchFact: 'IFAB Law 3 specifies a match is played by two teams, each with no more than 11 players.',
  },
  {
    id: 'r3',
    levelId: 'ROOKIE',
    category: 'Club Football',
    era: 'La Liga',
    prompt: 'Which Spanish club plays its home matches at the Santiago Bernabéu Stadium?',
    options: ['FC Barcelona', 'Atlético Madrid', 'Real Madrid', 'Sevilla FC'],
    correctIndex: 2,
    clue: 'They wear all-white home kits and are nicknamed Los Blancos.',
    matchFact: 'Opened in 1947, the stadium is named after club legend and president Santiago Bernabéu.',
  },
  {
    id: 'r4',
    levelId: 'ROOKIE',
    category: 'World Cup',
    era: '2022',
    prompt: 'Which country won the 2022 FIFA World Cup in Qatar?',
    options: ['France', 'Croatia', 'Argentina', 'Morocco'],
    correctIndex: 2,
    clue: 'They defeated France on penalties after a 3–3 thriller in Lusail.',
    matchFact: 'Argentina claimed their third star, ending a 36-year wait since 1986.',
  },
  {
    id: 'r5',
    levelId: 'ROOKIE',
    category: 'Individual Awards',
    era: '2008–2023',
    prompt: "Who holds the all-time record for the most Ballon d'Or trophies won?",
    options: ['Cristiano Ronaldo', 'Lionel Messi', 'Michel Platini', 'Johan Cruyff'],
    correctIndex: 1,
    clue: "He won his eighth Ballon d'Or in 2023.",
    matchFact: "Lionel Messi has won eight Ballon d'Or awards, three ahead of Cristiano Ronaldo's five.",
  },
  {
    id: 'r6',
    levelId: 'ROOKIE',
    category: 'Premier League',
    era: 'England',
    prompt: 'What is the nickname of Arsenal Football Club?',
    options: ['The Blues', 'The Red Devils', 'The Gunners', 'The Magpies'],
    correctIndex: 2,
    clue: 'Their crest features a prominent golden cannon.',
    matchFact: 'Arsenal were founded in 1886 by munitions workers at the Royal Arsenal in Woolwich.',
  },

  // TIER 2: ACADEMY (NORMAL)
  {
    id: 'a1',
    levelId: 'ACADEMY',
    category: 'Champions League',
    era: '1956–Present',
    prompt: 'Which club has won the most UEFA Champions League / European Cup titles?',
    options: ['AC Milan', 'Bayern Munich', 'Real Madrid', 'Liverpool'],
    correctIndex: 2,
    clue: 'They won the first five editions consecutively and their 15th in 2024.',
    matchFact: "Real Madrid have won 15 European Cups, more than double second-placed AC Milan's 7.",
  },
  {
    id: 'a2',
    levelId: 'ACADEMY',
    category: 'World Cup',
    era: '1966',
    prompt: 'Which player scored a hat-trick in the 1966 World Cup Final at Wembley?',
    options: ['Bobby Charlton', 'Geoff Hurst', 'Eusébio', 'Pelé'],
    correctIndex: 1,
    clue: 'England beat West Germany 4–2 after extra time.',
    matchFact: 'Geoff Hurst remained the only man to score a World Cup Final hat-trick until Kylian Mbappé in 2022.',
  },
  {
    id: 'a3',
    levelId: 'ACADEMY',
    category: 'Premier League',
    era: '2003–2004',
    prompt: "Which team completed the 2003–04 Premier League season unbeaten, earning the nickname 'The Invincibles'?",
    options: ['Manchester United', 'Chelsea', 'Arsenal', 'Liverpool'],
    correctIndex: 2,
    clue: 'Arsène Wenger managed them to 26 wins and 12 draws in 38 league games.',
    matchFact: 'Arsenal went 49 consecutive top-flight league matches without defeat between 2003 and 2004.',
  },
  {
    id: 'a4',
    levelId: 'ACADEMY',
    category: "Women's World Cup",
    era: '1991–2023',
    prompt: "Which nation has won the most FIFA Women's World Cup tournaments?",
    options: ['Germany', 'Norway', 'United States', 'Japan'],
    correctIndex: 2,
    clue: 'They lifted the trophy in 1991, 1999, 2015, and 2019.',
    matchFact: "The United States Women's National Team holds four World Cup titles, followed by Germany with two.",
  },
  {
    id: 'a5',
    levelId: 'ACADEMY',
    category: 'Stadiums',
    era: 'Italy',
    prompt: 'Which iconic Milan stadium is shared by both AC Milan and Inter Milan?',
    options: ['Stadio Olimpico', 'San Siro', 'Allianz Stadium', 'Stadio Maradona'],
    correctIndex: 1,
    clue: 'Its official name honors two-time World Cup winner Giuseppe Meazza.',
    matchFact: 'San Siro opened in 1926 and has hosted four European Cup / Champions League finals.',
  },
  {
    id: 'a6',
    levelId: 'ACADEMY',
    category: 'Transfers',
    era: '2017',
    prompt: "Which player's €222 million move from Barcelona to PSG in 2017 remains the world-record transfer fee?",
    options: ['Kylian Mbappé', 'Neymar Jr.', 'Philippe Coutinho', 'Ousmane Dembélé'],
    correctIndex: 1,
    clue: 'PSG triggered his full buyout clause in August 2017.',
    matchFact: "Neymar's €222m transfer more than doubled the previous world record set by Paul Pogba in 2016.",
  },

  // TIER 3: FIRST TEAM (INTERMEDIATE)
  {
    id: 'f1',
    levelId: 'FIRST_TEAM',
    category: 'World Cup',
    era: '1958',
    prompt: 'How old was Pelé when he scored twice in the 1958 World Cup Final against Sweden?',
    options: ['16', '17', '19', '20'],
    correctIndex: 1,
    clue: "He remains the youngest goalscorer in a Men's World Cup Final.",
    matchFact: 'At 17 years and 249 days old, Pelé netted a brace as Brazil won 5–2 in Solna.',
  },
  {
    id: 'f2',
    levelId: 'FIRST_TEAM',
    category: 'Champions League',
    era: '2005',
    prompt: 'Against which club did Liverpool overturn a 3–0 half-time deficit in the 2005 Istanbul final?',
    options: ['Juventus', 'Real Madrid', 'AC Milan', 'Bayern Munich'],
    correctIndex: 2,
    clue: 'Steven Gerrard, Vladimír Šmicer, and Xabi Alonso scored in a six-minute spell.',
    matchFact: 'Liverpool scored three goals between the 54th and 60th minutes before winning 3–2 on penalties.',
  },
  {
    id: 'f3',
    levelId: 'FIRST_TEAM',
    category: 'Goalscoring',
    era: '1958',
    prompt: "Who scored a record 13 goals in a single Men's FIFA World Cup tournament?",
    options: ['Gerd Müller', 'Just Fontaine', 'Ronaldo Nazário', 'Sándor Kocsis'],
    correctIndex: 1,
    clue: 'This French striker achieved the feat in just six matches in Sweden 1958.',
    matchFact: "Just Fontaine's 13 goals in 1958 has stood untouched as a single-tournament record for over 65 years.",
  },
  {
    id: 'f4',
    levelId: 'FIRST_TEAM',
    category: 'European Championship',
    era: '2004',
    prompt: 'Which underdog nation stunned hosts Portugal 1–0 to win UEFA Euro 2004?',
    options: ['Denmark', 'Czech Republic', 'Greece', 'Turkey'],
    correctIndex: 2,
    clue: 'Coached by Otto Rehhagel, Angelos Charisteas headed home the winner.',
    matchFact: 'Greece entered Euro 2004 as 150–1 outsiders and kept clean sheets in every knockout match.',
  },
  {
    id: 'f5',
    levelId: 'FIRST_TEAM',
    category: 'Premier League',
    era: '1992–2016',
    prompt: "Who is the Premier League's all-time leading goalscorer with 260 goals?",
    options: ['Wayne Rooney', 'Harry Kane', 'Alan Shearer', 'Sergio Agüero'],
    correctIndex: 2,
    clue: 'He scored for Blackburn Rovers and his boyhood club Newcastle United.',
    matchFact: 'Alan Shearer scored 112 Premier League goals for Blackburn and 148 for Newcastle United.',
  },
  {
    id: 'f6',
    levelId: 'FIRST_TEAM',
    category: 'Management',
    era: '1999 & 2009',
    prompt: 'Which club was the first English side to win the Continental Treble (League, FA Cup, Champions League)?',
    options: ['Liverpool', 'Manchester United', 'Chelsea', 'Manchester City'],
    correctIndex: 1,
    clue: 'Two stoppage-time goals at the Camp Nou sealed it in May 1999.',
    matchFact: "Sir Alex Ferguson's Manchester United beat Bayern Munich 2–1 with goals from Sheringham and Solskjær.",
  },

  // TIER 4: CONTINENTAL (CHALLENGING)
  {
    id: 'c1',
    levelId: 'CONTINENTAL',
    category: 'Champions League',
    era: '1995–2013',
    prompt: 'Who is the only player to win the UEFA Champions League with three different clubs?',
    options: ['Zlatan Ibrahimović', 'Clarence Seedorf', 'Toni Kroos', "Samuel Eto'o"],
    correctIndex: 1,
    clue: 'He won it with Ajax (1995), Real Madrid (1998), and AC Milan (2003, 2007).',
    matchFact: 'Dutch midfielder Clarence Seedorf lifted the trophy four times across three separate clubs.',
  },
  {
    id: 'c2',
    levelId: 'CONTINENTAL',
    category: 'Copa Libertadores',
    era: '1960–Present',
    prompt: 'Which Argentine club holds the all-time record with seven Copa Libertadores titles?',
    options: ['Boca Juniors', 'River Plate', 'Independiente', 'Estudiantes'],
    correctIndex: 2,
    clue: 'Nicknamed El Rojo, they won four in a row from 1972 to 1975.',
    matchFact: 'Club Atlético Independiente have won seven Libertadores finals without ever losing one.',
  },
  {
    id: 'c3',
    levelId: 'CONTINENTAL',
    category: 'Goalkeepers',
    era: '1963',
    prompt: "Who remains the only goalkeeper ever to win the Ballon d'Or?",
    options: ['Dino Zoff', 'Gianluigi Buffon', 'Lev Yashin', 'Oliver Kahn'],
    correctIndex: 2,
    clue: "Nicknamed 'The Black Spider', he starred for the Soviet Union and Dynamo Moscow.",
    matchFact: "Lev Yashin won the 1963 Ballon d'Or and is honored annually by the Yashin Trophy.",
  },
  {
    id: 'c4',
    levelId: 'CONTINENTAL',
    category: 'World Cup',
    era: '1930',
    prompt: 'Which country hosted and won the inaugural FIFA World Cup in 1930?',
    options: ['Brazil', 'Uruguay', 'Argentina', 'Italy'],
    correctIndex: 1,
    clue: 'All matches were played in Montevideo, including the final at Estadio Centenario.',
    matchFact: 'Uruguay defeated neighboring Argentina 4–2 in front of nearly 70,000 spectators.',
  },
  {
    id: 'c5',
    levelId: 'CONTINENTAL',
    category: 'Champions League',
    era: '1979–1980',
    prompt: 'Which English club has won more European Cups (2) than English top-flight league titles (1)?',
    options: ['Aston Villa', 'Nottingham Forest', 'Leeds United', 'Tottenham Hotspur'],
    correctIndex: 1,
    clue: 'Brian Clough led them to back-to-back European triumphs in 1979 and 1980.',
    matchFact: 'Nottingham Forest won the First Division in 1978, then conquered Europe in both 1979 and 1980.',
  },
  {
    id: 'c6',
    levelId: 'CONTINENTAL',
    category: 'AFCON',
    era: '1957–Present',
    prompt: 'Which nation has won the most Africa Cup of Nations (AFCON) titles?',
    options: ['Cameroon', 'Ghana', 'Egypt', 'Nigeria'],
    correctIndex: 2,
    clue: 'The Pharaohs won three consecutive titles in 2006, 2008, and 2010.',
    matchFact: "Egypt have lifted the AFCON trophy seven times, two ahead of Cameroon's five.",
  },

  // TIER 5: LEGEND (HARD)
  {
    id: 'l1',
    levelId: 'LEGEND',
    category: 'World Cup',
    era: '1974',
    prompt: 'Which country became the only national team to go unbeaten at the 1974 World Cup yet fail to reach the second round?',
    options: ['Scotland', 'Zaire', 'Australia', 'Poland'],
    correctIndex: 0,
    clue: 'They beat Zaire and drew with both Brazil and Yugoslavia, missing out on goal difference.',
    matchFact: 'Scotland bowed out with 1 win and 2 draws after Yugoslavia defeated Zaire 9–0.',
  },
  {
    id: 'l2',
    levelId: 'LEGEND',
    category: 'Managers',
    era: '1970 & 1983',
    prompt: 'Who was the first manager to win the European Cup with two different clubs?',
    options: ['Béla Guttmann', 'Ernst Happel', 'Helenio Herrera', 'Ottmar Hitzfeld'],
    correctIndex: 1,
    clue: 'This Austrian tactician triumphed with Feyenoord in 1970 and Hamburger SV in 1983.',
    matchFact: 'Ernst Happel also guided the Netherlands to the 1978 World Cup Final.',
  },
  {
    id: 'l3',
    levelId: 'LEGEND',
    category: 'Match Records',
    era: '1994',
    prompt: "Who scored five goals in a single World Cup match during Russia's 6–1 win over Cameroon in 1994?",
    options: ['Hristo Stoichkov', 'Oleg Salenko', 'Gabriel Batistuta', 'Romário'],
    correctIndex: 1,
    clue: "His five-goal haul helped him share the tournament's Golden Boot despite Russia's group exit.",
    matchFact: "Oleg Salenko's five goals against Cameroon remain the single-match men's World Cup record.",
  },
  {
    id: 'l4',
    levelId: 'LEGEND',
    category: 'Club Milestones',
    era: '1888–1889',
    prompt: 'Which club won the very first English Football League season unbeaten in 1888–89?',
    options: ['Aston Villa', 'Blackburn Rovers', 'Preston North End', 'Wanderers'],
    correctIndex: 2,
    clue: 'They also won the FA Cup that same season without conceding a single goal.',
    matchFact: 'Preston North End went 22 league games unbeaten (18 wins, 4 draws) to become the original Invincibles.',
  },
  {
    id: 'l5',
    levelId: 'LEGEND',
    category: "Super Ballon d'Or",
    era: '1989',
    prompt: "Who is the only footballer in history ever awarded France Football's Super Ballon d'Or?",
    options: ['Pelé', 'Alfredo Di Stéfano', 'Johan Cruyff', 'Franz Beckenbauer'],
    correctIndex: 1,
    clue: 'Awarded in December 1989 to honor the finest European player of the previous three decades.',
    matchFact: "Alfredo Di Stéfano won the one-off Super Ballon d'Or ahead of Johan Cruyff and Michel Platini.",
  },
  {
    id: 'l6',
    levelId: 'LEGEND',
    category: 'World Cup',
    era: '2002',
    prompt: "Which player scored the fastest goal in FIFA Men's World Cup history after just 10.8 seconds?",
    options: ['Clint Dempsey', 'Hakan Şükür', 'Václav Mašek', 'Bryan Robson'],
    correctIndex: 1,
    clue: 'It came in the 2002 third-place play-off against co-hosts South Korea.',
    matchFact: "Turkey's Hakan Şükür capitalized immediately after South Korea's kickoff in Daegu.",
  },
];

export function getQuestionsForLevel(levelId: DifficultyId): TriviaQuestion[] {
  return TRIVIA_QUESTIONS.filter((q) => q.levelId === levelId);
}
