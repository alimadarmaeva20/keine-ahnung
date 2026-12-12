import React, { useEffect, useMemo, useState } from 'react';

/* KEINE AHNUNG — учебный тренажёр немецкого языка
   Диагностика: 12 коротких вопросов; любой вопрос можно пропустить.
   Словарь: артикль хранится отдельно от существительного.
   Упражнения: разные форматы заданий.
*/

const rawWords = [
  // A1.1 — базовая лексика
  ['Name', 'имя', 'der', 'Namen', 'A1.1', 1, 'Mein Name ist Anna.'],
  ['heißen', 'называться', '', '', 'A1.1', 1, 'Ich heiße Anna.'],
  [
    'kommen',
    'приходить; быть родом',
    '',
    '',
    'A1.1',
    1,
    'Ich komme aus Russland.',
  ],
  ['wohnen', 'проживать', '', '', 'A1.1', 1, 'Ich wohne in Berlin.'],
  ['sprechen', 'говорить', '', '', 'A1.1', 1, 'Ich spreche Deutsch.'],
  [
    'Sprache',
    'язык',
    'die',
    'Sprachen',
    'A1.1',
    1,
    'Welche Sprachen sprichst du?',
  ],
  ['Beruf', 'профессия', 'der', 'Berufe', 'A1.1', 2, 'Was ist dein Beruf?'],
  ['arbeiten', 'работать', '', '', 'A1.1', 2, 'Ich arbeite im Büro.'],
  ['Familie', 'семья', 'die', 'Familien', 'A1.1', 3, 'Meine Familie ist groß.'],
  ['Vater', 'отец', 'der', 'Väter', 'A1.1', 3, 'Mein Vater arbeitet.'],
  ['Mutter', 'мать', 'die', 'Mütter', 'A1.1', 3, 'Meine Mutter ist nett.'],
  ['Bruder', 'брат', 'der', 'Brüder', 'A1.1', 3, 'Mein Bruder ist Student.'],
  [
    'Schwester',
    'сестра',
    'die',
    'Schwestern',
    'A1.1',
    3,
    'Meine Schwester ist 20 Jahre alt.',
  ],
  ['Kind', 'ребёнок', 'das', 'Kinder', 'A1.1', 3, 'Das Kind spielt.'],
  ['Tisch', 'стол', 'der', 'Tische', 'A1.1', 4, 'Der Tisch ist schön.'],
  ['Stuhl', 'стул', 'der', 'Stühle', 'A1.1', 4, 'Der Stuhl ist bequem.'],
  ['schön', 'красивый', '', '', 'A1.1', 4, 'Das Haus ist schön.'],
  ['groß', 'большой', '', '', 'A1.1', 4, 'Die Wohnung ist groß.'],
  ['klein', 'маленький', '', '', 'A1.1', 4, 'Das Zimmer ist klein.'],
  ['Büro', 'офис', 'das', 'Büros', 'A1.1', 6, 'Ich brauche ein Büro.'],
  ['brauchen', 'нуждаться', '', '', 'A1.1', 6, 'Ich brauche einen Stift.'],
  ['können', 'мочь, уметь', '', '', 'A1.1', 7, 'Ich kann Deutsch sprechen.'],
  ['Zeit', 'время', 'die', 'Zeiten', 'A1.1', 8, 'Ich habe heute keine Zeit.'],
  ['essen', 'есть, кушать', '', '', 'A1.1', 9, 'Wir essen zusammen.'],
  ['trinken', 'пить', '', '', 'A1.1', 9, 'Ich trinke Wasser.'],
  ['Wasser', 'вода', 'das', '', 'A1.1', 9, 'Das Wasser ist kalt.'],
  [
    'einsteigen',
    'садиться в транспорт',
    '',
    '',
    'A1.1',
    10,
    'Ich steige in den Bus ein.',
  ],
  [
    'aussteigen',
    'выходить из транспорта',
    '',
    '',
    'A1.1',
    10,
    'Wir steigen hier aus.',
  ],
  ['gestern', 'вчера', '', '', 'A1.1', 11, 'Gestern war ich zu Hause.'],
  ['machen', 'делать', '', '', 'A1.1', 11, 'Was hast du gemacht?'],
  ['passieren', 'происходить', '', '', 'A1.1', 12, 'Was ist passiert?'],
  [
    'Morgen',
    'утро',
    'der',
    'Morgen',
    'A1.1',
    8,
    'Am Morgen trinke ich Kaffee.',
  ],
  ['heute', 'сегодня', '', '', 'A1.1', 8, 'Heute lerne ich Deutsch.'],
  ['morgen', 'завтра', '', '', 'A1.1', 8, 'Morgen habe ich Zeit.'],
  [
    'Frühstück',
    'завтрак',
    'das',
    'Frühstücke',
    'A1.1',
    9,
    'Das Frühstück ist fertig.',
  ],
  ['kaufen', 'покупать', '', '', 'A1.1', 9, 'Ich kaufe Brot.'],
  ['Apfel', 'яблоко', 'der', 'Äpfel', 'A1.1', 9, 'Der Apfel ist rot.'],
  ['Brot', 'хлеб', 'das', 'Brote', 'A1.1', 9, 'Ich esse Brot.'],
  [
    'Arbeit',
    'работа',
    'die',
    'Arbeiten',
    'A1.1',
    2,
    'Die Arbeit beginnt um neun.',
  ],
  ['Frage', 'вопрос', 'die', 'Fragen', 'A1.1', 1, 'Ich habe eine Frage.'],
  [
    'Antwort',
    'ответ',
    'die',
    'Antworten',
    'A1.1',
    1,
    'Die Antwort ist richtig.',
  ],
  ['Mann', 'мужчина', 'der', 'Männer', 'A1.1', 3, 'Der Mann ist nett.'],
  [
    'Frau',
    'женщина; госпожа',
    'die',
    'Frauen',
    'A1.1',
    3,
    'Die Frau kommt aus Berlin.',
  ],
  ['Freund', 'друг', 'der', 'Freunde', 'A1.1', 3, 'Mein Freund heißt Paul.'],
  [
    'Freundin',
    'подруга',
    'die',
    'Freundinnen',
    'A1.1',
    3,
    'Meine Freundin lernt Deutsch.',
  ],
  ['Haus', 'дом', 'das', 'Häuser', 'A1.1', 4, 'Das Haus ist alt.'],
  ['Zimmer', 'комната', 'das', 'Zimmer', 'A1.1', 4, 'Mein Zimmer ist hell.'],
  ['Buch', 'книга', 'das', 'Bücher', 'A1.1', 5, 'Das Buch ist interessant.'],
  ['Stift', 'ручка', 'der', 'Stifte', 'A1.1', 5, 'Der Stift ist blau.'],
  ['Kaffee', 'кофе', 'der', 'Kaffees', 'A1.1', 9, 'Ich trinke Kaffee.'],
  ['Tee', 'чай', 'der', 'Tees', 'A1.1', 9, 'Möchtest du Tee?'],
  ['Milch', 'молоко', 'die', '', 'A1.1', 9, 'Die Milch ist kalt.'],
  [
    'Woche',
    'неделя',
    'die',
    'Wochen',
    'A1.1',
    8,
    'Eine Woche hat sieben Tage.',
  ],
  ['Tag', 'день', 'der', 'Tage', 'A1.1', 8, 'Heute ist ein schöner Tag.'],
  ['Uhr', 'часы; час', 'die', 'Uhren', 'A1.1', 8, 'Es ist acht Uhr.'],
  ['lernen', 'учить(ся)', '', '', 'A1.1', 1, 'Wir lernen Deutsch.'],
  ['lesen', 'читать', '', '', 'A1.1', 5, 'Ich lese ein Buch.'],
  ['schreiben', 'писать', '', '', 'A1.1', 5, 'Sie schreibt eine E-Mail.'],
  ['hören', 'слушать', '', '', 'A1.1', 1, 'Ich höre Musik.'],
  ['spielen', 'играть', '', '', 'A1.1', 3, 'Die Kinder spielen.'],
  ['leben', 'жить', '', '', 'A1.1', 3, 'Ich lebe in Deutschland.'],
  ['gut', 'хороший; хорошо', '', '', 'A1.1', 4, 'Das ist gut.'],
  ['neu', 'новый', '', '', 'A1.1', 4, 'Das Auto ist neu.'],
  ['alt', 'старый; возрастной', '', '', 'A1.1', 4, 'Wie alt bist du?'],
  // A1.2
  ['suchen', 'искать', '', '', 'A1.2', 1, 'Wir suchen das Hotel.'],
  ['Hotel', 'отель', 'das', 'Hotels', 'A1.2', 1, 'Das Hotel ist groß.'],
  ['Bahnhof', 'вокзал', 'der', 'Bahnhöfe', 'A1.2', 1, 'Der Bahnhof ist dort.'],
  [
    'finden',
    'находить; считать',
    '',
    '',
    'A1.2',
    2,
    'Wie findest du das Haus?',
  ],
  [
    'Wohnung',
    'квартира',
    'die',
    'Wohnungen',
    'A1.2',
    2,
    'Die Wohnung ist hell.',
  ],
  ['Stadt', 'город', 'die', 'Städte', 'A1.2', 3, 'Die Stadt ist schön.'],
  ['helfen', 'помогать', '', '', 'A1.2', 6, 'Kannst du mir helfen?'],
  ['geben', 'давать', '', '', 'A1.2', 6, 'Gib mir bitte das Buch.'],
  ['wollen', 'хотеть', '', '', 'A1.2', 5, 'Wir wollen nach Hause gehen.'],
  [
    'sollen',
    'следует; быть должным',
    '',
    '',
    'A1.2',
    6,
    'Du sollst mehr schlafen.',
  ],
  [
    'dürfen',
    'иметь разрешение',
    '',
    '',
    'A1.2',
    9,
    'Hier darf man nicht parken.',
  ],
  ['müssen', 'быть должным', '', '', 'A1.2', 9, 'Ich muss heute lernen.'],
  ['Kleidung', 'одежда', 'die', '', 'A1.2', 10, 'Die Kleidung ist teuer.'],
  [
    'Schuh',
    'ботинок; туфля',
    'der',
    'Schuhe',
    'A1.2',
    10,
    'Meine Schuhe sind neu.',
  ],
  ['Wetter', 'погода', 'das', '', 'A1.2', 11, 'Das Wetter ist schön.'],
  ['feiern', 'праздновать', '', '', 'A1.2', 12, 'Wir feiern heute.'],
  [
    'Party',
    'вечеринка',
    'die',
    'Partys',
    'A1.2',
    12,
    'Die Party beginnt um acht.',
  ],
  [
    'gestern Abend',
    'вчера вечером',
    '',
    '',
    'A1.2',
    11,
    'Gestern Abend war ich zu Hause.',
  ],
  ['Straße', 'улица', 'die', 'Straßen', 'A1.2', 1, 'Die Straße ist lang.'],
  ['links', 'налево; слева', '', '', 'A1.2', 1, 'Gehen Sie links.'],
  ['rechts', 'направо; справа', '', '', 'A1.2', 1, 'Die Bank ist rechts.'],
  ['geradeaus', 'прямо', '', '', 'A1.2', 1, 'Gehen Sie geradeaus.'],
  ['zeigen', 'показывать', '', '', 'A1.2', 1, 'Kannst du mir den Weg zeigen?'],
  ['teuer', 'дорогой', '', '', 'A1.2', 2, 'Das ist zu teuer.'],
  ['billig', 'дешёвый', '', '', 'A1.2', 2, 'Das Hotel ist billig.'],
  ['braun', 'коричневый', '', '', 'A1.2', 10, 'Die Tasche ist braun.'],
  ['blau', 'синий', '', '', 'A1.2', 10, 'Mein Pullover ist blau.'],
  ['tragen', 'носить', '', '', 'A1.2', 10, 'Sie trägt ein Kleid.'],
  ['anziehen', 'надевать', '', '', 'A1.2', 10, 'Ich ziehe eine Jacke an.'],
  ['aussehen', 'выглядеть', '', '', 'A1.2', 10, 'Du siehst gut aus.'],
  ['warm', 'тёплый', '', '', 'A1.2', 11, 'Heute ist es warm.'],
  ['kalt', 'холодный', '', '', 'A1.2', 11, 'Im Winter ist es kalt.'],
  ['Regen', 'дождь', 'der', '', 'A1.2', 11, 'Es gibt Regen.'],
  ['Sonne', 'солнце', 'die', 'Sonnen', 'A1.2', 11, 'Die Sonne scheint.'],
  ['krank', 'больной', '', '', 'A1.2', 6, 'Ich bin heute krank.'],
  ['Arzt', 'врач', 'der', 'Ärzte', 'A1.2', 6, 'Der Arzt hilft mir.'],
  ['Gesundheit', 'здоровье', 'die', '', 'A1.2', 6, 'Gesundheit ist wichtig.'],
  ['Kopf', 'голова', 'der', 'Köpfe', 'A1.2', 6, 'Mein Kopf tut weh.'],
  ['Bauch', 'живот', 'der', 'Bäuche', 'A1.2', 7, 'Mein Bauch tut weh.'],
  ['schnell', 'быстрый; быстро', '', '', 'A1.2', 8, 'Er läuft schnell.'],
  [
    'langsam',
    'медленный; медленно',
    '',
    '',
    'A1.2',
    8,
    'Bitte sprechen Sie langsam.',
  ],
  ['wichtig', 'важный', '', '', 'A1.2', 4, 'Das ist sehr wichtig.'],
  ['vergessen', 'забывать', '', '', 'A1.2', 4, 'Ich vergesse den Termin.'],
  ['besuchen', 'посещать', '', '', 'A1.2', 3, 'Wir besuchen unsere Oma.'],
  ['warten', 'ждать', '', '', 'A1.2', 8, 'Ich warte auf den Bus.'],
  ['beginnen', 'начинать(ся)', '', '', 'A1.2', 12, 'Der Film beginnt um acht.'],
  [
    'Ende',
    'конец',
    'das',
    'Enden',
    'A1.2',
    12,
    'Am Ende gehen wir nach Hause.',
  ],
  [
    'Geburtstag',
    'день рождения',
    'der',
    'Geburtstage',
    'A1.2',
    12,
    'Heute ist mein Geburtstag.',
  ],
  // A2.1 — дополнительная предварительная лексика
  [
    'Erfahrung',
    'опыт',
    'die',
    'Erfahrungen',
    'A2.1',
    1,
    'Ich habe viel Erfahrung.',
  ],
  [
    'Entscheidung',
    'решение',
    'die',
    'Entscheidungen',
    'A2.1',
    1,
    'Das ist eine wichtige Entscheidung.',
  ],
  [
    'vereinbaren',
    'договариваться',
    '',
    '',
    'A2.1',
    1,
    'Wir vereinbaren einen Termin.',
  ],
  [
    'Termin',
    'встреча; назначенное время',
    'der',
    'Termine',
    'A2.1',
    1,
    'Ich habe morgen einen Termin.',
  ],
  [
    'Meinung',
    'мнение',
    'die',
    'Meinungen',
    'A2.1',
    2,
    'Meiner Meinung nach ist das gut.',
  ],
  ['glauben', 'верить; полагать', '', '', 'A2.1', 2, 'Ich glaube dir.'],
  ['vielleicht', 'возможно', '', '', 'A2.1', 2, 'Vielleicht kommt er später.'],
  [
    'deshalb',
    'поэтому',
    '',
    '',
    'A2.1',
    2,
    'Ich bin müde, deshalb bleibe ich zu Hause.',
  ],
  [
    'obwohl',
    'хотя',
    '',
    '',
    'A2.1',
    2,
    'Obwohl es regnet, gehe ich spazieren.',
  ],
  [
    'während',
    'во время; пока',
    '',
    '',
    'A2.1',
    3,
    'Während ich lerne, hört er Musik.',
  ],
  [
    'Erlebnis',
    'впечатление; пережитое событие',
    'das',
    'Erlebnisse',
    'A2.1',
    3,
    'Das war ein tolles Erlebnis.',
  ],
  ['Reise', 'путешествие', 'die', 'Reisen', 'A2.1', 3, 'Die Reise war schön.'],
  [
    'Umgebung',
    'окрестности; окружение',
    'die',
    'Umgebungen',
    'A2.1',
    4,
    'Die Umgebung ist ruhig.',
  ],
  [
    'Möglichkeit',
    'возможность',
    'die',
    'Möglichkeiten',
    'A2.1',
    4,
    'Es gibt viele Möglichkeiten.',
  ],
  [
    'sich interessieren',
    'интересоваться',
    '',
    '',
    'A2.1',
    4,
    'Ich interessiere mich für Musik.',
  ],
  ['teilnehmen', 'участвовать', '', '', 'A2.1', 5, 'Ich nehme am Kurs teil.'],
  [
    'Bewerbung',
    'заявление; отклик на вакансию',
    'die',
    'Bewerbungen',
    'A2.1',
    5,
    'Ich schreibe eine Bewerbung.',
  ],
  [
    'Ausbildung',
    'профессиональное обучение',
    'die',
    'Ausbildungen',
    'A2.1',
    5,
    'Sie macht eine Ausbildung.',
  ],
  [
    'Erlaubnis',
    'разрешение',
    'die',
    'Erlaubnisse',
    'A2.1',
    6,
    'Darf ich um Erlaubnis bitten?',
  ],
  [
    'wahrscheinlich',
    'вероятно',
    '',
    '',
    'A2.1',
    6,
    'Er kommt wahrscheinlich später.',
  ],
  [
    'plötzlich',
    'внезапно',
    '',
    '',
    'A2.1',
    7,
    'Plötzlich klingelt das Telefon.',
  ],
  ['gemeinsam', 'совместно', '', '', 'A2.1', 7, 'Wir lernen gemeinsam.'],
  [
    'vergleichen',
    'сравнивать',
    '',
    '',
    'A2.1',
    8,
    'Vergleiche die beiden Bilder.',
  ],
  [
    'Unterschied',
    'различие',
    'der',
    'Unterschiede',
    'A2.1',
    8,
    'Was ist der Unterschied?',
  ],
  [
    'Vorschlag',
    'предложение',
    'der',
    'Vorschläge',
    'A2.1',
    9,
    'Ich habe einen Vorschlag.',
  ],
  ['zustimmen', 'соглашаться', '', '', 'A2.1', 9, 'Ich stimme dir zu.'],
  [
    'ablehnen',
    'отклонять; отказываться',
    '',
    '',
    'A2.1',
    9,
    'Sie lehnt das Angebot ab.',
  ],
  [
    'verabreden',
    'договариваться о встрече',
    '',
    '',
    'A2.1',
    10,
    'Wir verabreden uns für Samstag.',
  ],
  [
    'Nachricht',
    'сообщение',
    'die',
    'Nachrichten',
    'A2.1',
    10,
    'Ich schreibe eine Nachricht.',
  ],
  [
    'sich fühlen',
    'чувствовать себя',
    '',
    '',
    'A2.1',
    11,
    'Wie fühlst du dich?',
  ],
  [
    'Zukunft',
    'будущее',
    'die',
    'Zukünfte',
    'A2.1',
    12,
    'Wir sprechen über die Zukunft.',
  ],
].map((w, i) => ({
  id: 'w' + i,
  de: w[0],
  ru: w[1],
  article: w[2],
  plural: w[3],
  level: w[4],
  lesson: w[5],
  example: w[6],
  category: 'Zusätzlicher Wortschatz',
  source: 'Стартовая подборка',
}));

