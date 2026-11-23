import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Danish audio to text',
  h1: 'Danish audio to text, with æ, ø and å in place',
  lead: 'Turn Danish speech from a video, a meeting or a voice message into text with æ, ø and å and a time on each line. Lyd til tekst på dansk, free and with no login.',
  browserLead:
    'Turn Danish speech from a video, a meeting or a voice message into text with æ, ø and å and a time on each line. Lyd til tekst på dansk, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Danish video or audio',

  whyTitle: 'Danish speech to text for talks, meetings and voice messages',
  why: [
    'Danish is the national language of Denmark, and it is also taught in the Faroe Islands. Danish names for this job include tale til tekst (speech to text) and transskribering (transcription), and subtitles are undertekster. You might need a foredrag (talk), a forelæsning (university lecture), a møde (meeting), a podcast or a voice message as text. This page gives you Danish text with a timestamp on every line, and the uploader opens with Danish already chosen under Language.',
    'For Danish, the quality you choose matters a great deal. On clean speech the larger model got about 11 words in 100 wrong, but Standard got about 30, nearly one word in three. A likely reason is the language itself: written Danish shows many sounds that speakers soften or leave out, so a recogniser has to guess from the sentence around a word.',
  ],

  sections: [
    {
      title: 'Why Danish is hard to hear, and what that does to a transcript',
      paragraphs: [
        'Clear standard Danish, as newsreaders speak it, is the easiest case for any recogniser. Speech from Jutland, Funen, Zealand and Bornholm differs in sound and sometimes in words, and strong dialect or fast talk between friends is harder. Danes also mix in English words, so check those passages.',
      ],
      bullets: [
        {
          title: 'Soft d and short endings.',
          text: 'A d after a vowel, as in mad (food) or gade (street), is a soft sound that English speakers often liken to the th of the, and after n or l it is often silent, as in mand (man). Endings are weak in speech too, so the recogniser can pick the wrong tense, as in the example below, where kom (came) became kommer (comes).',
        },
        {
          title: 'Stød.',
          text: 'Some syllables carry a small catch in the voice, called stød, that spelling does not show. It separates words that otherwise sound alike, such as hun (she) and hund (dog), so check short words that could be either.',
        },
        {
          title: 'The little words.',
          text: 'Og (and) is said almost like the letter å, and det (it) like de, so the small words that hold a sentence together give the recogniser the least to go on.',
        },
      ],
    },
    {
      title: 'Letters, names and spelling to check',
      bullets: [
        {
          title: 'æ, ø and å.',
          text: 'These are three separate letters at the end of the Danish alphabet, after z. A missing ring or stroke makes another word: hår (hair) and har (has) differ only by the ring, sø (lake) and so (sow) only by the stroke.',
        },
        {
          title: 'aa or å.',
          text: 'Å replaced the older double a in ordinary words in the 1948 spelling reform, but aa lives on in surnames such as Aagaard and in the city names Aalborg and Aarhus. The recogniser may write either, so put your spelling into the vocabulary hint.',
        },
        {
          title: 'Names ending in -sen.',
          text: 'Danish surnames such as Jensen, Nielsen, Pedersen and Christensen end in -sen. Many exist in two spellings: Christensen and Kristensen sound the same, and Pedersen and Petersen sound very close, so the recording does not say which spelling a person uses.',
        },
        {
          title: 'Compound words.',
          text: 'Danish writes a compound as one word, such as arbejdsmiljø (working environment) or sundhedsvæsen (health service). Splitting it in two is called særskrivning and is a well-known mistake, so look for split compounds when you proofread.',
        },
      ],
    },
    {
      title: 'Numbers, dates and times in a Danish transcript',
      bullets: [
        {
          title: 'Fifty to ninety count in twenties.',
          text: 'Danish numbers from 50 to 90 are built on twenty: halvtreds is 50, tres is 60, halvfjerds is 70, firs is 80 and halvfems is 90. Halvtreds is short for halvtredsindstyve, two and a half twenties. Halvfjerds and halvfems differ only in their last syllable, and a mix-up changes the number by 20, so check every number from 50 up.',
        },
        {
          title: 'Units come before tens.',
          text: 'In numbers such as 21 or 74 the units are said first: 25 is femogtyve (five and twenty) and 74 is fireoghalvfjerds (four and seventy). The transcript may show them as digits or as one long word, so choose one style when you edit.',
        },
        {
          title: 'Decimals and big numbers.',
          text: 'Danish writes a comma for decimals (3,5) and a full stop or a space between thousands (1.000). A milliard is an English billion, and a Danish billion is an English trillion.',
        },
        {
          title: 'Dates and times.',
          text: 'Dates go day first, with a full stop after the day number and months in small letters: den 23. november 2026. Written times use the 24-hour clock, as in kl. 14.30, but in speech halv tre means half past two, so look again at a time that seems an hour out.',
        },
      ],
    },
    {
      title: 'What the Danish output looks like, and how accurate it is',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Danish clips, people reading sentences aloud. Standard got about 30 words in 100 wrong and High accuracy about 11, so the larger model made about a third as many mistakes. Treat Standard as a rough draft for Danish. We ran the test in October 2026 on an ordinary computer, and the versions that run in your browser use compact number formats, so your results may be slightly worse. We did not measure voice messages, phone calls, noise, dialects or Best accuracy, so treat these numbers as the best case.',
        'Here is one real 8-second clip, with the two qualities side by side. In English it says: “It also attacked everything that came into the water. Even a giant dinosaur such as a T. rex could do nothing against it.” Standard added a word, wrote kommer for kom, vil for ville, inden du (before you) for intet (nothing) and invented genusauer for dinosaur. High accuracy differed only by a missing comma and the spelling T-Rex.',
      ],
      bullets: [
        {
          title: 'What was said.',
          text: 'Den angreb også alt, der kom i vandet. Selv en kæmpe dinosaur som en T. rex ville intet kunne stille op mod den.',
        },
        {
          title: 'Standard wrote.',
          text: 'Den angreb også er alt, der kommer i vandet. Selv en kæmpe genusauer som en T-Rex vil inden du kunne stille op mod den.',
        },
        {
          title: 'High accuracy wrote.',
          text: 'Den angreb også alt der kom i vandet. Selv en kæmpe dinosaur som en T-Rex ville intet kunne stille op mod den.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Danish audio to text',
  howToDescription:
    'Add a Danish recording, choose the quality, press Transcribe, check æ, ø, å, numbers and names and download the transcript.',
  steps: [
    {
      title: 'Add your Danish recording',
      text: 'Drop the file in the box above, or press Choose a file. Phone videos, voice messages and MP3 or M4A recordings all work. The uploader opens with Danish chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'High accuracy is the better choice for Danish: about 11 words in 100 wrong in our test, against about 30 on Standard. Keep Standard for a rough first look. Then press Transcribe.',
      browser: {
        text: 'High accuracy is the better choice for Danish: about 11 words in 100 wrong in our test, against about 30 on Standard. Keep Standard for a rough first look. A choice your device cannot run is greyed out, with the reason, and High accuracy is a larger first-time download. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times as the file is processed. Enhance audio is on by default, filtering rumble and hiss and evening out quiet speakers.',
      browser: {
        text: 'Lines appear with their times as the file is processed. Enhance audio is on by default, filtering rumble and hiss and evening out quiet speakers. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Check letters, numbers and names, then download',
      text: 'Read the lines marked as unsure, look at æ, ø, å, numbers from 50 up, names and short look-alike words, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Danish transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. The letters æ, ø and å are kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Danish text for minutes, notes and quotes' },
    { name: 'SRT', use: 'Danish subtitles (undertekster) for players and editors' },
    { name: 'VTT', use: 'Danish subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Danish transcripts',
  tips: [
    {
      title: 'Choose Danish yourself.',
      text: 'Auto-detect decides from the start of the file. A recording that opens with English or music can be taken for another language, and Danish is close to Norwegian in writing. Choosing Danish avoids that.',
    },
    {
      title: 'Use High accuracy for anything that matters.',
      text: 'It made about a third as many mistakes as Standard in our test, about 11 words in 100 against about 30. Even so, read the whole transcript before it goes on a website, into a report or onto a video as subtitles.',
    },
    {
      title: 'Put names and special terms in the vocabulary hint.',
      text: 'Under More options, list the surnames, firms, place names and terms you expect, spelled as you want them, such as Aarhus or Kristensen. A word in the hint is more likely to be written your way.',
    },
    {
      title: 'Give it clean sound.',
      text: 'Danish speech softens or drops many sounds, so noise and a distant microphone leave the recogniser little to work with. Record close to the speaker, and keep Enhance audio on.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Danish audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Danish recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Danish speech to text?',
      answer:
        'It depends strongly on the quality you choose. On 20 clean clips, Standard got about 30 words in 100 wrong and High accuracy about 11. We did not measure noisy or phone-quality Danish, so check names, numbers and short words first.',
    },
    {
      question: 'Why are some Danish words wrong even when they sound right?',
      answer:
        'Written Danish shows more sounds than speakers say, so different words can sound almost the same, such as hun and hund. The recogniser picks one from the context and sometimes picks wrongly, so replay the timestamped line and correct it.',
    },
    {
      question: 'Does it understand Jutlandic and other Danish dialects?',
      answer:
        'The recogniser aims at standard Danish spelling, but we did not test dialects, and strong regional speech is harder for any recogniser. Check the result carefully and put unusual words into the vocabulary hint.',
    },
    {
      question: 'Can I get English text from Danish audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. The translation is automatic and not measured for Danish, so read it before you use it, especially names and numbers.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Danish talk, interview or meeting.',
    },
    {
      label: 'Lecture to text',
      path: '/lecture-to-text',
      note: 'Turn a long Danish forelæsning or foredrag into searchable text with timestamps.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Danish SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How we run the accuracy tests behind the Danish numbers on this page, with results for 16 other languages.',
    },
  ],
};
