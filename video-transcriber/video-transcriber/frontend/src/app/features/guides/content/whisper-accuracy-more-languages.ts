import { GuideContent } from '../guide.model';

export const CONTENT: GuideContent = {
  h1: 'Whisper accuracy in 42 more languages, measured',
  lead: 'We ran the two Whisper models behind Standard and High accuracy on 20 test clips in each of 42 languages that our first accuracy guide did not cover. On High accuracy, nine are fine after a read-through (2.2 to 9.3 wrong words in 100), twenty give a draft you correct while listening (10 to 29), one is poor (Swahili, 35) and twelve are not usable: Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Nepali, Burmese, Khmer, Lao and Uzbek (71 to 114). Here are the numbers, every language in its group, and what to do about yours.',
  readingMinutes: 13,
  toolPath: '/audio-to-text',
  toolCta: 'Pick your language and transcribe a recording',
  blocks: [
    {
      title: 'The four groups, best to worst',
      paragraphs: [
        'The groups follow the High accuracy result. Within a group the languages are listed best first. With 20 clips per language, a gap of a point or two between neighbours means nothing.',
      ],
      bullets: [
        {
          title: 'Under 10 wrong words in 100: fine after a read-through.',
          text: 'Catalan 2.2, Russian 3.7, Dutch 5.2, Polish 5.9, Finnish 6.4, Romanian 6.5, Ukrainian 7.3, Swedish 8.4 and Malay 9.3. Read it once and check names and numbers. Use High accuracy: Standard gets 8.4 to 28 wrong in 100 on the same clips.',
        },
        {
          title: '10 to 30: a usable draft that you correct while you listen.',
          text: 'Slovak, Croatian, Danish, Czech, Greek, Bulgarian, Chinese (Mandarin), Norwegian, Cantonese, Tagalog (Filipino), Latvian, Hungarian, Persian, Estonian, Kazakh, Azerbaijani, Lithuanian, Serbian, Hebrew and Afrikaans: 10 (Slovak) to 29 (Afrikaans). Use High accuracy: Standard gets 15 to 72 on 19 of them and cannot transcribe Cantonese.',
        },
        {
          title: '30 to 70: poor.',
          text: 'Swahili only: 35 wrong in 100 on High accuracy, 79 on Standard. Use the text to find where things are said, not as a transcript.',
        },
        {
          title: 'Over 70: not usable.',
          text: 'Kannada 71, Marathi 73, Tamil 74, Gujarati 75, Telugu 79, Punjabi 82, Burmese 94, Khmer 98, Nepali 100, Lao 101, Uzbek 101 and Malayalam 114 on High accuracy: seven or more words in ten wrong. A value above 100 means more wrong words than the clip contains.',
        },
      ],
    },
    {
      title: 'How we measured the 42',
      paragraphs: [
        'The method is the one in our first accuracy guide. The clips come from FLEURS, a public speech dataset from Google under a CC-BY-4.0 licence: people reading sentences aloud in quiet rooms. We took 20 clean clips from the test part of each of the 42 languages, 840 clips in all (the first guide used 30 clips in 16 languages, and its tables are not repeated here).',
        'Each clip went through Whisper Small (Standard) and Whisper Large v3 Turbo (High accuracy), run with faster-whisper on an ordinary computer, with the language set by hand, a beam search of 5 and nothing else switched on. Cantonese ran on High accuracy only, because Standard cannot transcribe it. Output and reference text got the same clean-up: lower case, no punctuation and, for Chinese and Cantonese, all characters converted to Simplified. The error rate counts wrong, missing and extra words per 100 reference words. Chinese, Cantonese, Burmese, Khmer and Lao have no spaces between words, so for those five we count characters. We measured on 27 and 28 October 2026.',
        "Four limits. Twenty clips is a small sample. Read speech in a quiet room is easier than a meeting, a phone call or a street, so your own recording is likely to do worse. The browser version of each model uses compact number formats to keep the download small, which usually costs a little accuracy. And we did not repeat the first guide's phone-quality and silence tests for these languages.",
      ],
    },
    {
      title: 'Europe: 20 languages',
      paragraphs: ['Wrong words per 100 words, best High accuracy result first. Lower is better; 5 means one wrong word in 20.'],
      table: {
        caption: 'Europe: wrong words per 100 on 20 clean clips (lower is better)',
        head: ['Language', 'Standard', 'High accuracy'],
        rows: [
          ['Catalan', '8.4', '2.2'],
          ['Russian', '10.4', '3.7'],
          ['Dutch', '16.1', '5.2'],
          ['Polish', '15.4', '5.9'],
          ['Finnish', '17.6', '6.4'],
          ['Romanian', '28.0', '6.5'],
          ['Ukrainian', '22.6', '7.3'],
          ['Swedish', '16.0', '8.4'],
          ['Slovak', '34.4', '10.1'],
          ['Croatian', '28.9', '10.2'],
          ['Danish', '29.9', '10.6'],
          ['Czech', '36.4', '10.8'],
          ['Greek', '33.1', '11.1'],
          ['Bulgarian', '38.4', '11.2'],
          ['Norwegian', '29.4', '12.5'],
          ['Latvian', '50.7', '14.1'],
          ['Hungarian', '39.0', '17.6'],
          ['Estonian', '50.7', '20.9'],
          ['Lithuanian', '64.0', '24.7'],
          ['Serbian', '47.8', '25.3'],
        ],
      },
      after: [
        'Standard stays under 20 in only six of these: Catalan, Russian, Polish, Swedish, Dutch and Finnish. The gap is widest in the Baltic languages: Lithuanian goes from 64 wrong in 100 on Standard to 25 on High accuracy, Latvian from 51 to 14 and Estonian from 51 to 21, which turns a text with half or more of its words wrong into a draft.',
        'Serbian needs a note. It is written in Cyrillic and in Latin letters, and both models wrote Latin letters in all 20 clips. The scored reference text of three clips is in Cyrillic, so those three count as completely wrong whatever the models wrote, which pushes the figure up. On the other 17 clips High accuracy got 13 wrong in 100 and Standard 38. If you need Cyrillic, convert the text afterwards: the two alphabets match letter for letter.',
      ],
    },
    {
      title: 'Asia, the Middle East and Africa: 14 languages',
      paragraphs: ['The same measure and order. Chinese, Cantonese, Burmese, Khmer and Lao are counted in characters, the rest in words.'],
      table: {
        caption: 'Asia, the Middle East and Africa: errors per 100 on 20 clean clips (lower is better)',
        head: ['Language', 'Standard', 'High accuracy'],
        rows: [
          ['Malay', '17.0', '9.3'],
          ['Chinese, Mandarin (characters)', '15.1', '12.0'],
          ['Cantonese (characters)', 'Not available', '12.8'],
          ['Tagalog (Filipino)', '26.4', '12.9'],
          ['Persian', '51.1', '20.5'],
          ['Kazakh', '72.4', '21.7'],
          ['Azerbaijani', '43.4', '22.0'],
          ['Hebrew', '39.2', '29.0'],
          ['Afrikaans', '58.3', '29.2'],
          ['Swahili', '78.7', '35.3'],
          ['Burmese (characters)', '103.8 *', '93.9'],
          ['Khmer (characters)', '107.7 *', '98.1'],
          ['Lao (characters)', '101.1 *', '100.9 *'],
          ['Uzbek', '112.2 *', '101.1 *'],
        ],
      },
      after: [
        '* More wrong words than the clips contain (above 100). Cantonese: Standard cannot transcribe it, so only High accuracy was measured.',
        "Mandarin and Cantonese both land near 12 wrong characters in 100 on High accuracy, and Standard is not far behind for Mandarin (15). Whisper may write Traditional or Simplified characters, so check which you get; our scoring treats them alike. The website's language list has no Cantonese entry at the time of writing, so that figure shows what the model can do, not a setting you can choose.",
        'Kazakh goes from 72 on Standard to 22 on High accuracy, Azerbaijani from 43 to 22. In our three Kazakh sample clips High accuracy wrote no capital letters or punctuation, so expect to add them. Hebrew and Persian are drafts on High accuracy (29 and 21) and weak on Standard (39 and 51). Swahili, at 35, is the only language in this guide between the drafts and the unusable ones.',
      ],
    },
    {
      title: 'India and Nepal: the numbers',
      paragraphs: [
        'Our first guide measured Hindi, Urdu and Bengali on High accuracy: 30, 24 and 82 wrong words in 100. All eight languages below are far behind Hindi and Urdu and close to Bengali or worse: Kannada, Marathi, Tamil, Gujarati and Telugu at 71 to 79, Punjabi level with Bengali at 82, Nepali at 100 and Malayalam at 114.',
      ],
      table: {
        caption: 'India and Nepal: wrong words per 100 on 20 clean clips (lower is better)',
        head: ['Language', 'Standard', 'High accuracy'],
        rows: [
          ['Kannada', '136.1 *', '71.3'],
          ['Marathi', '104.7 *', '73.3'],
          ['Tamil', '77.7', '74.3'],
          ['Gujarati', '106.9 *', '75.4'],
          ['Telugu', '102.3 *', '78.8'],
          ['Punjabi', '101.7 *', '82.3'],
          ['Nepali', '124.6 *', '100.0'],
          ['Malayalam', '125.7 *', '114.2 *'],
        ],
      },
      after: [
        '* More wrong words than the clips contain (above 100).',
        'The two models fail differently. On High accuracy the text was in the right alphabet in at least 17 of 20 clips in every one of these languages, but many words are spelled roughly as they sound, so it looks like the language and still scores 71 or worse. Standard often loses the alphabet: none of its 20 Gujarati, Malayalam or Punjabi clips came out in the right letters (Hindi letters, Latin letters, even Telugu), and 11 Telugu and 7 Kannada clips left the alphabet or came out empty. Tamil is the exception: Standard (78) is nearly as poor as High accuracy (74), and both wrote Tamil letters in 19 of 20 clips.',
        'In practice, on High accuracy more than seven words in ten are wrong in all eight, and in Malayalam more are wrong than were spoken. A text like that may show you the topic, a name or a figure to look up. It cannot be published, used as subtitles or quoted.',
      ],
    },
    {
      title: 'India and Nepal: what to do',
      paragraphs: ['None of this makes the eight languages usable; it gets the most out of the model.'],
      bullets: [
        {
          title: 'Choose High accuracy.',
          text: 'On Standard these languages score 78 to 136 wrong in 100, and it often writes the wrong alphabet.',
        },
        {
          title: 'Set the language yourself.',
          text: 'Auto-detect decides from the first seconds and can pick a neighbouring language, and Marathi, Nepali and Hindi share one alphabet.',
        },
        {
          title: 'Record short, clear clips.',
          text: 'One speaker, close to the microphone, no music or background voices. We measured read speech in quiet rooms, so real speech will do worse.',
        },
        {
          title: 'Put names and key terms in the vocabulary hint.',
          text: 'It is under More options. We have not measured how much it helps here, so treat it as a try, not a cure.',
        },
        {
          title: 'Try a short clip first.',
          text: 'Read the result before you spend time on a long recording.',
        },
        {
          title: 'For text you must rely on, pay a human transcriber.',
          text: 'Court papers, medical notes, published subtitles and quotations need a person who speaks the language.',
        },
      ],
    },
    {
      title: 'Burmese, Khmer, Lao and Uzbek: not usable',
      paragraphs: [
        "These four score 94, 98, 101 and 101 wrong in 100 on High accuracy and 104, 108, 101 and 112 on Standard. The website's language list has no entry for any of them, so you cannot set the language by hand there; the table shows what the models can do, not a feature. Part of the failure is the alphabet: in many clips the text is not in the right letters.",
      ],
      bullets: [
        {
          title: 'Lao.',
          text: 'Both models wrote Thai letters instead of Lao: Standard in all 20 clips, High accuracy in 16 (the other four mostly in Latin letters).',
        },
        {
          title: 'Burmese.',
          text: 'Standard wrote no Burmese letters in any clip (Latin, Sinhala, Devanagari or Cyrillic letters, or nothing in six). High accuracy wrote Burmese in 11 clips and Georgian letters in seven, and even those 11 scored 90 wrong in 100.',
        },
        {
          title: 'Khmer.',
          text: 'Standard wrote no Khmer letters either (Latin in nine clips, Sinhala in six, nothing in two). High accuracy wrote Khmer in 12 clips and Georgian letters in eight; the 12 still scored 90.',
        },
        {
          title: 'Uzbek.',
          text: 'The reference is in Latin letters. Standard wrote Latin letters but spelled most words by ear. High accuracy wrote Cyrillic in 11 clips, Tibetan letters in three and Latin in six, and the six Latin clips still scored 94.',
        },
      ],
      after: [
        'We think the main reason is how little speech in these languages the models learned from, but our test measures results, not causes. For one of these four, a human transcriber or a tool built for that language is the realistic route; we have not tested other tools.',
      ],
    },
    {
      title: 'How much does the larger model help?',
      paragraphs: [
        "High accuracy made fewer errors than Standard in all 41 languages measured on both models (Cantonese has no Standard result). Averaged over the 41, it cuts the error from 57 to 36 wrong in 100, 21 points fewer. The groups come from the High accuracy results, so each group's High accuracy average is low by construction; the Standard column shows how far behind the smaller model is.",
      ],
      table: {
        caption: 'Average error by group (each language counts once)',
        head: ['Group, by High accuracy', 'Languages compared', 'Standard, average', 'High accuracy, average', 'Points fewer with High accuracy'],
        rows: [
          ['Under 10', '9', '16.8', '6.1', '10.7'],
          ['10 to 30', '19', '41.5', '17.2', '24.3'],
          ['30 to 70 (Swahili)', '1', '78.7', '35.3', '43.4'],
          ['Over 70', '12', '108.7', '88.6', '20.1'],
          ['All', '41', '56.7', '36.1', '20.6'],
        ],
      },
      after: [
        'In the middle group High accuracy removes 24 wrong words in 100 on average, from 42 to 17, and in 22 of the 41 languages it makes half the errors of Standard or fewer. The biggest gains are Kannada (65 points, from 136 to 71, still unusable), Kazakh (51, from 72 to 22, a mostly wrong text becoming a draft), Swahili (43), Lithuanian (39) and Latvian (37).',
        'The gain is smallest where both models fail or the small one is already good: Lao 0.2 points, Chinese (Mandarin) 3.1, Tamil 3.4 and Catalan 6.2. Standard stays under 30 in only 14 of the 41 languages and under 20 in eight: Catalan, Russian, Chinese (Mandarin), Polish, Swedish, Dutch, Malay and Finnish. For any other language, use High accuracy.',
      ],
    },
    {
      title: 'One clip, three versions: Lithuanian',
      paragraphs: [
        'A 6-second clip from the Lithuanian test set. In English the sentence says: "Many people do not think of them as dinosaurs, because they have feathers and fly." Over all 20 Lithuanian clips Standard scored 64 wrong in 100 and High accuracy 25.',
      ],
      bullets: [
        {
          title: 'The reference text.',
          text: 'Daugelis žmonių nelaiko juos dinozaurais, nes jie turi plunksnas ir skraido.',
        },
        {
          title: 'Standard wrote.',
          text: 'Daugili žmonių neliko jos dynazauris, nesėturi plungsnes ir skraido.',
        },
        {
          title: 'High accuracy wrote.',
          text: 'Daugelis žmonių nelaiko juos dinozaurais, nes jie turi plunksnes ir skraidą.',
        },
      ],
      after: [
        'Standard got 3 of the 11 words right and merged "nes jie turi" into one word, "nesėturi". High accuracy got 9 of 11: only the endings of "plunksnas" and "skraido" are off. A reader who knows Lithuanian can fix the High accuracy line in seconds; the Standard line has to be written again.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Why does Whisper write Serbian in Latin letters instead of Cyrillic?',
      answer:
        'In all 20 of our Serbian clips both models wrote Latin letters. Serbian is written in both alphabets, but the website lists Serbian once and we found no way to ask for Cyrillic. The two alphabets match letter for letter, so converting the Latin text afterwards with any Serbian transliteration tool is mechanical and does not change the words.',
    },
    {
      question: 'Can I transcribe Cantonese here?',
      answer:
        "Not by choosing it: the website's language list has no Cantonese entry at the time of writing. The model itself can do it on High accuracy (12.8 wrong characters in 100 on our Cantonese clips, against 12.0 for Mandarin), and Standard cannot transcribe Cantonese at all. We have not measured Cantonese speech transcribed with another language selected, so we cannot say how that goes.",
    },
    {
      question: 'Is 20 clips per language enough to trust these numbers?',
      answer:
        'Enough for the order of the groups, not for fine differences. With 20 sentences a few hard words move a figure by a point or two, so read nothing into 8.4 against 9.3. The gap between a draft and an unusable text is far larger. The first guide used 30 clips in each of 16 languages, with the same method.',
    },
    {
      question: 'Should I translate to English if my language transcribes badly?',
      answer:
        'We have not measured translation, so we have no number. The model has to understand the speech first, which is what these tables measure, so we would expect translation to fail where the transcript fails. Try a short clip and read the English with the same care as a transcript.',
    },
    {
      question: 'Will Tamil, Telugu and the other Indian languages get better?',
      answer:
        'Nothing is promised. The first guide reports models built for Indian languages that scored 15, 22 and 20 wrong in 100 on Hindi, Bengali and Urdu clips, against 30, 82 and 24 for High accuracy, and says we are testing whether they can run inside a browser. We have no such numbers for these eight languages, so we cannot say how much better they would do.',
    },
  ],
  links: [
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'The first guide: 16 languages including Hindi, Bengali and Urdu, with the phone-quality test.',
    },
    {
      label: 'Tamil audio to text',
      path: '/tamil-audio-to-text',
      note: 'The Tamil page: the numbers for Tamil and what helps.',
    },
    {
      label: 'Russian audio to text',
      path: '/russian-audio-to-text',
      note: 'The Russian page, the second best result in this guide.',
    },
    {
      label: 'All free tools and language pages',
      path: '/tools',
      note: 'Every tool and language page on this site in one list, including the pages for the languages above.',
    },
    {
      label: 'How to get a more accurate transcript',
      path: '/guides/accurate-transcripts',
      note: 'The habits and settings that cut the error rate further, whatever the language.',
    },
  ],
};
