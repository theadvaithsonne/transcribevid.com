import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Dutch audio to text',
  h1: 'Dutch audio to text, for the Netherlands and Flanders',
  lead: 'Turn Dutch speech from a video, a podcast or a voice message into text with a time on each line, recorded in the Netherlands, in Flanders or anywhere else. Audio naar tekst omzetten, free and with no login.',
  browserLead:
    'Turn Dutch speech from a video, a podcast or a voice message into text with a time on each line, recorded in the Netherlands, in Flanders or anywhere else. Audio naar tekst omzetten, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Dutch video or audio',

  whyTitle: 'Dutch speech to text, from Amsterdam to Antwerp',
  why: [
    'Dutch is the main language of the Netherlands and of Flanders, the Dutch-speaking north of Belgium, and it is an official language in Suriname and on Caribbean islands such as Aruba and Curaçao. People search for spraak naar tekst or video naar tekst when they need a vergadering (meeting), a college (lecture), an interview, a podcast or a WhatsApp-spraakbericht (voice message) as text. This page gives you Dutch text with a timestamp on every line, and it opens the uploader with Dutch already chosen under Language.',
    'In our own test the larger model wrote Dutch with about 5 wrong words in 100, while the quick one got about 16 wrong. That gap is the main thing to know before you start.',
  ],

  sections: [
    {
      title: 'Dutch spelling traps in a transcript',
      bullets: [
        {
          title: 'Compound words.',
          text: 'Dutch writes a compound as one word, as in gezondheidszorg (health care), and a recogniser can cut one in two or glue two words together. Look for a small word stranded between two longer ones, and for words that run together.',
        },
        {
          title: 'ij and IJ.',
          text: 'The sound ij is written with two letters, and at the start of a word both are capitals: IJsland, IJmuiden, IJsselmeer. Check that the text does not say Ijsland. In most speech ij and ei sound alike, so a rare word or a surname can get the wrong one.',
        },
        {
          title: 'd or t at the end of a verb.',
          text: 'A final d is said as a t, so word and wordt, or gebeurd and gebeurt, sound exactly alike. The recogniser must pick the spelling from the sentence, and an occasional slip is possible, so check verb endings as you proofread.',
        },
        {
          title: 'Accents and the trema.',
          text: 'The number één (one) is often written with accents to tell it from the article een (a), and a trema marks a new syllable in ideeën, financiën and geïnteresseerd. Add a missing accent in the editor.',
        },
        {
          title: 'Numbers, time and dates.',
          text: 'Dutch says the unit before the tens, so vijfenzestig (five-and-sixty) is 65. If you convert times to digits, remember that half drie means 2:30, not 3:30. Months are written in lower case (23 november 2026) and decimals take a comma (3,5).',
        },
      ],
    },
    {
      title: 'Netherlands, Flanders and English in the mix',
      paragraphs: [
        'The Netherlands and Flanders share one official spelling, so the text looks the same, but Flemish speakers often pronounce the g more softly and use some different words: goesting (a wish for something), kot (a student room) and gij where speakers in the Netherlands say jij. Everyday Flemish, called tussentaal, sits between standard Dutch and the local dialect. We did not measure Flemish separately, so we have no number for it.',
        'Many surnames start with a prefix such as van, de or van der, which is written with a small letter after a first name (Vincent van Gogh) and with a capital when it starts the name (Van Gogh); in Flanders a capital is usual even after a first name, as in Jean-Claude Van Damme. Surnames also have variants, such as Jansen and Janssen. Put the names you expect into the vocabulary hint under More options, spelled the way you want them.',
        'English is common in Dutch work and technology talk, and Dutch gives it its own endings: downloaden, mailen, appen. If a speaker switches to a whole English sentence, check how it was written. West Frisian is a separate language, and regional speech such as Limburgish, Gronings and Twents is far from standard Dutch. We did not test them, so expect poor results from a strong dialect.',
      ],
    },
    {
      title: 'What the Dutch test numbers mean',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Dutch clips, people reading sentences aloud in quiet rooms. Standard got about 16 words in 100 wrong, roughly one in six. High accuracy got about 5, roughly one in twenty, which is about three times fewer. Twenty clips is a small test, so take the numbers as a guide.',
        'The test ran on an ordinary computer in October 2026. The models that run inside a browser are compressed to keep the download small, which usually costs a little accuracy, so expect slightly worse results. A noisy room, a phone call or people talking over each other will be worse again, and we did not measure those for Dutch.',
        'In practice: use Standard to get the gist of a clear recording quickly, and High accuracy for anything you will quote, publish or turn into subtitles. Best accuracy is offered on devices that can run it, but we did not measure it for Dutch.',
      ],
    },
    {
      title: 'What Dutch output looks like, from a real test clip',
      paragraphs: [
        'One of the test clips, read aloud: a sentence about Vichy France. Standard wrote the name Vichy by its sound, cut short the endings of Fransen and Duitsers and turned met de vijand heulde (collaborated with the enemy) into words that make no sense. High accuracy has the name and both endings right and differs from the reader in three small places: the hyphen in Vichy-Frankrijk is missing, heulde is written hulden and schaarde is written schaarden.',
      ],
      bullets: [
        {
          title: 'What the speaker read.',
          text: '“Het werd geregeerd door Vichy-Frankrijk. Dit waren Fransen die zich in 1940 aan de kant van de Duitsers schaarde en dus met de vijand heulde in plaats van tegen ze vechten.”',
        },
        {
          title: 'What Standard wrote.',
          text: '“Het werd geregeerd door Wieschief Frankrijk. Dit waren Franse die zich in 1940 aan de kant van de Duitse schaarde en dus met de vaar aan het hulden in plaats van tegen ze vechten.”',
        },
        {
          title: 'What High accuracy wrote.',
          text: '“Het werd geregeerd door Vichy Frankrijk. Dit waren Fransen die zich in 1940 aan de kant van de Duitsers schaarden en dus met de vijand hulden in plaats van tegen ze vechten.”',
        },
      ],
    },
  ],

  howTitle: 'How to convert Dutch audio to text',
  howToDescription:
    'Add a Dutch recording, choose the quality, press Transcribe, check names, compound words and endings, and download the transcript.',
  steps: [
    {
      title: 'Add your Dutch recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, WhatsApp voice messages and MP3 or M4A recordings all work. The uploader opens with Dutch chosen under Language.',
    },
    {
      title: 'Choose the quality, then press Transcribe',
      text: 'Standard is quick and fine for a clear voice. For anything you will quote, publish or subtitle, choose High accuracy, which is slower but made far fewer mistakes in our Dutch test, or Best accuracy. Then press Transcribe.',
      browser: {
        text: 'Standard is quick and fine for a clear voice. For anything you will quote, publish or subtitle, choose High accuracy, which is slower but made far fewer mistakes in our Dutch test, or Best accuracy, if your device offers them (a choice it cannot run is greyed out, with the reason). Each is a larger first-time download. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times while the file is processed. Enhance audio is on by default and evens out quiet speakers; Skip silence & music is on too and removes many made-up lines in quiet parts.',
      browser: {
        text: 'Lines appear with their times while the file is processed. Enhance audio is on by default and evens out quiet speakers; Skip silence & music is on too and removes many made-up lines in quiet parts. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Check names, compounds and endings, then download',
      text: 'Read the lines marked as unsure, then look at names, long compound words, ij, verb endings in d and t, and numbers. Then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Dutch transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Dutch accents and the trema, as in één and België, are kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Dutch text to read, quote and paste' },
    { name: 'SRT', use: 'Dutch subtitles (ondertitels) for players and editors' },
    { name: 'VTT', use: 'Dutch subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Dutch transcripts',
  tips: [
    {
      title: 'Set Dutch under Language.',
      text: 'If the first seconds are in English or only music, auto-detect has little to go on and the whole file can come out in the wrong language.',
    },
    {
      title: 'Pick High accuracy for anything you will use.',
      text: 'In our test it made about 5 wrong words in 100 against about 16 for Standard, the difference between fixing a word here and there and checking about every sixth word.',
    },
    {
      title: 'Put names and long words in the vocabulary hint.',
      text: 'Surnames with a prefix, place names with ij and the compounds of your subject come out more consistently when they are in the hint under More options.',
    },
    {
      title: 'Look at long words before you export subtitles.',
      text: 'A compound such as gezondheidszorg stays in one piece, so a line with several can be wider than it looks. Play the SRT in your player and shorten any line that wraps badly.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Dutch audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Dutch recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Dutch speech to text?',
      answer:
        'Good on High accuracy and weaker on Standard: on 20 clean clips, about 5 words in 100 were wrong on High accuracy and about 16 on Standard. Noise, dialect and several people at once make it worse; names, compounds and numbers need the most checking.',
    },
    {
      question: 'Does it work for Flemish and Belgian Dutch?',
      answer:
        'Yes, set the language to Dutch. We did not measure Flemish speech separately, so there is no number for it, and strong local dialect will be harder than standard speech.',
    },
    {
      question: 'Can I get English text from Dutch audio?',
      answer:
        'Yes. Under More options, set Output to Translate to English for an English draft of what was said in Dutch. It is made automatically, so check names, figures and dates before you rely on it.',
    },
    {
      question: 'Can I make Dutch subtitles for a video?',
      answer:
        'Yes. Transcribe the video, correct the text, download SRT or VTT and add that file to the video in your editor or on the site where you publish it. The guide to adding subtitles has the steps.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Dutch interview, talk or video.',
    },
    {
      label: 'Meeting recording to text',
      path: '/meeting-recording-to-text',
      note: 'Turn a Dutch vergadering into text with a time on each line.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Dutch SRT or VTT file on a video in an editor, a player or an upload page.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'Our test method, with results for 16 other languages. Dutch: about 16 wrong words in 100 on Standard and about 5 on High accuracy.',
    },
  ],
};