const grammarData = [
  {
    id: 'present',
    level: 'A1.1',
    title: 'Präsens — настоящее время',
    description: 'Спряжение правильных глаголов',
    explanation:
      'В немецком глагол изменяется по лицам. Убери окончание -en или -n, получи основу и добавь личное окончание. У некоторых глаголов есть изменения основы.',
    formula: 'Подлежащее + спрягаемый глагол на 2-м месте + остальные части',
    table: [
      ['ich', '-e', 'lerne'],
      ['du', '-st', 'lernst'],
      ['er / sie / es', '-t', 'lernt'],
      ['wir', '-en', 'lernen'],
      ['ihr', '-t', 'lernt'],
      ['sie / Sie', '-en', 'lernen'],
    ],
    examples: [
      'Ich lerne Deutsch. — Я учу немецкий.',
      'Du wohnst in Berlin. — Ты живёшь в Берлине.',
      'Wir arbeiten heute. — Мы сегодня работаем.',
    ],
    mistakes:
      'Не забывай менять окончание: ich lerne, du lernst. У глаголов на -ten/-den иногда появляется дополнительное -e-: du arbeitest.',
    compare:
      'В русском меняется окончание, и в немецком тоже. Но личные окончания нужно запоминать отдельно.',
  },
  {
    id: 'sein',
    level: 'A1.1',
    title: 'Sein und haben',
    description: 'Два важнейших неправильных глагола',
    explanation:
      'Sein означает «быть», haben — «иметь». Это неправильные глаголы, поэтому формы нужно выучить.',
    formula: 'Ich bin Studentin. / Ich habe ein Buch.',
    table: [
      ['ich', 'bin', 'habe'],
      ['du', 'bist', 'hast'],
      ['er / sie / es', 'ist', 'hat'],
      ['wir', 'sind', 'haben'],
      ['ihr', 'seid', 'habt'],
      ['sie / Sie', 'sind', 'haben'],
    ],
    examples: [
      'Ich bin 25 Jahre alt. — Мне 25 лет.',
      'Wir sind müde. — Мы устали.',
      'Ich habe einen Bruder. — У меня есть брат.',
    ],
    mistakes:
      'Возраст выражается через sein: Ich bin 20 Jahre alt, не Ich habe 20 Jahre.',
    compare: 'В немецком возраст буквально строится как «я есть 20 лет».',
  },
  {
    id: 'articles',
    level: 'A1.1',
    title: 'Artikel — определённые и неопределённые артикли',
    description: 'der, die, das · ein, eine · род и первое упоминание',
    explanation:
      'В немецком есть два типа артиклей. Определённый артикль (der, die, das) используем, когда говорим о конкретном или уже известном предмете. Неопределённый (ein, eine) — когда называем предмет впервые или имеем в виду один из многих. Артикль зависит от рода и числа существительного.',
    formula:
      'Определённый: der / die / das · Неопределённый: ein / eine · Во множественном числе ein/eine нет',
    table: [],
    examples: [
      'Das ist ein Tisch. Der Tisch ist groß. — Это стол. Стол большой.',
      'Ich habe eine Tasche. Die Tasche ist neu. — У меня есть сумка. Сумка новая.',
      'Das ist ein Kind. Das Kind spielt. — Это ребёнок. Ребёнок играет.',
    ],
    mistakes:
      'Не путай ein и eine: ein используется с мужским и средним родом, eine — с женским. Во множественном числе неопределённого артикля нет.',
    compare:
      'При первом упоминании: ein Hund. Когда уже понятно, о каком собаке речь: der Hund.',
  },
  {
    id: 'plural',
    level: 'A1.1',
    title: 'Plural — множественное число',
    description: 'Формы множественного числа',
    explanation:
      'Нет одного окончания для всех слов: встречаются -e, -er, -(e)n, -s и нулевое окончание. Иногда меняется гласная.',
    formula: 'Единственное число → множественное число',
    table: [
      ['Окончание -e', 'der Tisch → die Tische'],
      ['Окончание -er', 'das Kind → die Kinder'],
      ['Окончание -(e)n', 'die Frau → die Frauen'],
      ['Окончание -s', 'das Auto → die Autos'],
      ['Без окончания + умлаут', 'der Apfel → die Äpfel'],
    ],
    examples: [
      'Ein Buch — zwei Bücher. — Одна книга — две книги.',
      'Eine Frau — drei Frauen. — Одна женщина — три женщины.',
    ],
    mistakes:
      'Не добавляй автоматически -s. Множественное число лучше учить вместе с существительным.',
    compare: 'Во множественном числе определённый артикль всегда die.',
  },
  {
    id: 'negation',
    level: 'A1.1',
    title: 'Nicht oder kein?',
    description: 'Два способа отрицания',
    explanation:
      'Kein отрицает существительное, перед которым мог бы стоять ein или не было бы артикля. Nicht отрицает глагол, признак, обстоятельство или всё высказывание.',
    formula: 'KEIN отрицает существительное\nNICHT отрицает действие, признак или всё предложение',
    table: [
      ['KEIN + существительное', 'Ich habe kein Auto.'],
      ['NICHT + признак', 'Das ist nicht teuer.'],
      ['NICHT + действие', 'Ich komme heute nicht.'],
      ['NICHT + часть предложения', 'Ich fahre nicht nach Berlin.'],
    ],
    examples: [
      'Ich habe kein Auto. — У меня нет машины.',
      'Das ist nicht teuer. — Это недорого.',
      'Ich komme heute nicht. — Я сегодня не приду.',
    ],
    mistakes: 'Ich habe kein Auto, но Das Auto ist nicht teuer.',
    compare: 'Kein изменяется по роду, числу и падежу. Nicht не склоняется.',
  },
  {
    id: 'questions',
    level: 'A1.1',
    title: 'W-Fragen und Ja/Nein-Fragen',
    description: 'Как задавать вопросы',
    explanation:
      'В вопросе с вопросительным словом оно стоит первым, спрягаемый глагол — на втором месте. В вопросе без вопросительного слова глагол обычно первый.',
    formula: 'W-Wort + Verb + Subjekt? / Verb + Subjekt?',
    table: [
      ['Wer?', 'Кто?'],
      ['Was?', 'Что?'],
      ['Wo?', 'Где?'],
      ['Woher?', 'Откуда?'],
      ['Wie?', 'Как?'],
      ['Wann?', 'Когда?'],
      ['Warum?', 'Почему?'],
    ],
    examples: [
      'Wo wohnst du? — Где ты живёшь?',
      'Wie heißt du? — Как тебя зовут?',
      'Kommst du aus Berlin? — Ты из Берлина?',
    ],
    mistakes: 'Не говори Wo du wohnst? в обычном вопросе. Нужно Wo wohnst du?',
    compare:
      'В русском порядок слов гибкий, в немецком позиция глагола принципиальна.',
  },
  {
    id: 'possessive',
    level: 'A1.1',
    title: 'Possessivartikel',
    description: 'mein, dein, sein, ihr',
    explanation:
      'Притяжательные слова показывают принадлежность. Основа зависит от владельца, окончание — от рода, числа и падежа существительного.',
    formula: 'mein Vater · meine Mutter · mein Kind',
    table: [
      ['ich', 'mein'],
      ['du', 'dein'],
      ['er', 'sein'],
      ['sie', 'ihr'],
      ['wir', 'unser'],
      ['ihr', 'euer'],
      ['sie / Sie', 'ihr / Ihr'],
    ],
    examples: [
      'Das ist mein Bruder. — Это мой брат.',
      'Wo ist deine Tasche? — Где твоя сумка?',
      'Seine Mutter heißt Anna. — Его маму зовут Анна.',
    ],
    mistakes:
      'Sein — его, ihr — её/их. Выбирай основу по владельцу, окончание по существительному.',
    compare:
      'Окончания похожи на ein: ein Bruder, mein Bruder; eine Schwester, meine Schwester.',
  },
  {
    id: 'accusative',
    level: 'A1.1',
    title: 'Akkusativ — винительный падеж',
    description: 'Прямое дополнение',
    explanation:
      'Akkusativ часто отвечает на Wen? (кого?) и Was? (что?). Это объект, на который направлено действие.',
    formula: 'Подлежащее + глагол + объект в Akkusativ',
    table: [
      ['der →', 'den'],
      ['die →', 'die'],
      ['das →', 'das'],
      ['ein (м.р.) →', 'einen'],
      ['eine →', 'eine'],
      ['ein (ср.р.) →', 'ein'],
    ],
    examples: [
      'Ich sehe den Mann. — Я вижу мужчину.',
      'Ich kaufe einen Apfel. — Я покупаю яблоко.',
      'Sie liest das Buch. — Она читает книгу.',
    ],
    mistakes:
      'Главное заметное изменение в мужском роде: der → den, ein → einen.',
    compare:
      'Nominativ — кто делает? Akkusativ — кого/что видит, покупает, читает?',
  },
  {
    id: 'dative',
    level: 'A1.2',
    title: 'Dativ — дательный падеж',
    description: 'Кому? Чему?',
    explanation:
      'Dativ обозначает получателя действия и используется после определённых глаголов и предлогов. Вопрос — Wem?',
    formula: 'Глагол / предлог + дополнение в Dativ',
    table: [
      ['der →', 'dem'],
      ['die →', 'der'],
      ['das →', 'dem'],
      ['Plural →', 'den + -n'],
    ],
    examples: [
      'Ich helfe dem Mann. — Я помогаю мужчине.',
      'Sie gibt der Frau das Buch. — Она даёт женщине книгу.',
      'Ich spiele mit dem Kind. — Я играю с ребёнком.',
    ],
    mistakes:
      'После helfen используется Dativ: Ich helfe dir, не Ich helfe dich.',
    compare:
      'Akkusativ — Wen/Was? Dativ — Wem? Ich sehe den Mann, ich helfe dem Mann.',
  },
  {
    id: 'modal',
    level: 'A1.2',
    title: 'Modalverben — модальные глаголы',
    description: 'können, müssen, wollen, dürfen, sollen',
    explanation:
      'Модальные глаголы показывают возможность, желание, необходимость, обязанность или разрешение. Основной глагол стоит в конце в Infinitiv.',
    formula: 'Подлежащее + модальный глагол + ... + Infinitiv',
    table: [
      ['können', 'мочь, уметь'],
      ['müssen', 'быть должным'],
      ['wollen', 'хотеть'],
      ['dürfen', 'иметь разрешение'],
      ['sollen', 'следует'],
      ['möchten', 'хотел(а) бы'],
    ],
    examples: [
      'Ich kann schwimmen. — Я умею плавать.',
      'Wir müssen lernen. — Мы должны учиться.',
      'Du darfst hier sitzen. — Тебе разрешено здесь сидеть.',
    ],
    mistakes:
      'Спрягается модальный глагол, смысловой остаётся в инфинитиве в конце.',
    compare:
      'Ich lerne Deutsch — один глагол. Ich kann Deutsch lernen — модальный + инфинитив.',
  },
  {
    id: 'imperative',
    level: 'A1.2',
    title: 'Imperativ — повелительное наклонение',
    description: 'Просьбы и инструкции',
    explanation:
      'Imperativ используется для просьб, команд и инструкций. Форма зависит от того, к кому обращаемся.',
    formula: 'du: Lern! · ihr: Lernt! · Sie: Lernen Sie!',
    table: [
      ['du', 'Komm!'],
      ['ihr', 'Kommt!'],
      ['Sie', 'Kommen Sie!'],
    ],
    examples: [
      'Komm bitte! — Иди, пожалуйста!',
      'Warten Sie bitte! — Подождите, пожалуйста!',
      'Macht die Bücher auf! — Откройте книги!',
    ],
    mistakes: 'В вежливой форме Sie ставится после глагола: Kommen Sie bitte!',
    compare: 'du — один на «ты», ihr — группа, Sie — вежливое обращение.',
  },
  {
    id: 'separable',
    level: 'A1.1–A1.2',
    title: 'Trennbare Verben — отделяемые глаголы',
    description: 'Глаголы с отделяемой приставкой',
    explanation:
      'У некоторых глаголов приставка отделяется и перемещается в конец обычного главного предложения. Сам глагол спрягается.',
    formula: 'Подлежащее + спрягаемый глагол + ... + приставка',
    table: [
      ['aufstehen', 'Ich stehe früh auf.'],
      ['einkaufen', 'Wir kaufen heute ein.'],
      ['anrufen', 'Ich rufe dich an.'],
      ['einsteigen', 'Ich steige ein.'],
    ],
    examples: [
      'Ich stehe um sieben Uhr auf. — Я встаю в семь.',
      'Er ruft seine Mutter an. — Он звонит маме.',
    ],
    mistakes: 'Не забывай приставку в конце предложения.',
    compare:
      'В инфинитиве приставка пишется слитно: aufstehen; в главном предложении часто раздельно: ich stehe auf.',
  },
  {
    id: 'perfekt',
    level: 'A1.1–A1.2',
    title: 'Perfekt — прошедшее время',
    description: 'Разговорная форма прошедшего времени',
    explanation:
      'Perfekt образуется с haben или sein и Partizip II. Вспомогательный глагол спрягается на втором месте, Partizip II обычно стоит в конце.',
    formula: 'Подлежащее + haben/sein + ... + Partizip II',
    table: [
      ['machen', 'hat gemacht'],
      ['lernen', 'hat gelernt'],
      ['gehen', 'ist gegangen'],
      ['fahren', 'ist gefahren'],
      ['essen', 'hat gegessen'],
    ],
    examples: [
      'Ich habe Deutsch gelernt. — Я учил(а) немецкий.',
      'Er ist nach Hause gegangen. — Он пошёл домой.',
      'Wir haben gegessen. — Мы поели.',
    ],
    mistakes:
      'Не забывай вспомогательный глагол и не ставь Partizip II на второе место.',
    compare:
      'Многие глаголы используют haben, движение/изменение состояния часто sein; есть исключения.',
  },
  {
    id: 'prepositions',
    level: 'A1.2',
    title: 'Präpositionen — предлоги',
    description: 'Место, направление и время',
    explanation:
      'Предлоги задают отношения между словами и часто требуют определённого падежа. Учить лучше связку «предлог + падеж».',
    formula: 'mit + Dativ · für + Akkusativ · ohne + Akkusativ',
    table: [
      ['mit', 'с кем/чем + Dativ'],
      ['ohne', 'без + Akkusativ'],
      ['für', 'для + Akkusativ'],
      ['vor', 'перед; до'],
      ['nach', 'после; в направлении'],
      ['in', 'в; внутрь'],
    ],
    examples: [
      'Ich fahre mit dem Bus. — Я еду на автобусе.',
      'Das Geschenk ist für dich. — Подарок для тебя.',
      'Ich gehe ohne meinen Bruder. — Я иду без брата.',
    ],
    mistakes: 'mit всегда требует Dativ; für и ohne — Akkusativ.',
    compare:
      'У предлогов двойного управления Akkusativ часто означает направление, Dativ — местоположение.',
  },
  {
    id: 'wordorder',
    level: 'A1.1–A1.2',
    title: 'Satzbau — порядок слов',
    description: 'Позиция глагола',
    explanation:
      'В обычном повествовательном предложении спрягаемый глагол занимает вторую позицию. На первом месте может быть обстоятельство, тогда подлежащее идёт после глагола.',
    formula: 'Позиция 1 + глагол + подлежащее + остальные части',
    table: [
      ['Ich', 'lerne', 'heute Deutsch.'],
      ['Heute', 'lerne', 'ich Deutsch.'],
      ['Am Montag', 'arbeite', 'ich.'],
      ['Warum', 'lernst', 'du Deutsch?'],
    ],
    examples: [
      'Ich fahre morgen nach Berlin. — Я завтра еду в Берлин.',
      'Morgen fahre ich nach Berlin. — Завтра я еду в Берлин.',
    ],
    mistakes:
      'Если первым стоит Heute, глагол всё равно второй: Heute lerne ich.',
    compare:
      'В русском порядок слов свободнее. В немецком важно считать позиции.',
  },
  {
    id: 'dass',
    level: 'A2.1',
    title: 'Nebensatz mit dass — придаточное с dass',
    description: 'Порядок слов в придаточном',
    explanation:
      'После dass спрягаемый глагол уходит в конец придаточной части. Запятая отделяет главное предложение от придаточного.',
    formula: 'Hauptsatz, dass + ... + Verb.',
    table: [
      ['Ich glaube,', 'dass er heute kommt.'],
      ['Sie sagt,', 'dass sie müde ist.'],
    ],
    examples: [
      'Ich weiß, dass du Deutsch lernst. — Я знаю, что ты учишь немецкий.',
      'Er sagt, dass er keine Zeit hat. — Он говорит, что у него нет времени.',
    ],
    mistakes:
      'Не оставляй глагол на втором месте после dass: он должен быть в конце придаточной части.',
    compare: 'Главное: Ich bin müde. Придаточное: ..., dass ich müde bin.',
  },
  {
    id: 'comparative',
    level: 'A2.1',
    title: 'Komparativ und Superlativ',
    description: 'Сравнительная и превосходная степени',
    explanation:
      'Для сравнения часто добавляют -er и используют als. Превосходная степень образуется с am ... -sten или der/die/das ... -ste.',
    formula: 'schnell → schneller als → am schnellsten',
    table: [
      ['klein', 'kleiner', 'am kleinsten'],
      ['alt', 'älter', 'am ältesten'],
      ['gut', 'besser', 'am besten'],
      ['viel', 'mehr', 'am meisten'],
    ],
    examples: [
      'Anna ist größer als Mia. — Анна выше Мии.',
      'Das ist am besten. — Это лучше всего.',
    ],
    mistakes: 'Для сравнения обычно используется als, а nicht wie.',
    compare: 'so ... wie — такой же, как; Komparativ + als — более ... чем.',
  },
  {
    id: 'umzu',
    level: 'A2.1',
    title: 'um ... zu — цель действия',
    description: 'Как сказать «для того, чтобы…»',
    explanation: 'Конструкция um ... zu + Infinitiv показывает цель действия. Она обычно используется, когда в обеих частях предложения один и тот же исполнитель. Частица zu ставится перед инфинитивом в конце конструкции. У отделяемых глаголов zu встаёт между приставкой и корнем: einzukaufen → einzukaufen.',
    formula: 'Главное предложение, um + ... + zu + Infinitiv.',
    table: [
      ['Ich lerne Deutsch,', 'um in Deutschland zu studieren.'],
      ['Sie spart Geld,', 'um ein Auto zu kaufen.'],
      ['Er geht in den Supermarkt,', 'um Brot einzukaufen.'],
    ],
    examples: [
      'Ich mache Sport, um gesund zu bleiben. — Я занимаюсь спортом, чтобы оставаться здоровым.',
      'Wir fahren früh los, um pünktlich anzukommen. — Мы выезжаем рано, чтобы приехать вовремя.',
    ],
    mistakes: 'Не ставь zu перед спрягаемым глаголом. В конструкции um ... zu используется инфинитив в конце. Если исполнители разные, обычно нужна конструкция damit.',
    compare: 'Один и тот же исполнитель: Ich lerne viel, um die Prüfung zu bestehen. Разные исполнители: Ich erkläre es dir, damit du es verstehst.',
  },
];

const diagnosticQuestions = [
  {
    id: 'd1',
    level: 'A1.1',
    topic: 'Лексика',
    grammar: 'articles',
    kind: 'choice',
    q: 'Что означает die Familie?',
    opts: ['Работа', 'Семья', 'Квартира'],
    a: 1,
    explain: 'die Familie — семья.',
  },
  {
    id: 'd2',
    level: 'A1.1',
    topic: 'Артикли',
    grammar: 'articles',
    kind: 'choice',
    q: 'Выбери артикль: ___ Mädchen',
    opts: ['der', 'die', 'das'],
    a: 2,
    explain: 'Mädchen — средний род: das Mädchen.',
  },
  {
    id: 'd3',
    level: 'A1.1',
    topic: 'Глаголы',
    grammar: 'present',
    kind: 'choice',
    q: 'Du ___ Deutsch.',
    opts: ['lerne', 'lernen', 'lernst'],
    a: 2,
    explain: 'С du у lernen окончание -st: du lernst.',
  },
  {
    id: 'd4',
    level: 'A1.1',
    topic: 'Отрицание',
    grammar: 'negation',
    kind: 'choice',
    q: 'Ich habe ___ Auto.',
    opts: ['nicht', 'kein', 'keine'],
    a: 1,
    explain: 'Отрицается существительное Auto: kein Auto.',
  },
  {
    id: 'd5',
    level: 'A1.1',
    topic: 'Порядок слов',
    grammar: 'wordorder',
    kind: 'choice',
    q: 'Выбери правильное предложение.',
    opts: [
      'Heute ich lerne Deutsch.',
      'Heute lerne ich Deutsch.',
      'Heute Deutsch ich lerne.',
    ],
    a: 1,
    explain: 'После обстоятельства Heute глагол стоит на втором месте.',
  },
  {
    id: 'd6',
    level: 'A1.2',
    topic: 'Akkusativ',
    grammar: 'accusative',
    kind: 'choice',
    q: 'Ich sehe ___ Mann.',
    opts: ['der', 'dem', 'den'],
    a: 2,
    explain: 'Мужской род в Akkusativ: der → den.',
  },
  {
    id: 'd7',
    level: 'A1.2',
    topic: 'Dativ',
    grammar: 'dative',
    kind: 'choice',
    q: 'Ich helfe ___ Frau.',
    opts: ['die', 'der', 'den'],
    a: 1,
    explain: 'Helfen требует Dativ: der Frau.',
  },
  {
    id: 'd8',
    level: 'A1.2',
    topic: 'Модальные глаголы',
    grammar: 'modal',
    kind: 'choice',
    q: 'Ich kann Deutsch ___.',
    opts: ['sprechen', 'spreche', 'sprichst'],
    a: 0,
    explain: 'После модального глагола инфинитив уходит в конец.',
  },
  {
    id: 'd9',
    level: 'A1.2',
    topic: 'Предлоги',
    grammar: 'prepositions',
    kind: 'choice',
    q: 'Ich fahre ___ dem Bus.',
    opts: ['mit', 'ohne', 'für'],
    a: 0,
    explain: 'mit требует Dativ.',
  },
  {
    id: 'd10',
    level: 'A1.2',
    topic: 'Perfekt',
    grammar: 'perfekt',
    kind: 'choice',
    q: 'Er ___ nach Hause gegangen.',
    opts: ['hat', 'haben', 'ist'],
    a: 2,
    explain: 'Gehen в Perfekt использует sein.',
  },
  {
    id: 'd11',
    level: 'A2.1',
    topic: 'Придаточные предложения',
    grammar: 'dass',
    kind: 'choice',
    q: 'Ich weiß, dass er heute ___.',
    opts: ['kommt', 'kommen', 'komme'],
    a: 0,
    explain: 'Спрягаемый глагол стоит в конце придаточной части; здесь kommt.',
  },
  {
    id: 'd12',
    level: 'A2.1',
    topic: 'Сравнение',
    grammar: 'comparative',
    kind: 'choice',
    q: 'Anna ist größer ___ Mia.',
    opts: ['wie', 'als', 'denn'],
    a: 1,
    explain: 'После сравнительной степени используется als.',
  },
];

const exerciseBank = [
  {
    id: 'e1',
    kind: 'choice',
    topic: 'Артикли',
    grammar: 'articles',
    q: 'Выбери правильный артикль: ___ Wohnung',
    opts: ['der', 'die', 'das'],
    a: 1,
    explain: 'Wohnung — женский род: die Wohnung.',
  },
  {
    id: 'e2',
    kind: 'choice',
    topic: 'Артикли',
    grammar: 'articles',
    q: 'Выбери правильный артикль: ___ Bahnhof',
    opts: ['der', 'die', 'das'],
    a: 0,
    explain: 'Bahnhof — мужской род: der Bahnhof.',
  },
  {
    id: 'e3',
    kind: 'text',
    topic: 'Лексика',
    grammar: 'articles',
    q: 'Напиши по-немецки: «яблоко» (с артиклем).',
    a: 'der apfel',
    hint: 'Вспомни слово Apfel.',
  },
  {
    id: 'e4',
    kind: 'choice',
    topic: 'Глаголы',
    grammar: 'present',
    q: 'Wir ___ in Berlin.',
    opts: ['wohne', 'wohnt', 'wohnen'],
    a: 2,
    explain: 'С wir используется окончание -en.',
  },
  {
    id: 'e5',
    kind: 'text',
    topic: 'Глаголы',
    grammar: 'sein',
    q: 'Заполни пропуск: Ich ___ müde.',
    a: 'bin',
    hint: 'Форма sein для ich.',
  },
  {
    id: 'e6',
    kind: 'choice',
    topic: 'Отрицание',
    grammar: 'negation',
    q: 'Das ist ___ teuer.',
    opts: ['kein', 'keine', 'nicht'],
    a: 2,
    explain: 'Отрицается признак teuer, поэтому nicht.',
  },
  {
    id: 'e7',
    kind: 'choice',
    topic: 'Akkusativ',
    grammar: 'accusative',
    q: 'Ich kaufe ___ Apfel.',
    opts: ['ein', 'einen', 'einem'],
    a: 1,
    explain: 'Apfel — мужской род, Akkusativ: einen.',
  },
  {
    id: 'e8',
    kind: 'choice',
    topic: 'Dativ',
    grammar: 'dative',
    q: 'Ich spiele mit ___ Kind.',
    opts: ['das', 'dem', 'den'],
    a: 1,
    explain: 'mit + Dativ; das Kind → dem Kind.',
  },
  {
    id: 'e9',
    kind: 'choice',
    topic: 'Модальные глаголы',
    grammar: 'modal',
    q: 'Du ___ heute lernen. (должен)',
    opts: ['musst', 'musst du', 'müssen'],
    a: 0,
    explain: 'Для du: du musst; инфинитив lernen в конце.',
  },
  {
    id: 'e10',
    kind: 'choice',
    topic: 'Отделяемые глаголы',
    grammar: 'separable',
    q: 'Ich rufe meine Mutter ___.',
    opts: ['an', 'anrufen', 'rufe an'],
    a: 0,
    explain: 'Приставка an отделяется и ставится в конец.',
  },
  {
    id: 'e11',
    kind: 'choice',
    topic: 'Perfekt',
    grammar: 'perfekt',
    q: 'Ich ___ gestern viel gelernt.',
    opts: ['bin', 'habe', 'hat'],
    a: 1,
    explain: 'Lernen образует Perfekt с haben.',
  },
  {
    id: 'e12',
    kind: 'choice',
    topic: 'Предлоги',
    grammar: 'prepositions',
    q: 'Das Geschenk ist ___ dich.',
    opts: ['mit', 'für', 'nach'],
    a: 1,
    explain: 'für + Akkusativ.',
  },
  {
    id: 'e13',
    kind: 'order',
    topic: 'Порядок слов',
    grammar: 'wordorder',
    q: 'Составь предложение: «Сегодня я учу немецкий».',
    parts: ['Heute', 'lerne', 'ich', 'Deutsch.'],
    a: 'Heute lerne ich Deutsch.',
    explain: 'После Heute глагол lerne занимает вторую позицию.',
  },
  {
    id: 'e14',
    kind: 'choice',
    topic: 'Вопросы',
    grammar: 'questions',
    q: 'Как правильно спросить «Где ты живёшь?»',
    opts: ['Wo du wohnst?', 'Wo wohnst du?', 'Du wohnst wo?'],
    a: 1,
    explain: 'W-вопрос: вопросительное слово + глагол + подлежащее.',
  },
  {
    id: 'e15',
    kind: 'text',
    topic: 'Лексика',
    grammar: 'articles',
    q: 'Переведи на немецкий: «вчера».',
    a: 'gestern',
  },
  {
    id: 'e16',
    kind: 'choice',
    topic: 'Придаточные предложения',
    grammar: 'dass',
    q: 'Sie sagt, dass sie müde ___.',
    opts: ['ist', 'sein', 'bist'],
    a: 0,
    explain: 'После dass спрягаемый глагол уходит в конец.',
  },
  {
    id: 'e17',
    kind: 'choice',
    topic: 'Сравнение',
    grammar: 'comparative',
    q: 'Mein Bruder ist älter ___ ich.',
    opts: ['wie', 'als', 'so'],
    a: 1,
    explain: 'Сравнительная степень + als.',
  },
  {
    id: 'e18',
    kind: 'correct',
    topic: 'Исправление ошибок',
    grammar: 'wordorder',
    q: 'Исправь предложение: «Heute ich gehe zur Schule.»',
    a: 'Heute gehe ich zur Schule.',
    hint: 'Глагол должен быть на втором месте.',
  },
  {
    id: 'e19',
    kind: 'choice',
    topic: 'Перевод',
    grammar: 'modal',
    q: 'Как сказать «Я умею плавать»?',
    opts: [
      'Ich kann schwimmen.',
      'Ich schwimme kann.',
      'Ich können schwimmen.',
    ],
    a: 0,
    explain: 'können спрягается, schwimmen остаётся в инфинитиве в конце.',
  },
  {
    id: 'e20',
    kind: 'text',
    topic: 'Перевод',
    grammar: 'questions',
    q: 'Переведи на немецкий: «Как тебя зовут?»',
    a: 'wie heißt du',
  },
  // Дополнительные задания для регулярной практики
  {
    id: 'e21',
    kind: 'choice',
    topic: 'Артикли',
    grammar: 'articles',
    q: 'Выбери артикль: ___ Mädchen',
    opts: ['der', 'die', 'das'],
    a: 2,
    explain: 'Mädchen имеет артикль das.',
  },
  {
    id: 'e22',
    kind: 'choice',
    topic: 'Артикли',
    grammar: 'articles',
    q: 'Выбери артикль: ___ Straße',
    opts: ['der', 'die', 'das'],
    a: 1,
    explain: 'Straße — die Straße.',
  },
  {
    id: 'e23',
    kind: 'text',
    topic: 'Артикли',
    grammar: 'articles',
    q: 'Напиши с артиклем: «книга».',
    a: 'das buch',
    hint: 'Buch — среднего рода.',
  },
  {
    id: 'e24',
    kind: 'choice',
    topic: 'Артикли',
    grammar: 'articles',
    q: 'Какое множественное число у das Kind?',
    opts: ['Kinde', 'Kinder', 'Kindern'],
    a: 1,
    explain: 'Множественное число: die Kinder.',
  },
  {
    id: 'e25',
    kind: 'choice',
    topic: 'Глаголы',
    grammar: 'present',
    q: 'Er ___ aus Deutschland.',
    opts: ['kommen', 'kommt', 'kommst'],
    a: 1,
    explain: 'Для er используется окончание -t.',
  },
  {
    id: 'e26',
    kind: 'text',
    topic: 'Глаголы',
    grammar: 'present',
    q: 'Заполни: Wir ___ Deutsch. (lernen)',
    a: 'lernen',
  },
  {
    id: 'e27',
    kind: 'choice',
    topic: 'Глаголы',
    grammar: 'present',
    q: 'Ich ___ jeden Tag ein Buch.',
    opts: ['liest', 'lese', 'lesen'],
    a: 1,
    explain: 'Форма lesen для ich — lese.',
  },
  {
    id: 'e28',
    kind: 'choice',
    topic: 'Глаголы',
    grammar: 'sein',
    q: 'Выбери верную форму: Ihr ___ sehr nett.',
    opts: ['seid', 'sind', 'ist'],
    a: 0,
    explain: 'Для ihr используется seid.',
  },
  {
    id: 'e29',
    kind: 'choice',
    topic: 'Отрицание',
    grammar: 'negation',
    q: 'Ich trinke ___ Kaffee. (никакого)',
    opts: ['nicht', 'kein', 'keine'],
    a: 1,
    explain: 'Kaffee — существительное мужского рода; kein Kaffee.',
  },
  {
    id: 'e30',
    kind: 'text',
    topic: 'Отрицание',
    grammar: 'negation',
    q: 'Отрицай предложение: Ich bin müde. (впиши слово)',
    a: 'nicht',
    hint: 'Отрицаем признак.',
  },
  {
    id: 'e31',
    kind: 'choice',
    topic: 'Akkusativ',
    grammar: 'accusative',
    q: 'Sie hat ___ Bruder.',
    opts: ['ein', 'einen', 'einem'],
    a: 1,
    explain: 'Bruder — мужской род, Akkusativ: einen Bruder.',
  },
  {
    id: 'e32',
    kind: 'choice',
    topic: 'Akkusativ',
    grammar: 'accusative',
    q: 'Wir besuchen ___ Mutter.',
    opts: ['unser', 'unsere', 'unserem'],
    a: 1,
    explain: 'Mutter — женский род; Akkusativ не меняет форму женского рода.',
  },
  {
    id: 'e33',
    kind: 'text',
    topic: 'Akkusativ',
    grammar: 'accusative',
    q: 'Поставь артикль в Akkusativ: Ich sehe ___ Hund.',
    a: 'den',
    hint: 'der Hund → ...',
  },
  {
    id: 'e34',
    kind: 'choice',
    topic: 'Dativ',
    grammar: 'dative',
    q: 'Ich fahre mit ___ Freundin.',
    opts: ['meine', 'meiner', 'meinen'],
    a: 1,
    explain: 'mit требует Dativ; meine → meiner.',
  },
  {
    id: 'e35',
    kind: 'choice',
    topic: 'Dativ',
    grammar: 'dative',
    q: 'Das Buch gehört ___ Mann.',
    opts: ['dem', 'den', 'der'],
    a: 0,
    explain: 'gehören требует Dativ; der Mann → dem Mann.',
  },
  {
    id: 'e36',
    kind: 'text',
    topic: 'Dativ',
    grammar: 'dative',
    q: 'Вставь форму: Ich helfe ___ Kindern.',
    a: 'den',
    hint: 'Множественное число в Dativ.',
  },
  {
    id: 'e37',
    kind: 'choice',
    topic: 'Модальные глаголы',
    grammar: 'modal',
    q: 'Sie ___ heute nicht arbeiten. (может)',
    opts: ['kann', 'können', 'kannst'],
    a: 0,
    explain: 'Для sie (она) — kann.',
  },
  {
    id: 'e38',
    kind: 'text',
    topic: 'Модальные глаголы',
    grammar: 'modal',
    q: 'Вставь инфинитив: Ich muss Deutsch ___. (учить)',
    a: 'lernen',
  },
  {
    id: 'e39',
    kind: 'choice',
    topic: 'Модальные глаголы',
    grammar: 'modal',
    q: 'Wir ___ hier nicht rauchen. (имеем право)',
    opts: ['dürfen', 'darf', 'dürft'],
    a: 0,
    explain: 'Для wir — dürfen.',
  },
  {
    id: 'e40',
    kind: 'choice',
    topic: 'Отделяемые глаголы',
    grammar: 'separable',
    q: 'Wann ___ der Zug ___? (ankommen)',
    opts: ['kommt ... an', 'an ... kommt', 'ankommt ... —'],
    a: 0,
    explain: 'Приставка отделяется: Der Zug kommt an.',
  },
  {
    id: 'e41',
    kind: 'text',
    topic: 'Отделяемые глаголы',
    grammar: 'separable',
    q: 'Закончи: Ich stehe um sieben Uhr ___.',
    a: 'auf',
    hint: 'Глагол aufstehen.',
  },
  {
    id: 'e42',
    kind: 'choice',
    topic: 'Отделяемые глаголы',
    grammar: 'separable',
    q: 'Выбери правильный вариант.',
    opts: [
      'Ich einkaufe heute.',
      'Ich kaufe heute ein.',
      'Ich kaufe ein heute.',
    ],
    a: 1,
    explain: 'Отделяемая приставка стоит в конце.',
  },
  {
    id: 'e43',
    kind: 'choice',
    topic: 'Perfekt',
    grammar: 'perfekt',
    q: 'Wir ___ gestern ins Kino gegangen.',
    opts: ['haben', 'sind', 'seid'],
    a: 1,
    explain: 'Gehen образует Perfekt с sein.',
  },
  {
    id: 'e44',
    kind: 'text',
    topic: 'Perfekt',
    grammar: 'perfekt',
    q: 'Partizip II от machen:',
    a: 'gemacht',
  },
  {
    id: 'e45',
    kind: 'choice',
    topic: 'Perfekt',
    grammar: 'perfekt',
    q: 'Sie hat einen Brief ___.',
    opts: ['schreiben', 'geschrieben', 'schreibt'],
    a: 1,
    explain: 'Partizip II от schreiben — geschrieben.',
  },
  {
    id: 'e46',
    kind: 'choice',
    topic: 'Предлоги',
    grammar: 'prepositions',
    q: 'Ich komme ___ Montag.',
    opts: ['am', 'im', 'um'],
    a: 0,
    explain: 'Дни недели: am Montag.',
  },
  {
    id: 'e47',
    kind: 'choice',
    topic: 'Предлоги',
    grammar: 'prepositions',
    q: 'Wir fahren ___ Berlin.',
    opts: ['nach', 'mit', 'bei'],
    a: 0,
    explain: 'С городами обычно используется nach.',
  },
  {
    id: 'e48',
    kind: 'text',
    topic: 'Предлоги',
    grammar: 'prepositions',
    q: 'Вставь предлог: Ich bin ___ Hause. (дома)',
    a: 'zu',
    hint: 'Устойчивое выражение zu Hause.',
  },
  {
    id: 'e49',
    kind: 'order',
    topic: 'Порядок слов',
    grammar: 'wordorder',
    q: 'Составь предложение: «Завтра я работаю».',
    parts: ['Morgen', 'arbeite', 'ich', '.'],
    a: 'Morgen arbeite ich .',
    explain: 'Глагол занимает вторую позицию.',
  },
  {
    id: 'e50',
    kind: 'choice',
    topic: 'Порядок слов',
    grammar: 'wordorder',
    q: 'Какое предложение правильное?',
    opts: ['Am Abend ich lerne.', 'Am Abend lerne ich.', 'Am Abend lerne.'],
    a: 1,
    explain: 'После обстоятельства глагол стоит на втором месте.',
  },
  {
    id: 'e51',
    kind: 'text',
    topic: 'Вопросы',
    grammar: 'questions',
    q: 'Вставь вопросительное слово: ___ wohnst du? (где)',
    a: 'wo',
  },
  {
    id: 'e52',
    kind: 'choice',
    topic: 'Вопросы',
    grammar: 'questions',
    q: 'Выбери общий вопрос.',
    opts: [
      'Du kommst aus Berlin?',
      'Kommst du aus Berlin?',
      'Woher du kommst?',
    ],
    a: 1,
    explain: 'В вопросе без вопросительного слова глагол стоит первым.',
  },
  {
    id: 'e53',
    kind: 'choice',
    topic: 'Придаточные предложения',
    grammar: 'dass',
    q: 'Er sagt, dass er keine Zeit ___.',
    opts: ['hat', 'haben', 'hast'],
    a: 0,
    explain: 'В придаточном с dass глагол стоит в конце.',
  },
  {
    id: 'e54',
    kind: 'order',
    topic: 'Придаточные предложения',
    grammar: 'dass',
    q: 'Составь часть предложения: «что она дома»',
    parts: ['dass', 'sie', 'zu Hause', 'ist'],
    a: 'dass sie zu Hause ist',
    explain: 'После dass спрягаемый глагол ставится в конец.',
  },
  {
    id: 'e55',
    kind: 'choice',
    topic: 'Сравнение',
    grammar: 'comparative',
    q: 'Heute ist es ___ als gestern.',
    opts: ['warm', 'wärmer', 'am wärmsten'],
    a: 1,
    explain: 'Перед als используется сравнительная степень.',
  },
  {
    id: 'e56',
    kind: 'text',
    topic: 'Сравнение',
    grammar: 'comparative',
    q: 'Сравнительная степень от gut:',
    a: 'besser',
  },
  {
    id: 'e57',
    kind: 'choice',
    topic: 'Перевод',
    grammar: 'modal',
    q: 'Как сказать «Мы хотим поехать домой»?',
    opts: [
      'Wir wollen nach Hause fahren.',
      'Wir wollen fahren nach Hause.',
      'Wir will nach Hause fahren.',
    ],
    a: 0,
    explain: 'Модальный глагол спрягается, инфинитив стоит в конце.',
  },
  {
    id: 'e58',
    kind: 'text',
    topic: 'Перевод',
    grammar: 'questions',
    q: 'Переведи: «Я живу в Берлине».',
    a: 'ich wohne in berlin',
  },
  {
    id: 'e59',
    kind: 'correct',
    topic: 'Исправление ошибок',
    grammar: 'wordorder',
    q: 'Исправь: «Morgen ich gehe nach Hause.»',
    a: 'Morgen gehe ich nach Hause.',
    hint: 'Глагол должен быть на втором месте.',
  },
  {
    id: 'e60',
    kind: 'choice',
    topic: 'Исправление ошибок',
    grammar: 'wordorder',
    q: 'Найди правильный вариант.',
    opts: ['Heute ich bin müde.', 'Heute bin ich müde.', 'Heute müde bin ich.'],
    a: 1,
    explain: 'После Heute сразу идёт спрягаемый глагол.',
  },
  {
    id: 'e61', kind: 'choice', topic: 'um ... zu', grammar: 'umzu',
    q: 'Выбери правильное продолжение: Ich lerne Deutsch, um ...',
    opts: ['in Deutschland zu studieren', 'in Deutschland studiere', 'in Deutschland studieren'],
    a: 0, explain: 'После um используется zu + Infinitiv в конце конструкции.',
  },
  {
    id: 'e62', kind: 'text', topic: 'um ... zu', grammar: 'umzu',
    q: 'Закончи: Ich spare Geld, um ein Fahrrad ___.',
    a: 'zu kaufen', explain: 'Цель выражается конструкцией um ... zu + Infinitiv.',
  },
  {
    id: 'e63', kind: 'choice', topic: 'um ... zu', grammar: 'umzu',
    q: 'Где правильно стоит zu?',
    opts: ['Ich gehe in den Supermarkt, um Lebensmittel einzukaufen.', 'Ich gehe in den Supermarkt, um zu Lebensmittel einkaufen.', 'Ich gehe in den Supermarkt, um Lebensmittel einkaufen zu.'],
    a: 0, explain: 'У отделяемого глагола zu встаёт между приставкой и корнем: einzukaufen.',
  },
  {
    id: 'e64', kind: 'choice', topic: 'um ... zu', grammar: 'umzu',
    q: 'Когда обычно используем um ... zu?',
    opts: ['Когда исполнитель в обеих частях один и тот же', 'Когда исполнители всегда разные', 'Только в вопросах'],
    a: 0, explain: 'um ... zu обычно связывает цель и действие с одним исполнителем.',
  },
];

const lessonNames = {
  'A1.1': [
    'Hallo! Ich bin Nicole.',
    'Ich bin Journalistin.',
    'Das ist meine Mutter.',
    'Der Tisch ist schön!',
    'Was ist das? – Das ist ein F.',
    'Ich brauche kein Büro.',
    'Du kannst wirklich toll ...!',
    'Kein Problem. Ich habe Zeit!',
    'Ich möchte was essen.',
    'Ich steige jetzt in die U-Bahn ein.',
    'Was hast du heute gemacht?',
    'Was ist denn hier passiert?',
  ],
  'A1.2': [
    'Wir suchen das Hotel Maritim.',
    'Wie findest du Ottos Haus?',
    'In Giesing wohnt das Leben!',
    'Wir haben hier ein Problem.',
    'Wer will Popstar werden?',
    'Geben Sie ihm doch diesen Tee!',
    'Der hatte doch keinen Bauch!',
    'Komm sofort runter!',
    'Bei Rot musst du stehen, bei Grün darfst du gehen.',
    'Am besten sind seine Schuhe!',
    'Ins Wasser gefallen?',
    'Ich würde am liebsten jeden Tag feiern.',
  ],
  'A2.1': [],
};

const lessonNotes = {
  'A1.1': [
    [
      'Знакомство, имя, страна, языки',
      'Глаголы heißen, kommen, wohnen; личные местоимения; W-вопросы.',
    ],
    [
      'Профессии и работа',
      'Спряжение глаголов; вопросы и ответы о профессии; женские названия профессий.',
    ],
    [
      'Семья и личная информация',
      'Притяжательные mein/dein; sein/ihr; артикли и личные местоимения.',
    ],
    [
      'Дом и предметы',
      'Род существительных; определённый артикль der/die/das; прилагательные.',
    ],
    [
      'Вещи и покупки',
      'Неопределённый артикль ein/eine; указание на предметы; базовая лексика вещей.',
    ],
    [
      'Офис и повседневные дела',
      'Отрицание kein/nicht; глаголы и предметы повседневной жизни.',
    ],
    [
      'Способности и умения',
      'Модальный глагол können; инфинитив в конце предложения.',
    ],
    [
      'Свободное время и планы',
      'Глаголы mögen и können; выражение предпочтений и возможностей.',
    ],
    [
      'Еда и напитки',
      'Модальный глагол möchten; заказ еды; существительные и количества.',
    ],
    [
      'Транспорт и дорога',
      'Отделяемые глаголы; глаголы движения; указание направления.',
    ],
    [
      'Вчерашний день',
      'Perfekt с haben; Partizip II; рассказ о прошедших действиях.',
    ],
    [
      'События и происшествия',
      'Perfekt с haben/sein; Partizip II; описание событий.',
    ],
  ],
  'A1.2': [
    [
      'Отель и путешествия',
      'Местоположение; локальные предлоги с Dativ; описание маршрута.',
    ],
    ['Дом и мебель', 'Предлоги места; Dativ; описание квартиры и предметов.'],
    [
      'Жизнь в городе',
      'Локальная лексика; где что находится; конструкции с Dativ.',
    ],
    [
      'Проблемы и самочувствие',
      'Описание проблем; советы и просьбы; важные разговорные выражения.',
    ],
    [
      'Музыка и желания',
      'Модальный глагол wollen; планы, желания и предпочтения.',
    ],
    [
      'Советы и здоровье',
      'Глаголы с Dativ; личные местоимения в Dativ; просьбы и рекомендации.',
    ],
    [
      'Внешность и сравнение',
      'Прилагательные для описания людей; сравнение внешности и характеристик.',
    ],
    [
      'Правила и команды',
      'Повелительное наклонение; отделяемые и неотделяемые глаголы.',
    ],
    [
      'Дорога и правила движения',
      'Модальные глаголы müssen, dürfen; запреты и разрешения.',
    ],
    [
      'Одежда и покупки',
      'Сравнение предметов; прилагательные; описание одежды и предпочтений.',
    ],
    ['Случаи и впечатления', 'Perfekt; рассказ о событиях и впечатлениях.'],
    [
      'Праздники и желания',
      'Konjunktiv II с würde; выражение желаний и предпочтений.',
    ],
  ],
};

const initialState = {
  words: rawWords,
  learned: [],
  favorites: [],
  results: [],
  mistakes: [],
  completedLessons: [],
  lastPage: 'home',
};
const normalize = (v) =>
  String(v ?? '')
    .toLowerCase()
    .trim()
    .replace(/[.!?]/g, '')
    .replace(/\s+/g, ' ');
function safeLoad() {
  try {
    const s = JSON.parse(localStorage.getItem('deutschHubFull'));
    if (!s) return initialState;
    const saved = Array.isArray(s.words) ? s.words : [];
    const custom = saved.filter(
      (w) => w.custom || String(w.id || '').startsWith('custom-')
    );
    const merged = [...rawWords, ...custom];
    const seen = new Set();
    const words = merged.filter((w) => {
      const key = normalize(`${w.article || ''} ${w.de}`);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    return { ...initialState, ...s, words };
  } catch {
    return initialState;
  }
}
function App() {
  const [data, setData] = useState(safeLoad);
  const [page, setPage] = useState('home'),
    [search, setSearch] = useState(''),
    [level, setLevel] = useState('Все уровни'),
    [category, setCategory] = useState('Все слова');
  const [selectedGrammar, setSelectedGrammar] = useState(null),
    [selectedLevel, setSelectedLevel] = useState('A1.1'),
    [selectedLesson, setSelectedLesson] = useState(null),
    [programBookOpen, setProgramBookOpen] = useState(false);
  const [quiz, setQuiz] = useState([]),
    [answers, setAnswers] = useState({}),
    [quizIndex, setQuizIndex] = useState(0),
    [quizFinished, setQuizFinished] = useState(false),
    [quizMode, setQuizMode] = useState('diagnostic'),
    [quizSkipped, setQuizSkipped] = useState([]);
  const [flashIndex, setFlashIndex] = useState(0),
    [flashShow, setFlashShow] = useState(false),
    [adminOpen, setAdminOpen] = useState(false),
    [adminTab, setAdminTab] = useState('words');
  const [newWord, setNewWord] = useState({
    de: '',
    ru: '',
    article: '',
    plural: '',
    level: 'A1.1',
    lesson: '1',
    example: '',
  });
  const [newGrammar, setNewGrammar] = useState({
    title: '',
    level: 'A1.1',
    explanation: '',
    formula: '',
    examples: '',
  });
  const [exerciseFilter, setExerciseFilter] = useState('Все темы');
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    localStorage.setItem('deutschHubFull', JSON.stringify(data));
  }, [data]);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 350);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const go = (id) => {
    setPage(id);
    setSelectedGrammar(null);
    setSelectedLesson(null);
    window.scrollTo?.(0, 0);
  };
  const topics = [...new Set(exerciseBank.map((q) => q.topic))];
  const filteredWords = useMemo(
    () =>
      data.words.filter((w) => {
        const term = search.toLowerCase();
        const found = `${w.de} ${w.article} ${w.ru} ${w.example || ''}`
          .toLowerCase()
          .includes(term);
        const lev = level === 'Все уровни' || String(w.level).includes(level);
        const cat = category === 'Все слова' || w.category === category;
        const fav = category !== 'Избранное' || data.favorites.includes(w.id);
        return found && lev && cat && fav;
      }),
    [data.words, search, level, category, data.favorites]
  );
  const toggle = (field, id) =>
    setData((d) => ({
      ...d,
      [field]: d[field].includes(id)
        ? d[field].filter((x) => x !== id)
        : [...d[field], id],
    }));
  const startQuiz = (mode = 'diagnostic', topic = null) => {
    let list;
    if (mode === 'diagnostic') list = [...diagnosticQuestions];
    else {
      list = exerciseBank.filter(
        (q) => !topic || q.topic === topic || q.grammar === topic
      );
      list = list.slice().sort(() => Math.random() - 0.5);
      if (!topic) list = list.slice(0, Math.min(20, list.length));
    }
    setQuiz(list);
    setAnswers({});
    setQuizSkipped([]);
    setQuizIndex(0);
    setQuizFinished(false);
    setQuizMode(mode);
    go('test');
  };
  const current = quiz[quizIndex];
  const hasCurrentAnswer = () => {
    const a = answers[quizIndex];
    if (Array.isArray(a)) return a.length === (current?.parts?.length || 0);
    return a !== undefined && String(a).trim() !== '';
  };
  const getCorrect = (q) =>
    q.kind === 'text' || q.kind === 'correct'
      ? normalize(q.a)
      : q.kind === 'order'
      ? normalize(q.a)
      : q.a;
  const isCorrect = (q, ans) =>
    ans !== undefined &&
    ans !== '' &&
    (q.kind === 'text' || q.kind === 'correct' || q.kind === 'order'
      ? normalize(Array.isArray(ans) ? ans.join(' ') : ans) === getCorrect(q)
      : ans === q.a);
  const answerLabel = (q, ans) =>
    ans === undefined || ans === ''
      ? 'Не знаю / пропущено'
      : q.kind === 'choice'
      ? q.opts[ans]
      : Array.isArray(ans)
      ? ans.join(' ')
      : String(ans);
  const finishQuiz = () => {
    const topicResults = {},
      errors = [];
    let correct = 0,
      skipped = 0;
    quiz.forEach((q, i) => {
      const ok = isCorrect(q, answers[i]),
        skip =
          quizSkipped.includes(i) ||
          answers[i] === undefined ||
          answers[i] === '';
      if (ok) correct++;
      if (skip) skipped++;
      if (!topicResults[q.topic])
        topicResults[q.topic] = { correct: 0, total: 0, skipped: 0 };
      topicResults[q.topic].total++;
      if (ok) topicResults[q.topic].correct++;
      if (skip) topicResults[q.topic].skipped++;
      if (!ok)
        errors.push({
          question: q.q,
          topic: q.topic,
          grammar: q.grammar,
          answer: answerLabel(q, answers[i]),
          correctAnswer: q.kind === 'choice' ? q.opts[q.a] : q.a,
          skipped: skip,
          explain: q.explain || '',
        });
    });
    const result = {
      id: Date.now(),
      date: new Date().toLocaleString('ru-RU'),
      score: correct,
      total: quiz.length,
      percent: Math.round((correct / quiz.length) * 100),
      skipped,
      topics: topicResults,
      errors,
      mode: quizMode,
    };
    setData((d) => ({
      ...d,
      results: [...d.results, result],
      mistakes: [...d.mistakes, ...errors],
    }));
    setQuizFinished(true);
  };
  const addWord = () => {
    if (!newWord.de.trim() || !newWord.ru.trim()) return;
    const article = newWord.article.trim().toLowerCase();
    const de = newWord.de.trim().replace(/^(der|die|das)\s+/i, '');
    setData((d) => ({
      ...d,
      words: [
        ...d.words,
        {
          ...newWord,
          de,
          article,
          id: 'custom-' + Date.now(),
          lesson: Number(newWord.lesson) || 1,
          category: 'Unser Wortschatz',
          custom: true,
          source: 'Добавлено администратором',
        },
      ],
    }));
    setNewWord({
      de: '',
      ru: '',
      article: '',
      plural: '',
      level: 'A1.1',
      lesson: '1',
      example: '',
    });
  };
  const addGrammar = () => {
    if (!newGrammar.title.trim() || !newGrammar.explanation.trim()) return;
    grammarData.push({
      ...newGrammar,
      id: 'custom-' + Date.now(),
      description: 'Добавленная тема',
      table: [],
      examples: newGrammar.examples.split('\n').filter(Boolean),
      mistakes: '',
      compare: '',
    });
    setNewGrammar({
      title: '',
      level: 'A1.1',
      explanation: '',
      formula: '',
      examples: '',
    });
    setData((d) => ({ ...d, results: [...d.results] }));
  };
  const latest = data.results[data.results.length - 1];
  const weakTopics = latest
    ? Object.entries(latest.topics)
        .filter(([, v]) => v.correct < v.total)
        .sort((a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total)
    : [];
  const nav = [
    ['home', '⌂', 'Главная'],
    ['program', '▣', 'Программа'],
    ['vocabulary', '▤', 'Словарь'],
    ['grammar', '文', 'Грамматика'],
    ['tables', '▦', 'Таблицы'],
    ['exercises', '✎', 'Упражнения'],
    ['diagnostics', '◎', 'Диагностика'],
    ['progress', '◷', 'Мой прогресс'],
  ];
  const recommendation = (grammarId) =>
    grammarData.find((g) => g.id === grammarId);
  const renderQuestion = (q, i, review = false) => {
    const ok = isCorrect(q, answers[i]),
      skip =
        quizSkipped.includes(i) ||
        answers[i] === undefined ||
        answers[i] === '';
    return (
      <div
        className={`review-item ${
          ok ? 'review-ok' : skip ? 'review-skip' : 'review-bad'
        }`}
        key={q.id}
      >
        <div className="row">
          <b>
            {i + 1}. {q.topic}
          </b>
          <span
            className={`status ${
              ok ? 'status-ok' : skip ? 'status-skip' : 'status-bad'
            }`}
          >
            {ok ? 'Правильно' : skip ? 'Пропущено' : 'Ошибка'}
          </span>
        </div>
        <div style={{ marginTop: 8, fontWeight: 600 }}>{q.q}</div>
        <div className="review-answer">
          Твой ответ: <b>{answerLabel(q, answers[i])}</b>
        </div>
        {!ok && (
          <div className="review-correct">
            Правильный ответ: <b>{q.kind === 'choice' ? q.opts[q.a] : q.a}</b>
          </div>
        )}
        {q.explain && (
          <div className="muted" style={{ marginTop: 6 }}>
            {q.explain}
          </div>
        )}
        {review && q.grammar && (
          <button
            className="btn secondary"
            style={{ marginTop: 9 }}
            onClick={() => {
              setSelectedGrammar(q.grammar);
              go('grammar');
            }}
          >
            Изучить тему →
          </button>
        )}
      </div>
    );
  };
  return (
    <div className="dh">
      <style>{`
 @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
 *{box-sizing:border-box}body{margin:0;background:#f2f6f3;color:#263b43;font-family:'DM Sans',sans-serif}button,input,select,textarea{font:inherit}button{cursor:pointer}
 .dh{min-height:100vh;display:flex}.sidebar{width:238px;background:#f8fbf8;border-right:1px solid #dce8e2;padding:27px 16px;flex-shrink:0}.brand{font:800 25px Manrope;letter-spacing:-1.3px;margin:0 10px}.brand span{color:#789b8a}.brand-sub{font-size:10px;color:#a0a5b0;letter-spacing:1.6px;margin:5px 10px 32px}.nav-label{font-size:10px;color:#a0a5b0;font-weight:700;letter-spacing:1.5px;margin:22px 10px 9px}.nav button{width:100%;border:0;background:transparent;text-align:left;padding:12px;border-radius:10px;color:#747b89;display:flex;gap:12px;align-items:center;margin:3px 0;font-size:13px}.nav button.active{background:#e3eee6;color:#365f59;font-weight:700}.nav-icon{font-size:17px;width:20px;text-align:center}
 .main{flex:1;min-width:0;padding:35px 5%;max-width:1500px;margin:0 auto}.topline{display:flex;justify-content:space-between;align-items:center;margin-bottom:25px}.eyebrow{font-size:10px;color:#9299a8;letter-spacing:1.6px;font-weight:700}h1{font:800 29px Manrope;letter-spacing:-1px;margin:8px 0}h2{font:700 19px Manrope;margin:0 0 14px}h3{font:700 15px Manrope;margin:0 0 9px}p{line-height:1.65}.muted{color:#8e95a3;font-size:12px}
 .card{background:#fbfdfc;border:1px solid #dfe9e5;border-radius:15px;padding:21px;margin-bottom:15px}.hero{background:#354f5d;color:white;border:0;padding:30px}.hero p{color:#c3c8d8;max-width:580px}.hero .eyebrow{color:#b1bbe9}.hero h1{font-size:31px}.btn{border:0;border-radius:9px;padding:10px 15px;background:#7896a8;color:white;font-weight:600;font-size:12px}.btn.secondary{background:#e3eee8;color:#365f59}.btn.outline{background:white;color:#596172;border:1px solid #e3e6ec}.btn:disabled{opacity:.4;cursor:not-allowed}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.stat{font:800 27px Manrope;margin:5px 0}.stat-label{font-size:12px;color:#9097a5}.row{display:flex;justify-content:space-between;align-items:center;gap:12px}.exercise-topic-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:16px;padding:13px 0;border-bottom:1px solid #edf0f3}.exercise-topic-info{display:flex;flex-direction:column;align-items:flex-start;gap:5px;min-width:0}.exercise-topic-info b{line-height:1.35}.exercise-topic-info .muted{display:block;line-height:1.35;margin:0}.tag{font-size:10px;padding:5px 9px;border-radius:20px;background:#e6efeb;color:#3e665e;font-weight:700}.progress{height:7px;background:#edf0f4;border-radius:20px;overflow:hidden;margin:10px 0}.progress>div{height:100%;background:#a5bd91;border-radius:20px}.search,.field{width:100%;border:1px solid #e1e5eb;border-radius:9px;padding:11px 13px;outline:none;margin:8px 0}.search:focus,.field:focus{border-color:#8794cc}.filters{display:flex;gap:9px;flex-wrap:wrap}select{border:1px solid #e1e5eb;border-radius:9px;padding:10px;background:white;color:#525b6a}
 .word{display:flex;justify-content:space-between;align-items:center;gap:12px}.word-de{font-weight:700;font-size:15px}.word-ru{font-size:12px;color:#8e95a3;margin-top:4px}.word-actions{display:flex;gap:6px}.icon-btn{border:1px solid #e7e9ef;background:white;border-radius:8px;padding:7px 10px;color:#778091}.icon-btn.selected{color:#c18c43;background:#fff8e9}.lesson{width:100%;text-align:left;background:white;border:1px solid #e8eaf0;border-radius:11px;padding:14px;margin:6px 0;display:flex;justify-content:space-between;gap:10px;color:#282d38}.lesson:hover{border-color:#8eafa1;background:#f5faf7}.lesson small{color:#718b86}.book-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}.book-card{display:flex;align-items:center;gap:14px;text-align:left;border:1px solid #dce8e2;background:#fbfdfc;border-radius:15px;padding:19px;color:#2d4145;min-height:94px}.book-card:hover{border-color:#86a99a;background:#f4faf6}.book-mark{display:grid;place-items:center;width:42px;height:42px;border-radius:12px;background:#e4eee7;color:#557b6a;font-weight:800}.book-copy{display:flex;flex-direction:column;gap:5px;min-width:0}.book-copy b{font:700 16px Manrope}.book-copy small{font-size:11px;color:#718783}.book-arrow{margin-left:auto;color:#648a7c}.lesson-copy{display:block;min-width:0}.lesson-summary{display:block;margin-top:6px;line-height:1.45;color:#718783!important}.lesson-detail{background:#edf4f0;border:1px solid #dce9e1;border-radius:12px;padding:15px;margin:12px 0 18px}.lesson-detail p{margin:5px 0 14px;color:#4c6660;font-size:13px}.lesson-detail p:last-child{margin-bottom:0}.grammar-card{cursor:pointer}.grammar-card:hover{border-color:#9ca8d7}.table{width:100%;border-collapse:collapse;font-size:13px;margin:12px 0}.table-wrap{overflow-x:auto;border:1px solid #dce7e4;border-radius:12px;margin:12px 0;background:#f9fcfa}.table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px;margin:0}.table th{padding:11px 12px;text-align:left;background:#e4efea;color:#385c5b;font-size:11px;font-weight:700;white-space:nowrap}.table td{padding:11px 12px;border-bottom:1px solid #e8efeb;color:#344a50}.table tr:last-child td{border-bottom:0}.table td:first-child{color:#385c5b}.table tr:nth-child(even) td{background:#f2f7f4}.table.two-col td:first-child{width:42%}.example{background:#f5f6fa;padding:12px;border-radius:9px;font-size:13px;margin:8px 0}.example b{white-space:pre-line}
 .question{font:700 20px Manrope;line-height:1.5;margin:22px 0}.option{display:block;width:100%;text-align:left;background:white;border:1px solid #e2e5eb;border-radius:10px;padding:13px;margin:8px 0;color:#333}.option.chosen{border-color:#789d9a;background:#edf5f2}.option:disabled{cursor:default}.empty{padding:30px;text-align:center;color:#8e95a3}.mobile-nav{display:none}.admin-form{background:#f7f8fb;padding:15px;border-radius:12px;margin:12px 0}textarea.field{min-height:80px;resize:vertical}
 .quiz-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:22px}.review-item{border:1px solid;border-radius:11px;padding:14px;margin:10px 0;background:white}.review-ok{border-color:#9bcbb5;background:#f0faf4}.review-bad{border-color:#e5a5a5;background:#fff3f3}.review-skip{border-color:#e5d09a;background:#fffaf0}.status{font-size:10px;font-weight:700;padding:5px 9px;border-radius:20px}.status-ok{color:#24764c;background:#d9f1e3}.status-bad{color:#a73535;background:#f9dddd}.status-skip{color:#8b681e;background:#f7ebc9}.review-answer,.review-correct{font-size:12px;margin-top:7px}.review-correct{color:#24764c}.hint{background:#f5f6fa;border-radius:8px;padding:10px;color:#737b8a;font-size:12px;margin-top:10px}.type-label{font-size:10px;color:#8991a0;font-weight:700;letter-spacing:1px}
 .cell-change{background:#fff0d9!important;color:#8a4b12!important;font-weight:800;border-bottom:1px solid #f2d5a9!important}.learning-note{background:#f4f7fb;border:1px solid #e1e8f0;border-radius:12px;padding:14px 16px;margin:12px 0;color:#354b59}.learning-note p{margin:8px 0;line-height:1.55}.learning-note p:last-child{margin-bottom:0}.reference-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.reference-block{border:1px solid #dfe9e5;background:#f6faf7;border-radius:12px;padding:14px}.reference-block p{margin:8px 0;color:#42645d;font-weight:700;line-height:1.6}.reference-block small{color:#657b7a;line-height:1.6}.word-order{display:flex;flex-wrap:wrap;gap:5px;margin:12px 0}.word-order span{background:#e4eee8;border-radius:8px;padding:7px 9px;color:#365f59;font-size:11px;font-weight:700}
 /* Контраст и аккуратное выравнивание */
 .card h1,.card h2,.card h3,.card .question{color:#263b43}
 .card .muted,.muted{color:#657780}
 .eyebrow{color:#657780}
 .hero h1,.hero h2,.hero h3{color:#fff}
 .hero .eyebrow{color:#d2dfeb}
 .hero p{color:#e0e8ed}
 .field,.search,select,textarea{background:#fff!important;color:#263b43!important;color-scheme:light}
 .field::placeholder,.search::placeholder{color:#7b858b;opacity:1}
 .quiz-actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;align-items:stretch}
 .quiz-actions .btn{min-height:46px;white-space:normal}
 .quiz-actions-last{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
 .quiz-actions-last .btn:last-child{grid-column:1/-1;width:100%;min-height:52px}
 .mobile-nav{display:none}
 @media(max-width:620px){
   .quiz-actions{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
   .quiz-actions .btn{width:100%;min-height:48px;padding:11px 8px;font-size:12px}
   .quiz-actions-last{grid-template-columns:1fr}
   .quiz-actions-last .btn:last-child{grid-column:1;width:100%}
   .mobile-nav{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:center;position:fixed;bottom:8px;left:8px;right:8px;background:rgba(250,253,251,.97);border:1px solid #dce8e2;border-radius:20px;z-index:30;padding:7px 4px calc(7px + env(safe-area-inset-bottom));gap:2px;box-shadow:0 6px 24px rgba(37,61,55,.12);backdrop-filter:blur(14px)}
   .mobile-nav button{width:100%;min-width:0;min-height:48px;border:0;background:transparent;color:#60747a;font-size:8px;line-height:1.15;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:5px 1px;white-space:normal;overflow-wrap:anywhere;border-radius:13px}
   .mobile-nav button.active{color:#315e55;font-weight:800;background:#e3eee8}
   .mobile-nav span{font-size:19px;line-height:1}
   .mobile-nav button.home-nav{color:#315e55;background:#e3eee8;border-radius:13px;font-weight:800;transform:none;box-shadow:none}
   .main{padding-bottom:92px}
 }
 @media(max-width:850px){.sidebar{width:205px}.main{padding:25px 20px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:620px){.dh{display:block;padding-bottom:72px}.sidebar{display:none}.main{padding:23px 15px}.grid{grid-template-columns:1fr 1fr}.book-list{grid-template-columns:1fr}.reference-grid{grid-template-columns:1fr}.table{font-size:11px}.table th,.table td{padding:9px 7px}.hero{padding:22px}.hero h1{font-size:25px}h1{font-size:25px}.card{padding:16px}.mobile-nav{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:center;position:fixed;bottom:0;left:0;right:0;background:#f8fbf8;border-top:1px solid #dce8e2;z-index:10;padding:7px 3px calc(7px + env(safe-area-inset-bottom));gap:0}.mobile-nav button{width:100%;min-width:0;border:0;background:transparent;color:#647a80;font-size:9px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:5px 1px;white-space:nowrap}.mobile-nav button.active{color:#3d6c66;font-weight:700;background:#e6f0e9;border-radius:10px}.mobile-nav span{font-size:18px;line-height:1.1}.mobile-nav button.home-nav{color:#365f59;background:#e3eee8;border-radius:12px;font-weight:800;transform:translateY(-5px);box-shadow:0 3px 10px #365f5920}.topline{margin-bottom:18px}.filters select{flex:1}.review-item .row{align-items:flex-start}}
 /* Финальные мобильные переопределения: панель не сжимает и не накладывает подписи. */
 @media(max-width:620px){.mobile-nav{bottom:8px!important;left:8px!important;right:8px!important;border:1px solid #dce8e2!important;border-radius:20px!important;padding:7px 4px calc(7px + env(safe-area-inset-bottom))!important;gap:2px!important;box-shadow:0 6px 24px rgba(37,61,55,.12)!important}.mobile-nav button{font-size:8px!important;line-height:1.15!important;white-space:normal!important;overflow-wrap:anywhere!important;min-height:48px!important;border-radius:13px!important;gap:4px!important}.mobile-nav button.home-nav{transform:none!important;box-shadow:none!important}.mobile-nav span{font-size:19px!important;line-height:1!important}.main{padding-bottom:96px!important}}
 `}</style>
      <aside className="sidebar">
        <div className="brand">
          Keine <span>Ahnung</span>
        </div>
        <div className="brand-sub">DEUTSCH LERNEN · OHNE PANIK</div>
        <div className="nav-label">ОБУЧЕНИЕ</div>
        <nav className="nav">
          {nav.map(([id, icon, label]) => (
            <button
              key={id}
              className={page === id ? 'active' : ''}
              onClick={() => go(id)}
            >
              <span className="nav-icon">{icon}</span>
              {label}
            </button>
          ))}
        </nav>
        <div className="nav-label">ЛИЧНОЕ</div>
        <nav className="nav">
          <button onClick={() => setAdminOpen(true)}>
            <span className="nav-icon">⚙</span>Управление материалами
          </button>
        </nav>
        <div className="card" style={{ marginTop: 20 }}>
          <div className="muted">Выучено слов</div>
          <div className="stat">{data.learned.length}</div>
          <div className="progress">
            <div
              style={{
                width: `${Math.min(
                  100,
                  (data.learned.length / Math.max(data.words.length, 1)) * 100
                )}%`,
              }}
            />
          </div>
          <div className="muted">из {data.words.length}</div>
        </div>
      </aside>
      <main className="main">
        <div className="topline">
          <div>
            <div className="eyebrow">KEINE AHNUNG / DEUTSCH LERNEN</div>
            <h1>{nav.find((n) => n[0] === page)?.[2] || 'Keine Ahnung'}</h1>
          </div>
          <span className="tag">A1 — A2</span>
        </div>
        {page === 'home' && (
          <>
            <div className="card hero">
              <div className="eyebrow">WILLKOMMEN ZURÜCK!</div>
              <h1>Продолжим учить немецкий?</h1>
              <p>
                Повторяй слова, разбирай грамматику, проходи упражнения и находи
                темы, которые стоит подтянуть.
              </p>
              <button
                className="btn"
                style={{ background: 'white', color: '#343b59' }}
                onClick={() => go('diagnostics')}
              >
                Проверить знания →
              </button>
            </div>
            <div className="grid">
              <div className="card">
                <div className="stat">{data.learned.length}</div>
                <div className="stat-label">Выучено слов</div>
              </div>
              <div className="card">
                <div className="stat">{data.results.length}</div>
                <div className="stat-label">Пройдено тестов</div>
              </div>
              <div className="card">
                <div className="stat">
                  {latest ? latest.percent + '%' : '—'}
                </div>
                <div className="stat-label">Последний результат</div>
              </div>
            </div>
            <div className="card">
              <div className="row">
                <h2>Продолжить обучение</h2>
                <button className="btn secondary" onClick={() => go('program')}>
                  Программа
                </button>
              </div>
              <div className="grid" style={{ marginTop: 15 }}>
                {nav.slice(2, 6).map(([id, icon, label]) => (
                  <button className="lesson" key={id} onClick={() => go(id)}>
                    <b>
                      {icon} {label}
                    </b>
                    <span>→</span>
                  </button>
                ))}
              </div>
            </div>
            {latest && (
              <div className="card">
                <h2>Последняя диагностика</h2>
                <div className="stat">
                  {latest.score} / {latest.total}
                </div>
                <p className="muted">{latest.date}</p>
                <button
                  className="btn secondary"
                  onClick={() => go('progress')}
                >
                  Посмотреть результаты
                </button>
              </div>
            )}
            {weakTopics.length > 0 && (
              <div className="card">
                <h2>Что стоит повторить</h2>
                {weakTopics.slice(0, 4).map(([t, v]) => (
                  <div className="row" key={t} style={{ margin: '12px 0' }}>
                    <span>{t}</span>
                    <button
                      className="btn secondary"
                      onClick={() => startQuiz('practice', t)}
                    >
                      Тренировать
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
        {page === 'program' && (
          <>
            <p className="muted">
              Выбери учебник, чтобы открыть список его уроков и содержание.
            </p>
            {!programBookOpen ? (
              <div className="book-list">
                {['A1.1', 'A1.2', 'A2.1'].map((l, i) => (
                  <button
                    className="book-card"
                    key={l}
                    onClick={() => {
                      setSelectedLevel(l);
                      setSelectedLesson(null);
                      setProgramBookOpen(true);
                    }}
                  >
                    <span className="book-mark">{['01', '02', '03'][i]}</span>
                    <span className="book-copy">
                      <b>Menschen {l}</b>
                      <small>
                        {i === 2
                          ? 'Содержание предварительное'
                          : '12 уроков · Kursbuch и Arbeitsbuch'}
                      </small>
                    </span>
                    <span className="book-arrow">→</span>
                  </button>
                ))}
              </div>
            ) : (
              <>
                <button
                  className="btn secondary"
                  onClick={() => {
                    setProgramBookOpen(false);
                    setSelectedLesson(null);
                  }}
                >
                  ← Все учебники
                </button>
                <div className="card" style={{ marginTop: 14 }}>
                  <div className="eyebrow">УЧЕБНИК</div>
                  <h2>Menschen {selectedLevel}</h2>
                  {selectedLevel === 'A2.1' && (
                    <p className="muted">
                      Предварительная структура. Уточним после сверки с
                      Kursbuch.
                    </p>
                  )}
                  {lessonNames[selectedLevel].length ? (
                    lessonNames[selectedLevel].map((name, i) => (
                      <button
                        className="lesson"
                        key={name}
                        onClick={() => setSelectedLesson(i)}
                      >
                        <span className="lesson-copy">
                          <small>LEKTION {i + 1}</small>
                          <br />
                          <b>{name}</b>
                          <small className="lesson-summary">
                            {(
                              lessonNotes[selectedLevel]?.[i] || [
                                'Тематическая лексика',
                                'Грамматические конструкции урока',
                              ]
                            ).join(' · ')}
                          </small>
                        </span>
                        <span>→</span>
                      </button>
                    ))
                  ) : (
                    <div className="empty">
                      Содержание уроков A2.1 добавим по мере наполнения
                      программы.
                    </div>
                  )}
                </div>
                {selectedLesson !== null && (
                  <div className="card">
                    <button
                      className="btn secondary"
                      onClick={() => setSelectedLesson(null)}
                    >
                      ← К урокам
                    </button>
                    <h2 style={{ marginTop: 20 }}>
                      {lessonNames[selectedLevel][selectedLesson]}
                    </h2>
                    <p className="muted">В этом уроке:</p>
                    <div className="lesson-detail">
                      <b>Грамматика</b>
                      <p>
                        {lessonNotes[selectedLevel]?.[selectedLesson]?.[1] ||
                          'Основные грамматические конструкции урока.'}
                      </p>
                      <b>Лексика и темы</b>
                      <p>
                        {lessonNotes[selectedLevel]?.[selectedLesson]?.[0] ||
                          'Тематические слова и выражения урока.'}
                      </p>
                    </div>
                    <p className="muted">Выбери раздел для повторения.</p>
                    {[
                      'Wortschatz — Словарь',
                      'Grammatik — Грамматика',
                      'Übungen — Упражнения',
                      'Hören — Аудирование',
                      'Lesen — Чтение',
                      'Schreiben — Письмо',
                    ].map((x, i) => (
                      <button
                        className="lesson"
                        key={x}
                        onClick={() =>
                          go(
                            i === 0
                              ? 'vocabulary'
                              : i === 1
                              ? 'grammar'
                              : 'exercises'
                          )
                        }
                      >
                        <b>{x}</b>
                        <span>→</span>
                      </button>
                    ))}
                    <button
                      className="btn"
                      onClick={() =>
                        setData((d) => ({
                          ...d,
                          completedLessons: [
                            ...new Set([
                              ...d.completedLessons,
                              selectedLevel + '-' + selectedLesson,
                            ]),
                          ],
                        }))
                      }
                    >
                      Отметить урок пройденным
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
        {page === 'vocabulary' && (
          <>
            <p className="muted">
              Поиск, фильтрация, избранное, карточки и запоминание слов.
            </p>
            <div className="card">
              <input
                className="search"
                placeholder="Поиск на немецком или русском..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="filters">
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                >
                  <option>Все уровни</option>
                  <option>A1.1</option>
                  <option>A1.2</option>
                  <option>A2.1</option>
                </select>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>Все слова</option>
                  <option>Unser Wortschatz</option>
                  <option>Zusätzlicher Wortschatz</option>
                  <option>Избранное</option>
                </select>
                <button
                  className="btn"
                  onClick={() => {
                    setFlashIndex(0);
                    setFlashShow(false);
                    go('flashcards');
                  }}
                >
                  Карточки →
                </button>
              </div>
            </div>
            <div className="row" style={{ margin: '18px 0' }}>
              <h2>Словарь ({filteredWords.length})</h2>
              <span className="muted">Выучено: {data.learned.length}</span>
            </div>
            {filteredWords.map((w) => (
              <div className="card word" key={w.id}>
                <div style={{ minWidth: 0 }}>
                  <div className="word-de">
                    {w.article ? `${w.article} ` : ''}
                    {w.de.replace(/^(der|die|das)\s+/i, '')}
                  </div>
                  <div className="word-ru">
                    {w.ru}
                    {w.plural ? ` · мн.ч. ${w.plural}` : ''}
                  </div>
                  {w.example && (
                    <div className="muted" style={{ marginTop: 8 }}>
                      {w.example}
                    </div>
                  )}
                  <div style={{ marginTop: 8 }}>
                    <span className="tag">{w.level}</span>{' '}
                    <span className="muted">Урок {w.lesson}</span>{' '}
                    <span className="muted">· {w.category}</span>
                  </div>
                </div>
                <div className="word-actions">
                  <button
                    className={`icon-btn ${
                      data.favorites.includes(w.id) ? 'selected' : ''
                    }`}
                    onClick={() => toggle('favorites', w.id)}
                  >
                    ★
                  </button>
                  <button
                    className={`icon-btn ${
                      data.learned.includes(w.id) ? 'selected' : ''
                    }`}
                    onClick={() => toggle('learned', w.id)}
                  >
                    {data.learned.includes(w.id) ? '✓' : '○'}
                  </button>
                </div>
              </div>
            ))}
            <p className="muted">
              Это расширенная стартовая подборка. Она не является полным
              официальным Lernwortschatz Menschen; A2.1 пока предварительный и
              будет уточнён по Kursbuch.
            </p>
          </>
        )}
        {page === 'flashcards' && (
          <div className="card">
            <div className="row">
              <span className="tag">КАРТОЧКИ</span>
              <span className="muted">
                {Math.min(flashIndex + 1, data.words.length)} /{' '}
                {data.words.length}
              </span>
            </div>
            {data.words.length > 0 && (
              <button
                className="card"
                style={{
                  width: '100%',
                  minHeight: 220,
                  textAlign: 'center',
                  marginTop: 20,
                  border: '1px solid #e8eaf0',
                }}
                onClick={() => setFlashShow(!flashShow)}
              >
                <div className="eyebrow">
                  {flashShow ? 'ПЕРЕВОД' : 'НЕМЕЦКОЕ СЛОВО'}
                </div>
                <div className="stat" style={{ fontSize: 30, marginTop: 25 }}>
                  {flashShow
                    ? data.words[flashIndex % data.words.length].ru
                    : `${
                        data.words[flashIndex % data.words.length].article
                          ? data.words[flashIndex % data.words.length].article +
                            ' '
                          : ''
                      }${data.words[flashIndex % data.words.length].de.replace(
                        /^(der|die|das)\s+/i,
                        ''
                      )}`}
                </div>
                <p className="muted">Нажми, чтобы перевернуть карточку</p>
              </button>
            )}
            <div className="row">
              <button
                className="btn secondary"
                onClick={() => {
                  setFlashIndex((i) => Math.max(0, i - 1));
                  setFlashShow(false);
                }}
              >
                ← Назад
              </button>
              <button
                className="btn"
                onClick={() => {
                  setFlashIndex((i) => (i + 1) % data.words.length);
                  setFlashShow(false);
                }}
              >
                Следующее →
              </button>
            </div>
            <button
              className="btn secondary"
              style={{ marginTop: 15 }}
              onClick={() =>
                toggle('learned', data.words[flashIndex % data.words.length].id)
              }
            >
              Отметить слово выученным
            </button>
          </div>
        )}
        {page === 'tables' && (
          <>
            <p className="muted">
              Краткий справочник: формы собраны вместе, чтобы можно было
              сравнивать их между собой.
            </p>
            <div className="card">
              <div className="eyebrow">ARTIKEL · A1</div>
              <h2>Определённые артикли</h2>
              <p className="muted">
                der, die, das — конкретный предмет или уже известный
                собеседникам.
              </p>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Падеж</th>
                      <th>Мужской</th>
                      <th>Женский</th>
                      <th>Средний</th>
                      <th>Мн. число</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <b>Nominativ</b>
                      </td>
                      <td>der</td>
                      <td>die</td>
                      <td>das</td>
                      <td>die</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Akkusativ</b>
                      </td>
                      <td className="cell-change">den</td>
                      <td>die</td>
                      <td>das</td>
                      <td>die</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Dativ</b>
                      </td>
                      <td className="cell-change">dem</td>
                      <td className="cell-change">der</td>
                      <td className="cell-change">dem</td>
                      <td className="cell-change">den (+n)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="hint">
                Запомни: в Akkusativ заметно меняется прежде всего мужской род.
                В Dativ меняются все три рода, а во множественном числе часто
                добавляется -n к существительному.
              </div>
            </div>
            <div className="card">
              <div className="eyebrow">ARTIKEL · A1</div>
              <h2>Неопределённые артикли</h2>
              <p className="muted">
                ein, eine — один из предметов, упоминается впервые. Во
                множественном числе формы ein нет.
              </p>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Падеж</th>
                      <th>Мужской</th>
                      <th>Женский</th>
                      <th>Средний</th>
                      <th>Мн. число</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <b>Nominativ</b>
                      </td>
                      <td>ein</td>
                      <td>eine</td>
                      <td>ein</td>
                      <td>—</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Akkusativ</b>
                      </td>
                      <td className="cell-change">einen</td>
                      <td>eine</td>
                      <td>ein</td>
                      <td>—</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Dativ</b>
                      </td>
                      <td className="cell-change">einem</td>
                      <td className="cell-change">einer</td>
                      <td className="cell-change">einem</td>
                      <td>—</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card">
              <div className="eyebrow">PRONOMEN · A1</div>
              <h2>Личные местоимения по падежам</h2>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Кто?</th>
                      <th>Nominativ</th>
                      <th>Akkusativ</th>
                      <th>Dativ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['ich', 'ich', 'mich', 'mir'],
                      ['du', 'du', 'dich', 'dir'],
                      ['er', 'er', 'ihn', 'ihm'],
                      ['sie (она)', 'sie', 'sie', 'ihr'],
                      ['es', 'es', 'es', 'ihm'],
                      ['wir', 'wir', 'uns', 'uns'],
                      ['ihr', 'ihr', 'euch', 'euch'],
                      ['sie (они)', 'sie', 'sie', 'ihnen'],
                      ['Sie (вежл.)', 'Sie', 'Sie', 'Ihnen'],
                    ].map((r) => (
                      <tr key={r[0]}>
                        {r.map((v, i) => (
                          <td key={i}>{i === 0 ? <b>{v}</b> : v}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card">
              <div className="eyebrow">PRÄPOSITIONEN · A1</div>
              <h2>Предлоги и падежи</h2>
              <div className="reference-grid">
                <div className="reference-block">
                  <b>Akkusativ</b>
                  <p>durch · für · gegen · ohne · um</p>
                  <small>
                    Ich kaufe ein Geschenk <b>für meinen Bruder</b>.
                  </small>
                </div>
                <div className="reference-block">
                  <b>Dativ</b>
                  <p>aus · bei · mit · nach · seit · von · zu</p>
                  <small>
                    Ich fahre <b>mit dem Bus</b>.
                  </small>
                </div>
                <div className="reference-block">
                  <b>Wechselpräpositionen</b>
                  <p>
                    an · auf · hinter · in · neben · über · unter · vor ·
                    zwischen
                  </p>
                  <small>Wo? — Dativ · Wohin? — Akkusativ</small>
                </div>
              </div>
              <div className="hint">
                Ich bin <b>in der Schule</b> (где? Dativ). Ich gehe{' '}
                <b>in die Schule</b> (куда? Akkusativ).
              </div>
            </div>
            <div className="card">
              <div className="eyebrow">SATZBAU · A1</div>
              <h2>Порядок слов</h2>
              <div className="reference-grid">
                <div className="reference-block">
                  <b>Обычное предложение</b>
                  <div className="word-order">
                    <span>Подлежащее</span>
                    <span>Глагол</span>
                    <span>Остальное</span>
                  </div>
                  <small>
                    Ich <b>lerne</b> heute Deutsch.
                  </small>
                </div>
                <div className="reference-block">
                  <b>Если первым стоит обстоятельство</b>
                  <div className="word-order">
                    <span>Обстоятельство</span>
                    <span>Глагол</span>
                    <span>Подлежащее</span>
                  </div>
                  <small>
                    Heute <b>lerne</b> ich Deutsch.
                  </small>
                </div>
                <div className="reference-block">
                  <b>Придаточное с dass</b>
                  <div className="word-order">
                    <span>dass</span>
                    <span>Подлежащее</span>
                    <span>... глагол</span>
                  </div>
                  <small>
                    ..., dass ich Deutsch <b>lerne</b>.
                  </small>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="eyebrow">VERBEN · A1</div>
              <h2>Präsens: окончания правильных глаголов</h2>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Местоимение</th>
                      <th>Окончание</th>
                      <th>lernen</th>
                      <th>machen</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['ich', '-e', 'lerne', 'mache'],
                      ['du', '-st', 'lernst', 'machst'],
                      ['er / sie / es', '-t', 'lernt', 'macht'],
                      ['wir', '-en', 'lernen', 'machen'],
                      ['ihr', '-t', 'lernt', 'macht'],
                      ['sie / Sie', '-en', 'lernen', 'machen'],
                    ].map((r) => (
                      <tr key={r[0]}>
                        {r.map((v, i) => (
                          <td key={i}>{i === 0 ? <b>{v}</b> : v}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
        {page === 'grammar' &&
          (selectedGrammar === null ? (
            <>
              <p className="muted">
                Грамматические темы с объяснениями, таблицами, примерами и
                типичными ошибками.
              </p>
              <div className="filters" style={{ marginBottom: 15 }}>
                {['Все уровни', 'A1.1', 'A1.2', 'A2.1'].map((x) => (
                  <button
                    className={`btn ${level === x ? '' : 'secondary'}`}
                    key={x}
                    onClick={() => setLevel(x)}
                  >
                    {x}
                  </button>
                ))}
              </div>
              {grammarData
                .filter(
                  (g) => level === 'Все уровни' || g.level.includes(level)
                )
                .map((g) => (
                  <div
                    className="card grammar-card"
                    key={g.id}
                    onClick={() => setSelectedGrammar(g.id)}
                  >
                    <div className="row">
                      <h3>{g.title}</h3>
                      <span className="tag">{g.level}</span>
                    </div>
                    <p className="muted">{g.description}</p>
                    <span className="muted">Открыть тему →</span>
                  </div>
                ))}
            </>
          ) : (
            (() => {
              const g = grammarData.find((x) => x.id === selectedGrammar);
              if (!g) return null;
              return (
                <div className="card">
                  <button
                    className="btn secondary"
                    onClick={() => setSelectedGrammar(null)}
                  >
                    ← Ко всем темам
                  </button>
                  <div style={{ marginTop: 20 }}>
                    <span className="tag">{g.level}</span>
                  </div>
                  <h2 style={{ marginTop: 14 }}>{g.title}</h2>
                  <p>{g.explanation}</p>
                  {g.id !== 'articles' && (
                    <>
                      <h3>Главная идея</h3>
                      <div className="example">
                        <b>{g.formula}</b>
                      </div>
                    </>
                  )}
                  {g.id === 'articles' && (
                    <>
                      <h3>Два типа артиклей в Nominativ</h3>
                      <p className="muted">
                        Сначала запомни базовые формы — они показывают род
                        существительного.
                      </p>
                      <div className="table-wrap">
                        <table className="table">
                          <thead>
                            <tr>
                              <th>Род / число</th>
                              <th>Определённый</th>
                              <th>Неопределённый</th>
                              <th>Пример</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              ['Мужской', 'der', 'ein', 'der / ein Mann'],
                              ['Женский', 'die', 'eine', 'die / eine Frau'],
                              ['Средний', 'das', 'ein', 'das / ein Kind'],
                              ['Множественное', 'die', '—', 'die Kinder'],
                            ].map((r) => (
                              <tr key={r[0]}>
                                {r.map((v, i) => (
                                  <td key={i}>{i === 0 ? <b>{v}</b> : v}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="hint">
                        <b>Как выбрать?</b> ein/eine — предмет упоминается
                        впервые; der/die/das — конкретный или уже известный
                        предмет. У ein/eine нет формы множественного числа.
                      </div>
                    </>
                  )}
                  {['accusative', 'dative'].includes(g.id) && (
                    <>
                      <h3>Как меняются артикли</h3>
                      <p className="muted">
                        Сравни Nominativ с формой нужного падежа. В таблице
                        отдельно показаны определённые и неопределённые артикли.
                      </p>
                      <div className="table-wrap">
                        <table className="table">
                          <thead>
                            <tr>
                              <th>Род / число</th>
                              <th>
                                Nominativ
                                <br />
                                определённый
                              </th>
                              <th>
                                {g.id === 'accusative' ? 'Akkusativ' : 'Dativ'}
                                <br />
                                определённый
                              </th>
                              <th>
                                Nominativ
                                <br />
                                неопределённый
                              </th>
                              <th>
                                {g.id === 'accusative' ? 'Akkusativ' : 'Dativ'}
                                <br />
                                неопределённый
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {(g.id === 'accusative'
                              ? [
                                  ['Мужской', 'der', 'den', 'ein', 'einen'],
                                  ['Женский', 'die', 'die', 'eine', 'eine'],
                                  ['Средний', 'das', 'das', 'ein', 'ein'],
                                  ['Множественное', 'die', 'die', '—', '—'],
                                ]
                              : [
                                  ['Мужской', 'der', 'dem', 'ein', 'einem'],
                                  ['Женский', 'die', 'der', 'eine', 'einer'],
                                  ['Средний', 'das', 'dem', 'ein', 'einem'],
                                  [
                                    'Множественное',
                                    'die',
                                    'den (+n)',
                                    '—',
                                    '—',
                                  ],
                                ]
                            ).map((r, i) => (
                              <tr key={r[0]}>
                                {r.map((v, j) => (
                                  <td
                                    key={j}
                                    className={
                                      j === 2 || j === 4 ? 'cell-change' : ''
                                    }
                                  >
                                    {j === 0 ? <b>{v}</b> : v}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="hint">
                        {g.id === 'accusative'
                          ? 'В Akkusativ особенно заметно меняется мужской род: der → den, ein → einen. Женский и средний род сохраняют форму.'
                          : 'В Dativ меняются формы всех трёх родов: dem, der, dem. Во множественном числе — den, часто с окончанием -n у существительного.'}
                      </div>
                    </>
                  )}
                  {['plural', 'negation'].includes(g.id) && (
                    <>
                      <h3>{g.id === 'plural' ? 'Как образуется множественное число' : 'Как выбрать отрицание'}</h3>
                      <div className="table-wrap">
                        <table className="table">
                          <thead><tr><th>{g.id === 'plural' ? 'Тип формы' : 'Что отрицаем'}</th><th>{g.id === 'plural' ? 'Пример' : 'Пример'}</th></tr></thead>
                          <tbody>{g.table.map((r, i) => <tr key={i}><td><b>{r[0]}</b></td><td>{r[1]}</td></tr>)}</tbody>
                        </table>
                      </div>
                      {g.id === 'plural' ? (
                        <div className="learning-note"><b>Запоминай слово сразу в двух формах.</b><p>У существительных нет одного универсального окончания. Артикль во множественном числе — die.</p><p>der Tisch → die Tische</p><p>das Kind → die Kinder</p><p>die Frau → die Frauen</p></div>
                      ) : (
                        <div className="learning-note"><b>Быстрый выбор</b><p>Если отрицаешь предмет или понятие — чаще всего нужен kein.</p><p>Если отрицаешь действие, качество или обстоятельство — нужен nicht.</p><p>Ich habe kein Auto.</p><p>Ich bin nicht müde.</p></div>
                      )}
                    </>
                  )}
                  {g.table?.length > 0 &&
                    !['articles', 'accusative', 'dative', 'plural', 'negation'].includes(g.id) && (
                      <>
                        <h3>
                          {['present', 'sein', 'modal', 'possessive'].includes(
                            g.id
                          )
                            ? 'Формы и примеры'
                            : 'Короткая памятка'}
                        </h3>
                        <div
                          className={`table-wrap ${
                            g.table[0].length === 2 ? 'two-col' : ''
                          }`}
                        >
                          <table className="table">
                            <thead>
                              <tr>
                                {(g.id === 'present'
                                  ? ['Кто?', 'Окончание', 'Форма']
                                  : g.id === 'sein'
                                  ? ['Кто?', 'sein', 'haben']
                                  : g.id === 'possessive'
                                  ? ['Кто?', 'Чья вещь?']
                                  : g.id === 'modal'
                                  ? ['Глагол', 'Значение']
                                  : g.id === 'questions'
                                  ? ['Вопрос', 'Значение']
                                  : g.id === 'negation'
                                  ? ['Форма', 'Когда используем']
                                  : g.id === 'plural'
                                  ? [
                                      'Единственное число',
                                      'Множественное число',
                                    ]
                                  : g.table[0].map((_, i) =>
                                      i === 0 ? 'Пример' : 'Форма'
                                    )
                                ).map((h, i) => (
                                  <th key={i}>{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {g.table.map((r, i) => (
                                <tr key={i}>
                                  {r.map((v, j) => (
                                    <td key={j}>{j === 0 ? <b>{v}</b> : v}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}
                  <h3>Примеры</h3>
                  {g.examples?.map((x, i) => (
                    <div className="example" key={i}>
                      {x}
                    </div>
                  ))}
                  {g.compare && (
                    <>
                      <h3>Сравнение и подсказка</h3>
                      <p>{g.compare}</p>
                    </>
                  )}
                  {g.mistakes && (
                    <>
                      <h3>Типичные ошибки</h3>
                      <p>{g.mistakes}</p>
                    </>
                  )}
                  <button
                    className="btn"
                    onClick={() => startQuiz('practice', g.id)}
                  >
                    Перейти к упражнениям →
                  </button>
                </div>
              );
            })()
          ))}
        {page === 'exercises' && (
          <>
            <p className="muted">
              В тренировках есть выбор ответа, ввод слова, исправление ошибки и
              составление предложения.
            </p>
            <div className="card">
              <h2>Смешанная тренировка</h2>
              <p className="muted">
                {exerciseBank.length} заданий в банке. В смешанной тренировке —
                20 случайных заданий; по отдельной теме доступны все задания
                подборки.
              </p>
              <button className="btn" onClick={() => startQuiz('practice')}>
                Начать тренировку →
              </button>
            </div>
            <div className="card">
              <h2>Выбрать тему</h2>
              <div className="filters">
                <select
                  value={exerciseFilter}
                  onChange={(e) => setExerciseFilter(e.target.value)}
                >
                  <option>Все темы</option>
                  {topics.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <button
                  className="btn secondary"
                  onClick={() =>
                    startQuiz(
                      'practice',
                      exerciseFilter === 'Все темы' ? null : exerciseFilter
                    )
                  }
                >
                  Тренировать выбранную тему →
                </button>
              </div>
            </div>
            <div className="card">
              <h2>Все тематические подборки</h2>
              {topics.map((t) => (
                <div className="exercise-topic-row" key={t}>
                  <div className="exercise-topic-info">
                    <b>{t}</b>
                    <span className="muted">
                      {exerciseBank.filter((q) => q.topic === t).length} заданий
                    </span>
                  </div>
                  <button
                    className="btn secondary"
                    onClick={() => startQuiz('practice', t)}
                  >
                    Начать
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
        {page === 'diagnostics' && (
          <>
            <div className="card hero">
              <div className="eyebrow">WISSENSTEST</div>
              <h1>Проверим твои знания?</h1>
              <p>
                12 коротких вопросов от A1.1 до A2.1. Это проверка,
                чтобы определить сильные и слабые темы, а не экзамен. Если не
                знаешь ответ, просто пропусти вопрос.
              </p>
              <button
                className="btn"
                style={{ background: 'white', color: '#343b59' }}
                onClick={() => startQuiz('diagnostic')}
              >
                Начать диагностику · 12 вопросов
              </button>
            </div>
            <div className="grid">
              <div className="card">
                <div className="stat">12</div>
                <div className="stat-label">Коротких вопросов</div>
              </div>
              <div className="card">
                <div className="stat">3</div>
                <div className="stat-label">Уровня: A1.1–A2.1</div>
              </div>
              <div className="card">
                <div className="stat">
                  {data.results.filter((r) => r.mode === 'diagnostic').length}
                </div>
                <div className="stat-label">Попыток диагностики</div>
              </div>
            </div>
            <div className="card">
              <h2>Как читать результат</h2>
              <p>
                <span className="status status-ok">Правильно</span> — тема уже
                получается.
              </p>
              <p>
                <span className="status status-bad">Ошибка</span> — покажем
                верный ответ и предложим материал.
              </p>
              <p>
                <span className="status status-skip">Пропущено</span> — не
                считаем как знание; это сигнал, что тему стоит изучить.
              </p>
            </div>
          </>
        )}
        {page === 'test' &&
          (!quizFinished ? (
            current && (
              <div className="card">
                <div className="row">
                  <span className="tag">
                    {quizMode === 'diagnostic' ? 'ДИАГНОСТИКА' : 'ТРЕНИРОВКА'}
                  </span>
                  <span className="muted">
                    {quizIndex + 1} / {quiz.length}
                  </span>
                </div>
                <div className="progress">
                  <div
                    style={{
                      width: `${((quizIndex + 1) / quiz.length) * 100}%`,
                    }}
                  />
                </div>
                <div className="eyebrow" style={{ marginTop: 25 }}>
                  {current.topic.toUpperCase()}{' '}
                  {current.level && ` · ${current.level}`}
                </div>
                <div className="question">{current.q}</div>
                {current.kind === 'choice' ? (
                  current.opts.map((opt, i) => (
                    <button
                      key={opt}
                      className={`option ${
                        answers[quizIndex] === i ? 'chosen' : ''
                      }`}
                      onClick={() => {
                        setAnswers((a) => ({ ...a, [quizIndex]: i }));
                        setQuizSkipped((s) => s.filter((x) => x !== quizIndex));
                      }}
                    >
                      {opt}
                    </button>
                  ))
                ) : current.kind === 'order' ? (
                  <>
                    <p className="muted">
                      Нажимай на слова по порядку, чтобы составить предложение.
                    </p>
                    <div className="filters">
                      {current.parts.map((part, i) => (
                        <button
                          className="btn secondary"
                          key={i}
                          onClick={() =>
                            setAnswers((a) => ({
                              ...a,
                              [quizIndex]: [...(a[quizIndex] || []), part],
                            }))
                          }
                          disabled={(answers[quizIndex] || []).includes(part)}
                        >
                          {part}
                        </button>
                      ))}
                    </div>
                    <div className="example">
                      Твоё предложение:{' '}
                      {(answers[quizIndex] || []).join(' ') || '—'}
                    </div>
                    <button
                      className="btn secondary"
                      onClick={() =>
                        setAnswers((a) => ({ ...a, [quizIndex]: [] }))
                      }
                    >
                      Очистить
                    </button>
                  </>
                ) : (
                  <>
                    <input
                      className="field"
                      placeholder="Напиши ответ..."
                      value={answers[quizIndex] || ''}
                      onChange={(e) => {
                        setAnswers((a) => ({
                          ...a,
                          [quizIndex]: e.target.value,
                        }));
                        setQuizSkipped((s) => s.filter((x) => x !== quizIndex));
                      }}
                    />
                  </>
                )}
                <div className={`quiz-actions ${quizIndex === quiz.length - 1 ? 'quiz-actions-last' : ''}`}>
                  <button
                    className="btn secondary"
                    disabled={quizIndex === 0}
                    onClick={() => setQuizIndex((i) => i - 1)}
                  >
                    ← Назад
                  </button>
                  {quizIndex < quiz.length - 1 && (
                    <button
                      className="btn outline"
                      onClick={() => {
                        setQuizSkipped((s) =>
                          s.includes(quizIndex) ? s : [...s, quizIndex]
                        );
                        setAnswers((a) => ({ ...a, [quizIndex]: undefined }));
                        setQuizIndex((i) => i + 1);
                      }}
                    >
                      Пропустить
                    </button>
                  )}
                  {quizIndex < quiz.length - 1 ? (
                    <button
                      className="btn"
                      disabled={!hasCurrentAnswer()}
                      onClick={() => setQuizIndex((i) => i + 1)}
                    >
                      Далее →
                    </button>
                  ) : (
                    <button className="btn" onClick={finishQuiz}>
                      Завершить тест
                    </button>
                  )}
                </div>
                <p className="muted">
                  Можно вернуться назад и изменить ответ. Пропущенные задания не
                  засчитываются как правильные.
                </p>
              </div>
            )
          ) : (
            <div className="card">
              <div className="eyebrow">ERGEBNIS · РЕЗУЛЬТАТ</div>
              <h2>
                {quizMode === 'diagnostic'
                  ? 'Диагностика завершена!'
                  : 'Тренировка завершена!'}
              </h2>
              <div className="stat">
                {quiz.filter((q, i) => isCorrect(q, answers[i])).length} /{' '}
                {quiz.length}
              </div>
              <p className="muted">
                {Math.round(
                  (quiz.filter((q, i) => isCorrect(q, answers[i])).length /
                    quiz.length) *
                    100
                )}
                % правильных ответов · пропущено:{' '}
                {
                  quiz.filter(
                    (q, i) =>
                      quizSkipped.includes(i) ||
                      answers[i] === undefined ||
                      answers[i] === ''
                  ).length
                }
              </p>
              <div className="progress">
                <div
                  style={{
                    width: `${
                      (quiz.filter((q, i) => isCorrect(q, answers[i])).length /
                        quiz.length) *
                      100
                    }%`,
                  }}
                />
              </div>
              <h3 style={{ marginTop: 22 }}>Результаты по темам</h3>
              {[...new Set(quiz.map((q) => q.topic))].map((t) => {
                const qs = quiz
                  .map((q, i) => ({ q, i }))
                  .filter((x) => x.q.topic === t);
                const ok = qs.filter((x) =>
                  isCorrect(x.q, answers[x.i])
                ).length;
                return (
                  <div key={t} style={{ margin: '14px 0' }}>
                    <div className="row">
                      <b>{t}</b>
                      <span className="muted">
                        {ok}/{qs.length}
                      </span>
                    </div>
                    <div className="progress">
                      <div style={{ width: `${(ok / qs.length) * 100}%` }} />
                    </div>
                  </div>
                );
              })}
              <h3 style={{ marginTop: 24 }}>Разбор ответов</h3>
              {quiz.map((q, i) => renderQuestion(q, i, true))}
              {quizMode === 'diagnostic' &&
                quiz.some((q, i) => !isCorrect(q, answers[i])) && (
                  <div
                    className="card"
                    style={{ background: '#f7f8fc', marginTop: 20 }}
                  >
                    <h2>Что стоит изучить дальше</h2>
                    <p className="muted">
                      Мы нашли темы, в которых были ошибки или пропуски. Открой
                      объяснение, затем закрепи материал упражнениями.
                    </p>
                    {[
                      ...new Set(
                        quiz
                          .filter((q, i) => !isCorrect(q, answers[i]))
                          .map((q) => q.grammar)
                      ),
                    ].map((id) => {
                      const g = recommendation(id);
                      return (
                        g && (
                          <div
                            className="row"
                            key={id}
                            style={{
                              padding: '10px 0',
                              borderBottom: '1px solid #e5e8f0',
                            }}
                          >
                            <div>
                              <b>{g.title}</b>
                              <div className="muted">{g.level}</div>
                            </div>
                            <button
                              className="btn secondary"
                              onClick={() => {
                                setSelectedGrammar(id);
                                setPage('grammar');
                                window.scrollTo?.(0, 0);
                              }}
                            >
                              Изучить →
                            </button>
                          </div>
                        )
                      );
                    })}
                    <button
                      className="btn"
                      style={{ marginTop: 14 }}
                      onClick={() => startQuiz('practice')}
                    >
                      Закрепить упражнениями →
                    </button>
                  </div>
                )}
              <div className="quiz-actions">
                <button className="btn" onClick={() => startQuiz(quizMode)}>
                  Пройти ещё раз
                </button>
                <button
                  className="btn secondary"
                  onClick={() => go('progress')}
                >
                  История результатов
                </button>
                <button
                  className="btn outline"
                  onClick={() => go('diagnostics')}
                >
                  К диагностике
                </button>
              </div>
            </div>
          ))}
        {page === 'progress' && (
          <>
            <div className="grid">
              <div className="card">
                <div className="stat">{data.learned.length}</div>
                <div className="stat-label">Выучено слов</div>
              </div>
              <div className="card">
                <div className="stat">{data.completedLessons.length}</div>
                <div className="stat-label">Пройдено уроков</div>
              </div>
              <div className="card">
                <div className="stat">{data.results.length}</div>
                <div className="stat-label">Результатов тестов</div>
              </div>
            </div>
            <div className="card">
              <h2>История тестов</h2>
              {data.results.length === 0 ? (
                <div className="empty">
                  Пока нет результатов. Пройди первую диагностику.
                </div>
              ) : (
                data.results
                  .slice()
                  .reverse()
                  .map((r) => (
                    <div
                      key={r.id}
                      style={{
                        padding: '13px 0',
                        borderBottom: '1px solid #edf0f3',
                      }}
                    >
                      <div className="row">
                        <b>
                          {r.score} / {r.total} · {r.percent}%
                        </b>
                        <span className="tag">
                          {r.mode === 'diagnostic'
                            ? 'Диагностика'
                            : 'Тренировка'}
                        </span>
                      </div>
                      <div className="muted">
                        {r.date} · пропущено: {r.skipped || 0}
                      </div>
                    </div>
                  ))
              )}
            </div>
            {latest && (
              <div className="card">
                <h2>Карта знаний по последнему тесту</h2>
                {Object.entries(latest.topics).map(([t, v]) => (
                  <div key={t} style={{ margin: '15px 0' }}>
                    <div className="row">
                      <b>{t}</b>
                      <span className="muted">
                        {v.correct}/{v.total} · пропущено {v.skipped || 0}
                      </span>
                    </div>
                    <div className="progress">
                      <div
                        style={{ width: `${(v.correct / v.total) * 100}%` }}
                      />
                    </div>
                    <div className="muted">
                      {v.correct === v.total
                        ? 'Отлично'
                        : v.correct === 0
                        ? 'Нужно повторить'
                        : 'Есть ошибки — стоит потренироваться'}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="card">
              <h2>Выученные слова</h2>
              <p className="muted">
                {data.learned.length} из {data.words.length}
              </p>
              <div className="progress">
                <div
                  style={{
                    width: `${
                      (data.learned.length / Math.max(1, data.words.length)) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>
          </>
        )}
      </main>
      <div className="mobile-nav">
        {[nav[1], nav[2], nav[3], nav[0], nav[4], nav[5], nav[7]].map(
          ([id, icon, label]) => (
            <button
              key={id}
              className={`${page === id ? 'active' : ''} ${
                id === 'home' ? 'home-nav' : ''
              }`}
              onClick={() => go(id)}
            >
              <span>{icon}</span>
              {label}
            </button>
          )
        )}
      </div>
      {showTop && (
        <button
          aria-label="Наверх"
          title="Наверх"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            position: 'fixed',
            right: 22,
            bottom: 82,
            zIndex: 25,
            width: 46,
            height: 46,
            border: 0,
            borderRadius: 50,
            background: '#6877b8',
            color: 'white',
            fontSize: 22,
            boxShadow: '0 5px 18px #252b4333',
            cursor: 'pointer',
          }}
        >
          ↑
        </button>
      )}
      {adminOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: '#15192788',
            zIndex: 30,
            overflowY: 'auto',
            padding: 15,
          }}
        >
          <div
            className="card"
            style={{ maxWidth: 720, margin: '30px auto', padding: 22 }}
          >
            <div className="row">
              <h2>Управление материалами</h2>
              <button
                className="btn secondary"
                onClick={() => setAdminOpen(false)}
              >
                Закрыть ✕
              </button>
            </div>
            <p className="muted">
              Локальная панель администратора для прототипа. Изменения
              сохраняются в этом браузере.
            </p>
            <div className="filters">
              <button
                className={`btn ${adminTab === 'words' ? '' : 'secondary'}`}
                onClick={() => setAdminTab('words')}
              >
                Добавить слово
              </button>
              <button
                className={`btn ${adminTab === 'grammar' ? '' : 'secondary'}`}
                onClick={() => setAdminTab('grammar')}
              >
                Добавить грамматику
              </button>
            </div>
            {adminTab === 'words' ? (
              <div className="admin-form">
                <h3>Новое слово</h3>
                <input
                  className="field"
                  placeholder="Существительное без артикля / глагол"
                  value={newWord.de}
                  onChange={(e) =>
                    setNewWord((w) => ({ ...w, de: e.target.value }))
                  }
                />
                <input
                  className="field"
                  placeholder="Перевод"
                  value={newWord.ru}
                  onChange={(e) =>
                    setNewWord((w) => ({ ...w, ru: e.target.value }))
                  }
                />
                <select
                  value={newWord.article}
                  onChange={(e) =>
                    setNewWord((w) => ({ ...w, article: e.target.value }))
                  }
                >
                  <option value="">Без артикля</option>
                  <option>der</option>
                  <option>die</option>
                  <option>das</option>
                </select>
                <input
                  className="field"
                  placeholder="Множественное число (без die)"
                  value={newWord.plural}
                  onChange={(e) =>
                    setNewWord((w) => ({
                      ...w,
                      plural: e.target.value.replace(/^(die)\s+/i, ''),
                    }))
                  }
                />
                <input
                  className="field"
                  placeholder="Пример предложения"
                  value={newWord.example}
                  onChange={(e) =>
                    setNewWord((w) => ({ ...w, example: e.target.value }))
                  }
                />
                <div className="filters">
                  <select
                    value={newWord.level}
                    onChange={(e) =>
                      setNewWord((w) => ({ ...w, level: e.target.value }))
                    }
                  >
                    <option>A1.1</option>
                    <option>A1.2</option>
                    <option>A2.1</option>
                  </select>
                  <input
                    className="field"
                    style={{ width: 100 }}
                    placeholder="Урок"
                    value={newWord.lesson}
                    onChange={(e) =>
                      setNewWord((w) => ({ ...w, lesson: e.target.value }))
                    }
                  />
                </div>
                <button className="btn" onClick={addWord}>
                  Сохранить слово
                </button>
              </div>
            ) : (
              <div className="admin-form">
                <h3>Новая грамматическая тема</h3>
                <input
                  className="field"
                  placeholder="Название темы"
                  value={newGrammar.title}
                  onChange={(e) =>
                    setNewGrammar((g) => ({ ...g, title: e.target.value }))
                  }
                />
                <select
                  value={newGrammar.level}
                  onChange={(e) =>
                    setNewGrammar((g) => ({ ...g, level: e.target.value }))
                  }
                >
                  <option>A1.1</option>
                  <option>A1.2</option>
                  <option>A2.1</option>
                </select>
                <textarea
                  className="field"
                  placeholder="Объяснение на русском"
                  value={newGrammar.explanation}
                  onChange={(e) =>
                    setNewGrammar((g) => ({
                      ...g,
                      explanation: e.target.value,
                    }))
                  }
                />
                <input
                  className="field"
                  placeholder="Формула или схема"
                  value={newGrammar.formula}
                  onChange={(e) =>
                    setNewGrammar((g) => ({ ...g, formula: e.target.value }))
                  }
                />
                <textarea
                  className="field"
                  placeholder="Примеры, каждый с новой строки"
                  value={newGrammar.examples}
                  onChange={(e) =>
                    setNewGrammar((g) => ({ ...g, examples: e.target.value }))
                  }
                />
                <button className="btn" onClick={addGrammar}>
                  Сохранить тему
                </button>
              </div>
            )}
            <div className="example">
              Важно: это пока не защищённая админ-панель. Для настоящей группы
              позже подключим авторизацию и общую базу данных.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
